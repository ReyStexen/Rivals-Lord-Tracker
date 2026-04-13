import { describe, expect, it } from "vitest";
import {
  RANK_TIERS,
  HEROES,
  getRankTitle,
  getTierProgress,
  getUpcomingRewards,
  getTierForLevel,
} from "../shared/proficiency";

describe("Proficiency System", () => {
  describe("getRankTitle", () => {
    it("returns correct rank title for each level range", () => {
      expect(getRankTitle(1)).toBe("Agent");
      expect(getRankTitle(5)).toBe("Knight");
      expect(getRankTitle(10)).toBe("Captain");
      expect(getRankTitle(15)).toBe("Centurion");
      expect(getRankTitle(20)).toBe("Lord");
      expect(getRankTitle(25)).toBe("Count");
      expect(getRankTitle(30)).toBe("Colonel");
      expect(getRankTitle(35)).toBe("Warrior");
      expect(getRankTitle(40)).toBe("Elite");
      expect(getRankTitle(45)).toBe("Guardian");
      expect(getRankTitle(50)).toBe("Champion");
      expect(getRankTitle(70)).toBe("Champion");
    });

    it("handles edge cases", () => {
      expect(getRankTitle(1)).toBe("Agent");
      expect(getRankTitle(4)).toBe("Agent");
      expect(getRankTitle(19)).toBe("Centurion");
      expect(getRankTitle(20)).toBe("Lord");
    });
  });

  describe("getTierForLevel", () => {
    it("returns correct tier object for each level", () => {
      const tier1 = getTierForLevel(1);
      expect(tier1.name).toBe("Agent");
      expect(tier1.minLevel).toBe(1);
      expect(tier1.maxLevel).toBe(4);

      const tier11 = getTierForLevel(50);
      expect(tier11.name).toBe("Champion");
      expect(tier11.minLevel).toBe(50);
      expect(tier11.maxLevel).toBe(70);
    });
  });

  describe("getTierProgress", () => {
    it("calculates progress correctly for level 1 with 0 XP", () => {
      const progress = getTierProgress(1, 0);
      expect(progress.level).toBe(1);
      expect(progress.rankTitle).toBe("Agent");
      expect(progress.levelProgressPercent).toBe(0);
      expect(progress.tierProgressPercent).toBe(0);
      expect(progress.nextTier).toBeTruthy();
      expect(progress.nextTier?.name).toBe("Knight");
      expect(progress.levelsToNextTier).toBe(4); // 5 - 1 = 4
    });

    it("calculates progress correctly for mid-tier level", () => {
      const progress = getTierProgress(25, 800);
      expect(progress.level).toBe(25);
      expect(progress.rankTitle).toBe("Count");
      expect(progress.nextTier?.name).toBe("Colonel");
      expect(progress.levelsToNextTier).toBe(5);
    });

    it("calculates progress correctly for max level", () => {
      const progress = getTierProgress(70, 0);
      expect(progress.level).toBe(70);
      expect(progress.rankTitle).toBe("Champion");
      expect(progress.isMaxLevel).toBe(true);
      expect(progress.nextTier).toBeNull();
    });

    it("calculates tier progress percentage correctly", () => {
      // Agent tier: levels 1-4 (4 levels total)
      // At level 2 (25% through the tier: 1 level completed out of 4)
      const progress = getTierProgress(2, 0);
      expect(progress.tierProgressPercent).toBe(25);
    });

    it("handles level 50 (Champion tier start) correctly", () => {
      const progress = getTierProgress(50, 0);
      expect(progress.rankTitle).toBe("Champion");
      expect(progress.isMaxLevel).toBe(false);
      expect(progress.levelsToNextTier).toBe(0); // No next tier after Champion
    });
  });

  describe("getUpcomingRewards", () => {
    it("returns upcoming rewards for a given level", () => {
      const rewards = getUpcomingRewards(1, 3);
      // Should return up to 3 upcoming rewards
      expect(rewards.length).toBeLessThanOrEqual(3);
      if (rewards.length > 0) {
        // All returned levels should be greater than current level
        rewards.forEach(r => {
          expect(r.level).toBeGreaterThan(1);
          expect(r.reward).toBeTruthy();
        });
        // Should be in ascending order
        for (let i = 0; i < rewards.length - 1; i++) {
          expect(rewards[i].level).toBeLessThan(rewards[i + 1].level);
        }
      }
    });

    it("returns empty array if no rewards in range", () => {
      const rewards = getUpcomingRewards(70, 1);
      expect(rewards.length).toBe(0);
    });

    it("returns correct reward descriptions", () => {
      const rewards = getUpcomingRewards(1, 10);
      if (rewards.length > 0) {
        rewards.forEach(r => {
          expect(r.reward).toBeTruthy();
          expect(typeof r.reward).toBe("string");
        });
      }
    });
  });

  describe("RANK_TIERS structure", () => {
    it("has 11 tiers", () => {
      expect(RANK_TIERS.length).toBe(11);
    });

    it("all tiers have required fields", () => {
      RANK_TIERS.forEach(tier => {
        expect(tier.name).toBeTruthy();
        expect(typeof tier.minLevel).toBe("number");
        expect(typeof tier.maxLevel).toBe("number");
        expect(typeof tier.xpPerLevel).toBe("number");
        expect(tier.minLevel).toBeLessThanOrEqual(tier.maxLevel);
      });
    });

    it("has correct tier names in order", () => {
      const names = RANK_TIERS.map(t => t.name);
      expect(names).toEqual([
        "Agent",
        "Knight",
        "Captain",
        "Centurion",
        "Lord",
        "Count",
        "Colonel",
        "Warrior",
        "Elite",
        "Guardian",
        "Champion",
      ] as const);
    });

    it("has non-overlapping level ranges", () => {
      for (let i = 0; i < RANK_TIERS.length - 1; i++) {
        expect(RANK_TIERS[i].maxLevel + 1).toBe(RANK_TIERS[i + 1].minLevel);
      }
    });

    it("covers all 70 levels", () => {
      expect(RANK_TIERS[0].minLevel).toBe(1);
      expect(RANK_TIERS[RANK_TIERS.length - 1].maxLevel).toBe(70);
    });

    it("has correct XP values per level", () => {
      // Agent tier should have 125 XP per level
      const agentTier = RANK_TIERS[0];
      expect(agentTier.xpPerLevel).toBe(125);
      expect(agentTier.minLevel).toBe(1);
      expect(agentTier.maxLevel).toBe(4);

      // Champion tier should have 3100 XP per level
      const championTier = RANK_TIERS[10];
      expect(championTier.xpPerLevel).toBe(3100);
      expect(championTier.minLevel).toBe(50);
      expect(championTier.maxLevel).toBe(70);
    });
  });

  describe("HEROES list", () => {
    it("has all 48 heroes", () => {
      expect(HEROES.length).toBe(48);
    });

    it("all heroes have required fields", () => {
      HEROES.forEach(hero => {
        expect(hero.id).toBeTruthy();
        expect(typeof hero.id).toBe("number");
        expect(hero.name).toBeTruthy();
        expect(typeof hero.name).toBe("string");
        expect(hero.role).toBeTruthy();
        // Handle multi-role heroes (e.g., Deadpool: "Duelist | Vanguard | Strategist")
        const roles = hero.role.split(" | ").map(r => r.trim());
        roles.forEach(role => {
          expect(["Duelist", "Vanguard", "Strategist"].includes(role)).toBe(true);
        });
      });
    });

    it("has unique hero IDs", () => {
      const ids = HEROES.map(h => h.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(HEROES.length);
    });

    it("has unique hero names", () => {
      const names = HEROES.map(h => h.name);
      const uniqueNames = new Set(names);
      expect(uniqueNames.size).toBe(HEROES.length);
    });

    it("has balanced role distribution", () => {
      let duelists = 0;
      let vanguards = 0;
      let strategists = 0;
      let totalRoleAssignments = 0;

      HEROES.forEach(hero => {
        const roles = hero.role.split(" | ").map(r => r.trim());
        totalRoleAssignments += roles.length;
        if (roles.includes("Duelist")) duelists++;
        if (roles.includes("Vanguard")) vanguards++;
        if (roles.includes("Strategist")) strategists++;
      });

      expect(duelists).toBeGreaterThan(0);
      expect(vanguards).toBeGreaterThan(0);
      expect(strategists).toBeGreaterThan(0);
      // At least 48 heroes (some have multiple roles)
      expect(totalRoleAssignments).toBeGreaterThanOrEqual(HEROES.length);
    });
  });
});
