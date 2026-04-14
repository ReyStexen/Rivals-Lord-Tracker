/**
 * Account Proficiency Rank Badges
 * High-quality badge images from Marvel Rivals Wiki
 */

import { RankTierName } from "./proficiency";

export interface BadgeData {
  rankTitle: RankTierName;
  squareUrl: string; // Square badge for display
  iconUrl: string;   // Icon badge for Discord embeds
}

export const ACCOUNT_BADGES: Record<RankTierName, BadgeData> = {
  Agent: {
    rankTitle: "Agent",
    squareUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/agent_44c0cc71.webp",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/d/df/Agent_Badge_2.png/revision/latest?cb=20260118004441",
  },
  Knight: {
    rankTitle: "Knight",
    squareUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/knight_aa25f697.webp",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/1/10/Knight_Badge.png/revision/latest?cb=20260118004352",
  },
  Captain: {
    rankTitle: "Captain",
    squareUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/captain_dbdef3bd.webp",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/c/c6/Captain_Badge_2.png/revision/latest?cb=20260118004432",
  },
  Centurion: {
    rankTitle: "Centurion",
    squareUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/centurion_cea006bf.webp",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/4/41/Centurion_Badge_2.png/revision/latest?cb=20260118004423",
  },
  Lord: {
    rankTitle: "Lord",
    squareUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/lord_a28c323f.webp",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/2/2c/Lord_Badge.png/revision/latest?cb=20260118004305",
  },
  Count: {
    rankTitle: "Count",
    squareUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/count_c39c7989.webp",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/7/71/Count_Badge.png/revision/latest?cb=20260118004340",
  },
  Colonel: {
    rankTitle: "Colonel",
    squareUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/colonel_945f9af2.webp",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/3/3a/Colonel_Badge.png/revision/latest?cb=20260118004329",
  },
  Warrior: {
    rankTitle: "Warrior",
    squareUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/warrior_24b2272e.webp",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/5/50/Proficiency_Badge_Icon_-_Warrior.png/revision/latest?cb=20260117012227",
  },
  Elite: {
    rankTitle: "Elite",
    squareUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/elite_b4cc5840.webp",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/d/d5/Elite_Badge.png/revision/latest?cb=20260118004317",
  },
  Guardian: {
    rankTitle: "Guardian",
    squareUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/guardian_26057131.webp",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/d/da/Proficiency_Badge_Icon_-_Guardian.png/revision/latest?cb=20260117012227",
  },
  Champion: {
    rankTitle: "Champion",
    squareUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/champion_60f2766c.webp",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/b/b6/Proficiency_Badge_Icon_-_Champion.png/revision/latest?cb=20260117012227",
  },
  Max: {
    rankTitle: "Max",
    squareUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663531200825/M7CwoU6FRE9ahDMj7N2Qu7/champion_60f2766c.webp",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/b/b6/Proficiency_Badge_Icon_-_Champion.png/revision/latest?cb=20260117012227",
  },
};

/**
 * Get badge data for a specific rank
 */
export function getBadgeForRank(rankTitle: RankTierName): BadgeData {
  return ACCOUNT_BADGES[rankTitle] || ACCOUNT_BADGES.Agent;
}
