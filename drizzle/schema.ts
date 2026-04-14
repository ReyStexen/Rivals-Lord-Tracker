import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * For this app, users register with their Marvel Rivals UID + password.
 * The openId field stores the UID for compatibility with the existing auth framework.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  /** Marvel Rivals UID — used as the username for login */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  /** Display name shown in UI (e.g., "Welcome, [displayName]") - max 28 characters */
  displayName: varchar("displayName", { length: 28 }),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  /** bcrypt-hashed password */
  passwordHash: varchar("passwordHash", { length: 255 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  /** Optional Discord user ID for bot integration */
  discordId: varchar("discordId", { length: 64 }),
  /** User's favorite hero ID for display */
  favoriteHeroId: int("favoriteHeroId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Hero proficiency progress table.
 * Each row tracks one user's progress on one hero.
 */
export const heroProgress = mysqlTable("hero_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  heroId: int("heroId").notNull(),
  /** Current proficiency level (1-70) */
  level: int("level").notNull().default(1),
  /** Current XP within the current level */
  currentXp: int("currentXp").notNull().default(0),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type HeroProgress = typeof heroProgress.$inferSelect;
export type InsertHeroProgress = typeof heroProgress.$inferInsert;

// Note: unique index on (userId, heroId) applied via migration

/**
 * Password reset tokens for email-based password recovery.
 * Tokens expire after 1 hour.
 */
export const passwordResetTokens = mysqlTable("password_reset_tokens", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  token: varchar("token", { length: 255 }).notNull().unique(),
  expiresAt: timestamp("expiresAt").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PasswordResetToken = typeof passwordResetTokens.$inferSelect;
export type InsertPasswordResetToken = typeof passwordResetTokens.$inferInsert;
