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
    squareUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/f/fb/Agent_Badge_2_Square.png/revision/latest?cb=20260118011017",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/d/df/Agent_Badge_2.png/revision/latest?cb=20260118004441",
  },
  Knight: {
    rankTitle: "Knight",
    squareUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/1/1f/Knight_Badge_Square.png/revision/latest?cb=20260118011017",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/1/10/Knight_Badge.png/revision/latest?cb=20260118004352",
  },
  Captain: {
    rankTitle: "Captain",
    squareUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/6/6e/Captain_Badge_2_Square.png/revision/latest?cb=20260118011017",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/c/c6/Captain_Badge_2.png/revision/latest?cb=20260118004432",
  },
  Centurion: {
    rankTitle: "Centurion",
    squareUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/5/5c/Centurion_Badge_2_Square.png/revision/latest?cb=20260118011017",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/4/41/Centurion_Badge_2.png/revision/latest?cb=20260118004423",
  },
  Lord: {
    rankTitle: "Lord",
    squareUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/2/20/Lord_Badge_Square.png/revision/latest?cb=20260118011017",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/2/2c/Lord_Badge.png/revision/latest?cb=20260118004305",
  },
  Count: {
    rankTitle: "Count",
    squareUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/b/ba/Count_Badge_Square.png/revision/latest?cb=20260118011017",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/7/71/Count_Badge.png/revision/latest?cb=20260118004340",
  },
  Colonel: {
    rankTitle: "Colonel",
    squareUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/b/be/Colonel_Badge_Square.png/revision/latest?cb=20260118011017",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/3/3a/Colonel_Badge.png/revision/latest?cb=20260118004329",
  },
  Warrior: {
    rankTitle: "Warrior",
    squareUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/7/75/Warrior_Badge_Square.png/revision/latest?cb=20260118011017",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/5/50/Proficiency_Badge_Icon_-_Warrior.png/revision/latest?cb=20260117012227",
  },
  Elite: {
    rankTitle: "Elite",
    squareUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/a/a7/Elite_Badge_Square.png/revision/latest?cb=20260118011017",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/d/d5/Elite_Badge.png/revision/latest?cb=20260118004317",
  },
  Guardian: {
    rankTitle: "Guardian",
    squareUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/e/ef/Guardian_Badge_Square.png/revision/latest?cb=20260118011017",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/d/da/Proficiency_Badge_Icon_-_Guardian.png/revision/latest?cb=20260117012227",
  },
  Champion: {
    rankTitle: "Champion",
    squareUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/f/fd/Champion_Badge_Square.png/revision/latest?cb=20260118021743",
    iconUrl: "https://static.wikia.nocookie.net/marvel-rivals/images/b/b6/Proficiency_Badge_Icon_-_Champion.png/revision/latest?cb=20260117012227",
  },
};

/**
 * Get badge data for a specific rank
 */
export function getBadgeForRank(rankTitle: RankTierName): BadgeData {
  return ACCOUNT_BADGES[rankTitle] || ACCOUNT_BADGES.Agent;
}
