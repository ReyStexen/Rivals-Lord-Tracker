/**
 * Marvel Rivals Hero Proficiency System
 * 70-level linear track per hero with rank titles and XP thresholds.
 */

export const RANK_TIERS = [
  { name: "Agent",     minLevel: 1,  maxLevel: 4,  xpPerLevel: 125  },
  { name: "Knight",    minLevel: 5,  maxLevel: 9,  xpPerLevel: 240  },
  { name: "Captain",   minLevel: 10, maxLevel: 14, xpPerLevel: 400  },
  { name: "Centurion", minLevel: 15, maxLevel: 19, xpPerLevel: 480  },
  { name: "Lord",      minLevel: 20, maxLevel: 24, xpPerLevel: 1600 },
  { name: "Count",     minLevel: 25, maxLevel: 29, xpPerLevel: 1600 },
  { name: "Colonel",   minLevel: 30, maxLevel: 34, xpPerLevel: 1600 },
  { name: "Warrior",   minLevel: 35, maxLevel: 39, xpPerLevel: 1600 },
  { name: "Elite",     minLevel: 40, maxLevel: 44, xpPerLevel: 1600 },
  { name: "Guardian",  minLevel: 45, maxLevel: 49, xpPerLevel: 1600 },
  { name: "Champion",  minLevel: 50, maxLevel: 69, xpPerLevel: 3100 },
  { name: "Max",       minLevel: 70, maxLevel: 70, xpPerLevel: 3100 },
] as const;

export type RankTierName = typeof RANK_TIERS[number]["name"];

export function getTierForLevel(level: number) {
  for (const tier of RANK_TIERS) {
    if (level >= tier.minLevel && level <= tier.maxLevel) {
      return tier;
    }
  }
  return RANK_TIERS[RANK_TIERS.length - 1];
}

export function getRankTitle(level: number): RankTierName {
  return getTierForLevel(level).name;
}

export function getXpRequiredForLevel(level: number): number {
  return getTierForLevel(level).xpPerLevel;
}

export function getTierProgress(level: number, currentXp: number) {
  const tier = getTierForLevel(level);
  const xpForThisLevel = tier.xpPerLevel;
  // At max level (70), always show 100% progress
  const levelProgressPercent = level >= 70 ? 100 : Math.min(100, Math.round((currentXp / xpForThisLevel) * 100));

  // Progress within the current tier
  const levelsInTier = tier.maxLevel - tier.minLevel + 1;
  const completedLevelsInTier = level - tier.minLevel;
  const tierProgressPercent = Math.round(
    ((completedLevelsInTier + (currentXp / xpForThisLevel)) / levelsInTier) * 100
  );

  // Next tier info
  const currentTierIndex = RANK_TIERS.findIndex(t => t.name === tier.name);
  const nextTier = currentTierIndex < RANK_TIERS.length - 1
    ? RANK_TIERS[currentTierIndex + 1]
    : null;

  // Levels remaining to next tier
  const levelsToNextTier = nextTier
    ? nextTier.minLevel - level
    : 0;

  return {
    tier,
    rankTitle: tier.name,
    level,
    currentXp,
    xpForThisLevel,
    levelProgressPercent,
    tierProgressPercent,
    nextTier,
    levelsToNextTier,
    isMaxTier: !nextTier,
    isMaxLevel: level >= 70,
  };
}

/**
 * All Marvel Rivals heroes with their IDs, names, roles, and thumbnail paths.
 * hero_id values match the MarvelRivalsAPI hero IDs.
 */
export const HEROES = [
  { id: 1011, name: "Adam Warlock", role: "Strategist" },
  { id: 1049, name: "Angela", role: "Vanguard" },
  { id: 1038, name: "Black Panther", role: "Duelist" },
  { id: 1013, name: "Black Widow", role: "Duelist" },
  { id: 1046, name: "Blade", role: "Duelist" },
  { id: 1020, name: "Bruce Banner", role: "Vanguard" },
  { id: 1044, name: "Captain America", role: "Vanguard" },
  { id: 1039, name: "Cloak & Dagger", role: "Strategist" },
  { id: 1050, name: "Daredevil", role: "Duelist" },
  { id: 1051, name: "Deadpool", role: "Duelist | Vanguard | Strategist" },
  { id: 1016, name: "Doctor Strange", role: "Vanguard" },
  { id: 1053, name: "Elsa Bloodstone", role: "Duelist" },
  { id: 1036, name: "Emma Frost", role: "Vanguard" },
  { id: 1052, name: "Gambit", role: "Strategist" },
  { id: 1017, name: "Groot", role: "Vanguard" },
  { id: 1018, name: "Hawkeye", role: "Duelist" },
  { id: 1019, name: "Hela", role: "Duelist" },
  { id: 1042, name: "Human Torch", role: "Duelist" },
  { id: 1043, name: "Invisible Woman", role: "Strategist" },
  { id: 1021, name: "Iron Fist", role: "Duelist" },
  { id: 1022, name: "Iron Man", role: "Duelist" },
  { id: 1040, name: "Jeff the Land Shark", role: "Strategist" },
  { id: 1023, name: "Loki", role: "Strategist" },
  { id: 1024, name: "Luna Snow", role: "Strategist" },
  { id: 1025, name: "Magik", role: "Duelist" },
  { id: 1026, name: "Magneto", role: "Vanguard" },
  { id: 1027, name: "Mantis", role: "Strategist" },
  { id: 1041, name: "Mister Fantastic", role: "Duelist" },
  { id: 1037, name: "Moon Knight", role: "Duelist" },
  { id: 1028, name: "Namor", role: "Duelist" },
  { id: 1029, name: "Peni Parker", role: "Vanguard" },
  { id: 1054, name: "Phoenix", role: "Duelist" },
  { id: 1030, name: "Psylocke", role: "Duelist" },
  { id: 1031, name: "Rocket Raccoon", role: "Strategist" },
  { id: 1055, name: "Rogue", role: "Vanguard" },
  { id: 1032, name: "Scarlet Witch", role: "Duelist" },
  { id: 1033, name: "Spider-Man", role: "Duelist" },
  { id: 1034, name: "Squirrel Girl", role: "Duelist" },
  { id: 1014, name: "Star-Lord", role: "Duelist" },
  { id: 1015, name: "Storm", role: "Duelist" },
  { id: 1045, name: "The Punisher", role: "Duelist" },
  { id: 1047, name: "The Thing", role: "Vanguard" },
  { id: 1035, name: "Thor", role: "Vanguard" },
  { id: 1057, name: "Ultron", role: "Strategist" },
  { id: 1010, name: "Venom", role: "Vanguard" },
  { id: 1058, name: "White Fox", role: "Strategist" },
  { id: 1012, name: "Winter Soldier", role: "Duelist" },
  { id: 1048, name: "Wolverine", role: "Duelist" },
] as const;

export type HeroRole = "Duelist" | "Strategist" | "Vanguard";

export function getHeroById(heroId: number) {
  return HEROES.find(h => h.id === heroId) ?? null;
}

export function getHeroByName(name: string) {
  const lower = name.toLowerCase();
  return HEROES.find(h => h.name.toLowerCase() === lower) ?? null;
}

/** Reward milestones by level - Complete proficiency rewards for all heroes */
export const LEVEL_REWARDS: Record<number, string> = {
  1: "Basic KO Prompt + Basic Hero Icon",
  2: "Nameplate",
  5: "Spray",
  8: "Title",
  10: "KO Prompt",
  13: "100 Unstable Molecules",
  15: "Dynamic KO Prompt",
  18: "100 Units",
  20: "Lord Icon",
  22: "100 Unstable Molecules",
  24: "Nameplate",
  25: "Count Badge",
  27: "100 Units",
  29: "Title",
  30: "Border",
  32: "100 Unstable Molecules",
  34: "Nameplate",
  35: "Warrior Badge",
  37: "100 Units",
  39: "Title",
  40: "Dynamic Border",
  42: "100 Unstable Molecules",
  44: "100 Units",
  45: "Guardian Badge",
  47: "100 Unstable Molecules",
  49: "100 Units",
  50: "Dynamic Lord Icon",
  55: "Champion Badge",
  60: "Title",
  65: "Nameplate",
  70: "Title",
};

export function getUpcomingRewards(currentLevel: number, count: number = 3) {
  const rewards: { level: number; reward: string }[] = [];
  const levels = Object.keys(LEVEL_REWARDS)
    .map(Number)
    .sort((a, b) => a - b);
  for (const lvl of levels) {
    if (lvl > currentLevel && rewards.length < count) {
      rewards.push({ level: lvl, reward: LEVEL_REWARDS[lvl] });
    }
  }
  return rewards;
}
