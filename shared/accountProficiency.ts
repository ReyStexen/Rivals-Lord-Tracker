/**
 * Account Proficiency Rank System
 * Calculates overall account rank based on average hero proficiency level
 * Scales dynamically as new heroes are added
 */

import { RANK_TIERS, RankTierName } from "./proficiency";

export interface AccountRank {
  level: number; // 1-70, based on average hero level
  rankTitle: RankTierName;
  avgLevel: number;
  progressPercent: number; // Progress to next account level
  nextLevel: number;
  heroesTracked: number;
  totalHeroes: number;
}

/**
 * Calculate account proficiency rank based on average hero level
 * @param avgLevel - Average level across all tracked heroes
 * @param heroesTracked - Number of heroes being tracked
 * @param totalHeroes - Total number of heroes in the game (48)
 * @returns AccountRank object with level, title, and progress info
 */
export function calculateAccountRank(
  avgLevel: number,
  heroesTracked: number,
  totalHeroes: number = 48
): AccountRank {
  // Round down to get account level
  const level = Math.max(1, Math.floor(avgLevel));
  const clampedLevel = Math.min(level, 70);

  // Get rank title from level
  const rankTitle = RANK_TIERS.find(
    (t) => clampedLevel >= t.minLevel && clampedLevel <= t.maxLevel
  )?.name || "Agent";

  // Calculate progress to next level
  const nextLevel = Math.min(clampedLevel + 1, 70);
  // At max level (70), always show 100% progress
  const currentLevelProgress = clampedLevel >= 70 ? 1 : (avgLevel - clampedLevel);
  const progressPercent = Math.round(currentLevelProgress * 100);

  return {
    level: clampedLevel,
    rankTitle,
    avgLevel: Math.round(avgLevel * 100) / 100, // Round to 2 decimals
    progressPercent: Math.max(0, Math.min(100, progressPercent)),
    nextLevel,
    heroesTracked,
    totalHeroes,
  };
}

/**
 * Get the account rank badge color based on rank tier
 */
export function getAccountRankColor(rankTitle: RankTierName): string {
  // Use CSS variables for custom colors (defined in index.css)
  const TIER_COLORS: Record<RankTierName, string> = {
    Agent: "from-[var(--rank-agent)] to-[var(--rank-agent)]",
    Knight: "from-[var(--rank-knight)] to-[var(--rank-knight)]",
    Captain: "from-[var(--rank-captain)] to-[var(--rank-captain)]",
    Centurion: "from-[var(--rank-centurion)] to-[var(--rank-centurion)]",
    Lord: "from-[var(--rank-lord)] to-[var(--rank-lord)]",
    Count: "from-[var(--rank-count)] to-[var(--rank-count)]",
    Colonel: "from-[var(--rank-colonel)] to-[var(--rank-colonel)]",
    Warrior: "from-[var(--rank-warrior)] to-[var(--rank-warrior)]",
    Elite: "from-[var(--rank-elite)] to-[var(--rank-elite)]",
    Guardian: "from-[var(--rank-guardian)] to-[var(--rank-guardian)]",
    Champion: "from-[var(--rank-champion-dark)] to-[var(--rank-champion-light)]",
    Max: "from-[var(--rank-champion-dark)] to-[var(--rank-champion-light)]",
  };
  return TIER_COLORS[rankTitle] || TIER_COLORS.Agent;
}

/**
 * Get the account rank badge color for Discord embeds (hex)
 */
export function getAccountRankColorHex(rankTitle: RankTierName): number {
  const TIER_COLORS: Record<RankTierName, number> = {
    Agent: 0x8f7c5d,
    Knight: 0xb4c1cb,
    Captain: 0x93c0c7,
    Centurion: 0x97bbe8,
    Lord: 0xd5a85f,
    Count: 0x92c8cc,
    Colonel: 0x77aed2,
    Warrior: 0xc882ee,
    Elite: 0xe98754,
    Guardian: 0xe380d8,
    Champion: 0xfc9900,
    Max: 0xfc9900,
  };
  return TIER_COLORS[rankTitle] || TIER_COLORS.Agent;
}
