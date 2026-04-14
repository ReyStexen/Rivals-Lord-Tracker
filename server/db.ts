import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, heroProgress } from "../drizzle/schema";
import { ENV } from "./_core/env";
import bcrypt from "bcryptjs";

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ─── User helpers ───────────────────────────────────────────────────────────

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.passwordHash !== undefined) {
      values.passwordHash = user.passwordHash;
      updateSet.passwordHash = user.passwordHash;
    }

    if (user.discordId !== undefined) {
      values.discordId = user.discordId;
      updateSet.discordId = user.discordId;
    }

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserByDiscordId(discordId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.discordId, discordId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

/**
 * Register a new user with UID + password.
 * Returns the user or throws if UID already exists.
 */
export async function registerUser(uid: string, password: string, displayName?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Check if user already exists
  const existing = await getUserByOpenId(uid);
  if (existing) {
    throw new Error("UID already registered");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await db.insert(users).values({
    openId: uid,
    name: displayName || uid,
    passwordHash,
    loginMethod: "uid-password",
    lastSignedIn: new Date(),
  });

  return getUserByOpenId(uid);
}

/**
 * Verify credentials and return user if valid.
 */
export async function verifyCredentials(uid: string, password: string) {
  const user = await getUserByOpenId(uid);
  if (!user || !user.passwordHash) return null;

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return null;

  // Update last signed in
  const db = await getDb();
  if (db) {
    await db.update(users).set({ lastSignedIn: new Date() }).where(eq(users.id, user.id));
  }

  return user;
}

// ─── Hero Progress helpers ──────────────────────────────────────────────────

export async function getHeroProgressForUser(userId: number) {
  const db = await getDb();
  if (!db) return [];

  return db
    .select()
    .from(heroProgress)
    .where(eq(heroProgress.userId, userId));
}

export async function getHeroProgressForUserAndHero(userId: number, heroId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db
    .select()
    .from(heroProgress)
    .where(and(eq(heroProgress.userId, userId), eq(heroProgress.heroId, heroId)))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function upsertHeroProgress(
  userId: number,
  heroId: number,
  level: number,
  currentXp: number
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Validate level range
  if (level < 1 || level > 70) throw new Error("Level must be between 1 and 70");
  if (currentXp < 0) throw new Error("XP cannot be negative");

  const existing = await getHeroProgressForUserAndHero(userId, heroId);

  if (existing) {
    await db
      .update(heroProgress)
      .set({ level, currentXp, updatedAt: new Date() })
      .where(eq(heroProgress.id, existing.id));
  } else {
    await db.insert(heroProgress).values({
      userId,
      heroId,
      level,
      currentXp,
    });
  }

  return getHeroProgressForUserAndHero(userId, heroId);
}

export async function linkDiscordId(userId: number, discordId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(users).set({ discordId }).where(eq(users.id, userId));
}

export async function updateDisplayName(userId: number, displayName: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (!displayName || displayName.trim().length === 0) {
    throw new Error("Display name cannot be empty");
  }

  const trimmed = displayName.trim();
  if (trimmed.length > 255) {
    throw new Error("Display name must be 255 characters or less");
  }

  await db.update(users).set({ displayName: trimmed }).where(eq(users.id, userId));
  return getUserById(userId);
}

/**
 * Update user's password
 */
export async function updatePassword(userId: number, newPassword: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (!newPassword || newPassword.length < 8) {
    throw new Error("Password must be at least 8 characters");
  }

  const passwordHash = await bcrypt.hash(newPassword, 10);
  await db.update(users).set({ passwordHash }).where(eq(users.id, userId));
  return getUserById(userId);
}

/**
 * Update user's email
 */
export async function updateEmail(userId: number, email: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (!email || !email.includes("@")) {
    throw new Error("Invalid email address");
  }

  await db.update(users).set({ email }).where(eq(users.id, userId));
  return getUserById(userId);
}

/**
 * Create a password reset token
 */
export async function createPasswordResetToken(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Import at function level to avoid circular deps
  const { passwordResetTokens } = await import("../drizzle/schema");
  const crypto = await import("crypto");

  // Generate random token
  const token = crypto.randomBytes(32).toString("hex");
  
  // Token expires in 1 hour
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

  await db.insert(passwordResetTokens).values({
    userId,
    token,
    expiresAt,
  });

  return token;
}

/**
 * Verify and use a password reset token
 */
export async function verifyPasswordResetToken(token: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const { passwordResetTokens } = await import("../drizzle/schema");

  const result = await db
    .select()
    .from(passwordResetTokens)
    .where(eq(passwordResetTokens.token, token))
    .limit(1);

  if (result.length === 0) {
    return null;
  }

  const resetToken = result[0];

  // Check if token is expired
  if (new Date() > resetToken.expiresAt) {
    return null;
  }

  return resetToken;
}

/**
 * Consume a password reset token (delete it after use)
 */
export async function consumePasswordResetToken(token: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const { passwordResetTokens } = await import("../drizzle/schema");

  await db.delete(passwordResetTokens).where(eq(passwordResetTokens.token, token));
}

/**
 * Get user by email
 */
export async function getUserByEmail(email: string) {
  const db = await getDb();
  if (!db) return undefined;

  const { users: usersTable } = await import("../drizzle/schema");
  const result = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Update user's favorite hero
 */
export async function setFavoriteHero(userId: number, heroId: number | null) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(users).set({ favoriteHeroId: heroId }).where(eq(users.id, userId));
  return getUserById(userId);
}

/**
 * Get user's favorite hero ID
 */
export async function getFavoriteHeroId(userId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select({ favoriteHeroId: users.favoriteHeroId }).from(users).where(eq(users.id, userId)).limit(1);
  return result.length > 0 ? result[0].favoriteHeroId : null;
}
