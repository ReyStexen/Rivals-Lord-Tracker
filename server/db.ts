import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, heroProgress, InsertHeroProgress } from "../drizzle/schema";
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
