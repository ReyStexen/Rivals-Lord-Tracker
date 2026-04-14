import { describe, it, expect, beforeAll, afterAll } from "vitest";
import * as db from "./db";

describe("Favorite Hero Feature", () => {
  let testUserId: number;

  beforeAll(async () => {
    // Create a test user
    const user = await db.registerUser("test-fav-hero-" + Date.now(), "password123", "Test User");
    if (!user) throw new Error("Failed to create test user");
    testUserId = user.id;
  });

  afterAll(async () => {
    // Cleanup is handled by the database
  });

  it("should set and retrieve favorite hero", async () => {
    // Set favorite hero to ID 1022 (Iron Man)
    const updated = await db.setFavoriteHero(testUserId, 1022);
    expect(updated).toBeDefined();
    expect(updated?.favoriteHeroId).toBe(1022);

    // Retrieve favorite hero
    const favoriteId = await db.getFavoriteHeroId(testUserId);
    expect(favoriteId).toBe(1022);
  });

  it("should clear favorite hero when set to null", async () => {
    // Set a favorite hero first
    await db.setFavoriteHero(testUserId, 1033); // Spider-Man

    // Clear it
    const updated = await db.setFavoriteHero(testUserId, null);
    expect(updated?.favoriteHeroId).toBeNull();

    // Verify it's cleared
    const favoriteId = await db.getFavoriteHeroId(testUserId);
    expect(favoriteId).toBeNull();
  });

  it("should update favorite hero to a different hero", async () => {
    // Set initial favorite
    await db.setFavoriteHero(testUserId, 1010); // Venom

    // Update to different hero
    const updated = await db.setFavoriteHero(testUserId, 1035); // Thor
    expect(updated?.favoriteHeroId).toBe(1035);

    // Verify update
    const favoriteId = await db.getFavoriteHeroId(testUserId);
    expect(favoriteId).toBe(1035);
  });

  it("should handle multiple users with different favorites", async () => {
    // Create second test user
    const user2 = await db.registerUser("test-fav-hero-2-" + Date.now(), "password123", "Test User 2");
    if (!user2) throw new Error("Failed to create second test user");

    // Set different favorites for each user
    await db.setFavoriteHero(testUserId, 1022); // Iron Man for user 1
    await db.setFavoriteHero(user2.id, 1033); // Spider-Man for user 2

    // Verify each user has their own favorite
    const fav1 = await db.getFavoriteHeroId(testUserId);
    const fav2 = await db.getFavoriteHeroId(user2.id);

    expect(fav1).toBe(1022);
    expect(fav2).toBe(1033);
  });

  it("should return null for user with no favorite hero set", async () => {
    // Create new user without setting favorite
    const newUser = await db.registerUser("test-fav-hero-3-" + Date.now(), "password123", "Test User 3");
    if (!newUser) throw new Error("Failed to create test user");

    const favoriteId = await db.getFavoriteHeroId(newUser.id);
    expect(favoriteId).toBeNull();
  });
});
