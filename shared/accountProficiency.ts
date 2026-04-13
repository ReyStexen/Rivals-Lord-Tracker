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
  const TIER_COLORS: Record<RankTierName, string> = {
    Agent: "from-slate-700 to-slate-500",
    Knight: "from-slate-600 to-slate-400",
    Captain: "from-blue-700 to-blue-500",
    Centurion: "from-blue-600 to-blue-400",
    Lord: "from-purple-700 to-purple-500",
    Count: "from-purple-600 to-purple-400",
    Colonel: "from-amber-700 to-amber-500",
    Warrior: "from-amber-600 to-amber-400",
    Elite: "from-orange-600 to-orange-400",
    Guardian: "from-red-600 to-red-400",
    Champion: "from-red-700 to-amber-500",
  };
  return TIER_COLORS[rankTitle] || TIER_COLORS.Agent;
}

/**
 * Get the account rank badge color for Discord embeds (hex)
 */
export function getAccountRankColorHex(rankTitle: RankTierName): number {
  const TIER_COLORS: Record<RankTierName, number> = {
    Agent: 0x71717a,
    Knight: 0xa1a1aa,
    Captain: 0x2563eb,
    Centurion: 0x3b82f6,
    Lord: 0x9333ea,
    Count: 0xa855f7,
    Colonel: 0xd97706,
    Warrior: 0xf59e0b,
    Elite: 0xf97316,
    Guardian: 0xef4444,
    Champion: 0xeab308,
  };
  return TIER_COLORS[rankTitle] || TIER_COLORS.Agent;
}
