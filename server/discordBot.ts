import { Client, REST, Routes, SlashCommandBuilder, EmbedBuilder, GatewayIntentBits, ChatInputCommandInteraction, ButtonInteraction } from "discord.js";
import { ENV } from "./_core/env";
import * as db from "./db";
import { HEROES, getTierProgress, getUpcomingRewards, getRankTitle } from "../shared/proficiency";
import { getHeroAvatarForLevel } from "../shared/heroAvatars";
import { calculateAccountRank, getAccountRankColorHex } from "../shared/accountProficiency";
import { getBadgeForRank } from "../shared/accountBadges";

const TIER_COLORS: Record<string, number> = {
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
};

function createProgressBar(percent: number, length: number = 10): string {
  const filled = Math.round((percent / 100) * length);
  const empty = length - filled;
  return "█".repeat(filled) + "░".repeat(empty);
}

/**
 * Calculate Levenshtein distance between two strings for fuzzy matching
 */
function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = [];
  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

/**
 * Common abbreviations for heroes
 */
const HERO_ABBREVIATIONS: Record<string, string> = {
  // Two letter abbreviations
  "im": "Iron Man",
  "if": "Iron Fist",
  "sm": "Spider-Man",
  "bw": "Black Widow",
  "bp": "Black Panther",
  "cm": "Captain America",
  "cd": "Cloak & Dagger",
  "dd": "Daredevil",
  "ds": "Doctor Strange",
  "eb": "Elsa Bloodstone",
  "ef": "Emma Frost",
  "gm": "Groot",
  "hw": "Hawkeye",
  "hs": "Hela",
  "ht": "Human Torch",
  "jl": "Jeff the Land Shark",
  "ls": "Luna Snow",
  "mk": "Moon Knight",
  "nm": "Namor",
  "pp": "Peni Parker",
  "ps": "Psylocke",
  "rr": "Rocket Raccoon",
  "rg": "Rogue",
  "sw": "Scarlet Witch",
  "sq": "Squirrel Girl",
  "sl": "Star-Lord",
  "sr": "Storm",
  "tp": "The Punisher",
  "tt": "The Thing",
  "wf": "White Fox",
  "ws": "Winter Soldier",
  "wv": "Wolverine",
  // Common nicknames
  "spidey": "Spider-Man",
  "punisher": "The Punisher",
  "thing": "The Thing",
};

/**
 * Fuzzy match a hero name against the input.
 * Handles variations like "spidey", "spider man", "spiderman", "spider-man"
 * Also handles articles like "The", "A", "An" (e.g., "thing" matches "The Thing")
 */
function fuzzyMatchHero(input: string): string | null {
  const normalized = input.toLowerCase().trim().replace(/[\s\-]/g, "");
  
  // Check abbreviations first
  if (HERO_ABBREVIATIONS[normalized]) {
    return HERO_ABBREVIATIONS[normalized];
  }
  
  // Helper to normalize hero names by removing articles
  const stripArticles = (name: string): string => {
    return name.toLowerCase().replace(/^(the|a|an)\s+/i, "").replace(/[\s\-]/g, "");
  };
  
  const normalizedWithoutArticles = stripArticles(input);

  // First try exact match (case-insensitive)
  const exactMatch = HEROES.find(h => h.name.toLowerCase() === input.toLowerCase());
  if (exactMatch) return exactMatch.name;

  // Try normalized match (remove spaces and hyphens)
  const normalizedMatch = HEROES.find(
    h => h.name.toLowerCase().replace(/[\s\-]/g, "") === normalized
  );
  if (normalizedMatch) return normalizedMatch.name;

  // Try substring match
  const substringMatch = HEROES.find(h =>
    h.name.toLowerCase().replace(/[\s\-]/g, "").includes(normalized)
  );
  if (substringMatch) return substringMatch.name;

  // Try reverse - check if input is contained in hero name
  const reverseMatch = HEROES.find(h =>
    normalized.includes(h.name.toLowerCase().replace(/[\s\-]/g, ""))
  );
  if (reverseMatch) return reverseMatch.name;

  // Try matching without articles (e.g., "thing" matches "The Thing")
  const noArticlesMatch = HEROES.find(h =>
    stripArticles(h.name) === normalizedWithoutArticles
  );
  if (noArticlesMatch) return noArticlesMatch.name;

  // Try substring match without articles
  const substringNoArticlesMatch = HEROES.find(h =>
    stripArticles(h.name).includes(normalizedWithoutArticles)
  );
  if (substringNoArticlesMatch) return substringNoArticlesMatch.name;

  // Try matching individual words in hero name (e.g., "rocket" matches "Rocket Raccoon")
  const words = input.toLowerCase().split(/[\s\-]+/).filter(w => w.length > 0);
  if (words.length > 0) {
    const wordMatch = HEROES.find(h => {
      const heroWords = h.name.toLowerCase().split(/[\s\-]+/);
      return words.some(inputWord => heroWords.some(heroWord => heroWord.includes(inputWord) || inputWord.includes(heroWord)));
    });
    if (wordMatch) return wordMatch.name;
  }

  // Try Levenshtein distance for typos and close matches
  const normalizedInput = normalized;
  const candidates = HEROES.map(h => ({
    hero: h,
    distance: levenshteinDistance(normalizedInput, h.name.toLowerCase().replace(/[\s\-]/g, ""))
  })).filter(c => c.distance <= Math.max(3, Math.floor(normalizedInput.length * 0.3)));
  
  if (candidates.length > 0) {
    candidates.sort((a, b) => a.distance - b.distance);
    return candidates[0].hero.name;
  }

  return null;
}

/**
 * Build slash commands for the bot.
 */
function buildSlashCommands() {
  const commands: any[] = [];

  // /hero command - users type the hero name directly
  const heroCommand = new SlashCommandBuilder()
    .setName("hero")
    .setDescription("Check a hero's proficiency level (yours or a friend's)")
    .addStringOption(option =>
      option
        .setName("name")
        .setDescription("Hero name (e.g., Namor, Spider-Man, Spidey)")
        .setRequired(true)
    )
    .addUserOption(option =>
      option
        .setName("user")
        .setDescription("Discord user to check (leave empty to check your own)")
        .setRequired(false)
    );

  commands.push(heroCommand.toJSON());

  // /link command to link Discord account to tracker
  const linkCommand = new SlashCommandBuilder()
    .setName("link")
    .setDescription("Link your Discord account to your Rivals Tracker UID")
    .addStringOption(option =>
      option
        .setName("uid")
        .setDescription("Your Marvel Rivals UID (same as your tracker login)")
        .setRequired(true)
    );

  commands.push(linkCommand.toJSON());

  // /profile command
  const profileCommand = new SlashCommandBuilder()
    .setName("profile")
    .setDescription("View your overall proficiency summary (yours or a friend's)")
    .addUserOption(option =>
      option
        .setName("user")
        .setDescription("Discord user to check (leave empty to check your own)")
        .setRequired(false)
    );

  commands.push(profileCommand.toJSON());

  // /update command to update hero levels
  const updateCommand = new SlashCommandBuilder()
    .setName("update")
    .setDescription("Update your hero level and experience")
    .addStringOption(option =>
      option
        .setName("hero")
        .setDescription("Hero name (e.g., Namor, Spider-Man, Spidey)")
        .setRequired(true)
    )
    .addIntegerOption(option =>
      option
        .setName("level")
        .setDescription("Hero proficiency level (1-70)")
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(70)
    )
    .addIntegerOption(option =>
      option
        .setName("exp")
        .setDescription("Experience points (0-3100)")
        .setRequired(false)
        .setMinValue(0)
        .setMaxValue(3100)
    );

  commands.push(updateCommand.toJSON());

  // /name command to update display name
  const nameCommand = new SlashCommandBuilder()
    .setName("name")
    .setDescription("Update your display name")
    .addStringOption(option =>
      option
        .setName("newname")
        .setDescription("Your new display name (1-28 characters)")
        .setRequired(true)
        .setMinLength(1)
        .setMaxLength(28)
    );

  commands.push(nameCommand.toJSON());

  // /help command - send DM with all commands
  const helpCommand = new SlashCommandBuilder()
    .setName("help")
    .setDescription("Get help with all available commands");

  commands.push(helpCommand.toJSON());

  return commands;
}

/**
 * Safely send an error embed reply. Handles both deferred and non-deferred states.
 */
async function safeErrorReply(interaction: ChatInputCommandInteraction, title: string, description: string) {
  const embed = new EmbedBuilder()
    .setColor(0xff0000)
    .setTitle(title)
    .setDescription(description);

  try {
    if (interaction.deferred || interaction.replied) {
      await interaction.editReply({ embeds: [embed] });
    } else {
      await interaction.reply({ embeds: [embed], flags: 64 });
    }
  } catch (err) {
    console.error("[Discord] Failed to send error reply:", err);
  }
}

// ─── Command Handlers ──────────────────────────────────────────────────────

async function handleHeroCommand(interaction: ChatInputCommandInteraction) {
  try {
    // Defer the reply if not already deferred
    if (!interaction.deferred && !interaction.replied) {
      try {
        await interaction.deferReply();
      } catch (error) {
        console.error("[Discord] Failed to defer /hero reply:", error);
        return;
      }
    }
  } catch (error) {
    console.error("[Discord] Error in /hero defer:", error);
    return;
  }

  const heroInput = interaction.options.getString("name", true);
  const mentionedUser = interaction.options.getUser("user");

  // Use fuzzy matching to find the hero
  const heroName = fuzzyMatchHero(heroInput);
  if (!heroName) {
    await safeErrorReply(interaction, "Hero Not Found", `Could not find a hero matching "${heroInput}". Try a different name!`);
    return;
  }

  let user;
  if (mentionedUser) {
    user = await db.getUserByDiscordId(mentionedUser.id);
  } else {
    user = await db.getUserByDiscordId(interaction.user.id);
  }

  if (!user) {
    await safeErrorReply(
      interaction,
      "Account Not Found",
      mentionedUser
        ? `No account found for user: **${mentionedUser.username}**`
        : "Your Discord isn't linked yet! Use `/link <your-uid>` to connect your account."
    );
    return;
  }

  const progress = await db.getHeroProgressForUser(user.id);
  const hero = HEROES.find(h => h.name === heroName);
  if (!hero) {
    await safeErrorReply(interaction, "Error", "Hero data not found.");
    return;
  }
  const heroProgress = progress.find(p => p.heroId === hero.id);

  if (!heroProgress) {
    await interaction.editReply({
      embeds: [
        new EmbedBuilder()
          .setColor(0xf59e0b)
          .setTitle(`${heroName} - No Progress`)
          .setDescription("This hero hasn't been tracked yet. Update your levels using `/update` or on the tracker website!"),
      ],
    });
    return;
  }

  const rankTitle = getRankTitle(heroProgress.level);
  const tierData = getTierProgress(heroProgress.level, heroProgress.currentXp);
  const upcomingRewards = getUpcomingRewards(heroProgress.level);
  const tierColor = TIER_COLORS[rankTitle] || 0xffffff;
  const progressBar = createProgressBar(tierData.levelProgressPercent);

  const avatar = getHeroAvatarForLevel(heroName, heroProgress.level);

  const playerName = user.displayName || user.name || user.openId;
  const isOwnProgress = !mentionedUser;
  const titleSuffix = isOwnProgress ? "" : ` - ${playerName}`;

  const nextReward = upcomingRewards && upcomingRewards.length > 0 ? upcomingRewards[0].reward : "Max Level!";
  const nextRewardLevel = upcomingRewards && upcomingRewards.length > 0 ? `LV ${upcomingRewards[0].level}` : "N/A";
  const tierStatus = heroProgress.level >= 70 ? "MAX TIER" : `${rankTitle}`;
  const tierProgressBar = createProgressBar(tierData.tierProgressPercent);

  const embed = new EmbedBuilder()
    .setColor(tierColor)
    .setTitle(`${heroName} — ${rankTitle}${titleSuffix}`)
    .setDescription(`${playerName}'s ${heroName} proficiency`)
    .addFields(
      {
        name: "Level",
        value: `${heroProgress.level} / 70`,
        inline: true,
      },
      {
        name: "Rank",
        value: rankTitle,
        inline: true,
      },
      {
        name: "Role",
        value: hero.role,
        inline: true,
      },
      {
        name: `Level Progress (${tierData.levelProgressPercent}%)`,
        value: progressBar,
        inline: false,
      },
      {
        name: "Current XP",
        value: `${heroProgress.currentXp.toLocaleString()} XP`,
        inline: true,
      },
      {
        name: "Next Reward",
        value: nextReward,
        inline: true,
      },
      {
        name: `Tier Progress — ${tierStatus}`,
        value: tierProgressBar,
        inline: false,
      },
      {
        name: "Status",
        value: heroProgress.level >= 70 ? "MAX TIER ⭐" : rankTitle,
        inline: true,
      },
      {
        name: "Upcoming Rewards",
        value: `${nextRewardLevel}: ${nextReward}`,
        inline: true,
      }
    )
    .setFooter({ text: `User: ${playerName} • Use /update to change levels` });
  
  // Only set thumbnail if URL is valid
  if (avatar && avatar.trim() !== "") {
    embed.setThumbnail(avatar);
  }

  await interaction.editReply({ embeds: [embed] });
}

async function handleLinkCommand(interaction: ChatInputCommandInteraction) {
  const uid = interaction.options.getString("uid", true);

  // Link is ephemeral - defer with ephemeral flag
  try {
    await interaction.deferReply({ flags: 64 });
  } catch (error) {
    console.error("[Discord] Failed to defer link reply:", error);
    return;
  }

  try {
    const user = await db.getUserByOpenId(uid);
    if (!user) {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("UID Not Found")
            .setDescription(
              `No account found for UID: **${uid}**\n\nMake sure you've registered on the tracker website first.`
            ),
        ],
      });
      return;
    }

    await db.linkDiscordId(user.id, interaction.user.id);

    await interaction.editReply({
      embeds: [
        new EmbedBuilder()
          .setColor(0x22c55e)
          .setTitle("Account Linked!")
          .setDescription(
            `Your Discord account is now linked to UID: **${uid}**\n\nYou can now use \`/hero\` commands without specifying a UID.`
          ),
      ],
    });
  } catch (error) {
    console.error("[Discord] Link command error:", error);
    await safeErrorReply(interaction, "Error", "Failed to link your account. Please try again.");
  }
}

async function handleProfileCommand(interaction: ChatInputCommandInteraction) {
  const mentionedUser = interaction.options.getUser("user");

  let user;
  if (mentionedUser) {
    user = await db.getUserByDiscordId(mentionedUser.id);
  } else {
    user = await db.getUserByDiscordId(interaction.user.id);
  }

  if (!user) {
    await safeErrorReply(
      interaction,
      "Account Not Found",
      mentionedUser
        ? `No account found for user: **${mentionedUser.username}**`
        : "Your Discord isn't linked yet! Use `/link <your-uid>` to connect your account."
    );
    return;
  }

  const progress = await db.getHeroProgressForUser(user.id);
  const tracked = progress.filter(p => p.level > 1 || p.currentXp > 0);

  const playerName = user.displayName || user.name || user.openId;
  const isOwnProfile = !mentionedUser;
  const titlePrefix = isOwnProfile ? playerName : playerName;

  if (tracked.length === 0) {
    await interaction.editReply({
      embeds: [
        new EmbedBuilder()
          .setColor(0xf59e0b)
          .setTitle(`${titlePrefix}'s Profile`)
          .setDescription("No hero progress tracked yet. Update your levels on the tracker website!"),
      ],
    });
    return;
  }

  // Calculate stats
  const avgLevelExact = tracked.reduce((sum, p) => sum + p.level, 0) / tracked.length;
  const maxLevel = Math.max(...tracked.map(p => p.level));
  const maxHeroProgress = tracked.find(p => p.level === maxLevel);
  const maxHero = maxHeroProgress ? HEROES.find(h => h.id === maxHeroProgress.heroId) : null;
  
  // Calculate account rank
  const accountRank = calculateAccountRank(avgLevelExact, tracked.length, HEROES.length);
  const accountRankColor = getAccountRankColorHex(accountRank.rankTitle);
  
  // Create progress bar for account rank
  const accountProgressBar = createProgressBar(accountRank.progressPercent, 15);

  const badge = getBadgeForRank(accountRank.rankTitle);
  const embed = new EmbedBuilder()
    .setColor(accountRankColor)
    .setTitle(`${titlePrefix}'s Profile`)
    .addFields(
      {
        name: "Heroes Tracked",
        value: `${accountRank.heroesTracked} / ${accountRank.totalHeroes}`,
        inline: true,
      },
      {
        name: "Average Level",
        value: `${accountRank.avgLevel.toFixed(1)}`,
        inline: true,
      },
      {
        name: "Highest Hero",
        value: `${maxHero?.name} (Level ${maxLevel})`,
        inline: false,
      },
      {
        name: "Account Rank",
        value: `**${accountRank.level} — ${accountRank.rankTitle}**`,
        inline: true,
      },
      {
        name: `Progress to Level ${accountRank.nextLevel}`,
        value: `${accountProgressBar} ${accountRank.progressPercent}%`,
        inline: true,
      }
    )
    .setFooter({ text: `User: ${playerName} • Use /update to change levels` });
  
  // Only set thumbnail if URL is valid
  if (badge.squareUrl && badge.squareUrl.trim() !== "") {
    embed.setThumbnail(badge.squareUrl);
  }

  await interaction.editReply({ embeds: [embed] });
}

async function handleUpdateCommand(interaction: ChatInputCommandInteraction) {
  try {
    // Defer the reply if not already deferred
    if (!interaction.deferred && !interaction.replied) {
      try {
        await interaction.deferReply();
      } catch (error) {
        console.error("[Discord] Failed to defer /update reply:", error);
        return;
      }
    }

    const heroInput = interaction.options.getString("hero", true);
    const level = interaction.options.getInteger("level", true);
    const exp = interaction.options.getInteger("exp") ?? 0;

    // Get user
    const user = await db.getUserByDiscordId(interaction.user.id);
    if (!user) {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Account Not Found")
            .setDescription("Your Discord isn't linked yet! Use `/link <your-uid>` to connect your account.")
        ]
      });
      return;
    }

    // Fuzzy match hero
    const heroName = fuzzyMatchHero(heroInput);
    if (!heroName) {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Hero Not Found")
            .setDescription(`Could not find a hero matching "${heroInput}". Try again with a different name.`)
        ]
      });
      return;
    }

    const hero = HEROES.find(h => h.name === heroName);
    if (!hero) {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Hero Not Found")
            .setDescription(`Could not find hero "${heroName}".`)
        ]
      });
      return;
    }

    // Update hero progress directly (no confirmation needed)
    await db.upsertHeroProgress(user.id, hero.id, level, exp);

    // Send success message
    const heroAvatarUrl = getHeroAvatarForLevel(hero.name, level);
    const successEmbed = new EmbedBuilder()
      .setColor(0x22c55e)
      .setTitle("Update Successful")
      .setDescription(`**${hero.name}** updated to Level ${level} with ${exp} experience.`);
    
    // Only set thumbnail if URL is valid
    if (heroAvatarUrl && heroAvatarUrl.trim() !== "") {
      successEmbed.setThumbnail(heroAvatarUrl);
    }
    
    await interaction.editReply({
      embeds: [successEmbed],
      components: []
    });
  } catch (error) {
    console.error("[Discord] /update error:", error);
    try {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Error")
            .setDescription(`An error occurred: ${error instanceof Error ? error.message : String(error)}`)
        ]
      });
    } catch (replyError) {
      console.error("[Discord] Failed to send error reply:", replyError);
    }
  }
}

// ─── Button Handlers ───────────────────────────────────────────────────────
// Removed: No longer using button interactions for /update and /name commands
// Both commands now update directly without confirmation


async function handleNameCommand(interaction: ChatInputCommandInteraction) {
  const newName = interaction.options.getString("newname", true);

  // Note: /name is excluded from central defer, so we always need to defer here
  try {
    await interaction.deferReply();
  } catch (error) {
    console.error("[Discord] Failed to defer /name reply:", error);
    return;
  }

  // Do DB lookup
  const user = await db.getUserByDiscordId(interaction.user.id);
  if (!user) {
    await interaction.editReply({
      embeds: [
        new EmbedBuilder()
          .setColor(0xff0000)
          .setTitle("Account Not Found")
          .setDescription("Your Discord isn't linked yet! Use `/link <your-uid>` to connect your account.")
      ]
    });
    return;
  }

  // Build confirmation embed
  const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = await import("discord.js");
  const encodedName = Buffer.from(newName).toString("base64");

  const confirmEmbed = new EmbedBuilder()
    .setColor(0x3b82f6)
    .setTitle("Confirm Name Change")
    .setDescription(`Are you sure you want to change your display name?`)
    .addFields(
      { name: "Current Name", value: user.displayName || user.name || "(not set)", inline: true },
      { name: "New Name", value: newName, inline: true }
    );

  const row = new ActionRowBuilder()
    .addComponents(
      new ButtonBuilder()
        .setCustomId(`name_confirm_${interaction.user.id}_${user.id}_${encodedName}`)
        .setLabel("Yes, Change Name")
        .setStyle(ButtonStyle.Success),
      new ButtonBuilder()
        .setCustomId(`name_cancel_${interaction.user.id}`)
        .setLabel("Cancel")
        .setStyle(ButtonStyle.Danger)
    ) as any;

  await interaction.editReply({
    embeds: [confirmEmbed],
    components: [row as any],
  });
}

async function handleHelpCommand(interaction: ChatInputCommandInteraction) {
  // Create help embed with all commands
  const helpEmbed = new EmbedBuilder()
    .setColor(0x3b82f6)
    .setTitle("Rivals Hero Tracker - Commands")
    .setDescription("Here are all the available commands:")
    .addFields(
      {
        name: "/hero [name] [user]",
        value: "Check a hero's proficiency level. Leave [user] empty to check your own.",
        inline: false
      },
      {
        name: "/update [hero] [level] [exp]",
        value: "Update a hero's level and experience.",
        inline: false
      },
      {
        name: "/name [newname]",
        value: "Update your display name.",
        inline: false
      },
      {
        name: "/profile [user]",
        value: "View your or someone else's full profile with all tracked heroes.",
        inline: false
      },
      {
        name: "/link [your-uid]",
        value: "Link your Discord account to your tracker profile.",
        inline: false
      },
      {
        name: "/help",
        value: "Show this help message.",
        inline: false
      }
    )
    .setFooter({ text: "Bot created by Rey" });

  // Reply immediately with ephemeral flag (no defer needed)
  try {
    await interaction.reply({
      embeds: [helpEmbed],
      ephemeral: true
    });
  } catch (error) {
    console.error("[Discord] Failed to send help message:", error);
    await interaction.reply({
      embeds: [
        new EmbedBuilder()
          .setColor(0xff0000)
          .setTitle("Error")
          .setDescription("Could not display help message. Please try again later.")
      ],
      ephemeral: true
    });
  }
}

// ─── Button Interaction Handler ────────────────────────────────────────────

async function handleButtonInteraction(interaction: ButtonInteraction) {
  const customId = interaction.customId;

  // Handle /name confirmation buttons
  if (customId.startsWith("name_confirm_")) {
    // Extract author ID, user ID, and encoded name from custom ID
    const parts = customId.split("_");
    const authorId = parts[2];
    const userId = parts[3];
    const encodedName = parts[4];
    const newName = Buffer.from(encodedName, "base64").toString("utf-8");

    // Verify that only the command author can click this button
    if (interaction.user.id !== authorId) {
      try {
        // Just defer - don't change anything, buttons stay visible
        await interaction.deferUpdate();
      } catch (error) {
        console.error("[Discord] Failed to defer unauthorized button:", error);
      }
      return;
    }

    // Defer the button interaction
    try {
      await interaction.deferUpdate();
    } catch (error) {
      console.error("[Discord] Failed to defer button update:", error);
      return;
    }

    // Update the display name in the database
    try {
      await db.updateDisplayName(parseInt(userId), newName);
      
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0x22c55e)
            .setTitle("Name Changed!")
            .setDescription(`Your display name has been updated to: **${newName}**`)
        ],
        components: []
      });
    } catch (error) {
      console.error("[Discord] Failed to update display name:", error);
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Error")
            .setDescription("Failed to update your display name. Please try again.")
        ],
        components: []
      });
    }
  } else if (customId.startsWith("name_cancel_")) {
    // Handle cancel button
    const authorId = customId.split("_")[2];
    
    // Verify that only the command author can click this button
    if (interaction.user.id !== authorId) {
      try {
        // Just defer - don't change anything, buttons stay visible
        await interaction.deferUpdate();
      } catch (error) {
        console.error("[Discord] Failed to defer unauthorized cancel button:", error);
      }
      return;
    }
    
    try {
      await interaction.deferUpdate();
    } catch (error) {
      console.error("[Discord] Failed to defer cancel button:", error);
      return;
    }

    await interaction.editReply({
      embeds: [
        new EmbedBuilder()
          .setColor(0xf59e0b)
          .setTitle("Cancelled")
          .setDescription("Name change cancelled.")
      ],
      components: []
    });
  }
}

// ─── Bot Startup ───────────────────────────────────────────────────────────

export async function startDiscordBot() {
  const token = ENV.discordBotToken;
  if (!token) {
    console.log("[Discord] No bot token configured, skipping Discord bot startup");
    return;
  }

  try {
    // Register slash commands
    const rest = new REST({ version: "10" }).setToken(token);
    const commands = buildSlashCommands();

    // Get the bot's application ID
    const botUser: any = await rest.get(Routes.user());
    const applicationId = botUser.id;

    console.log(`[Discord] Registering ${commands.length} slash commands...`);
    
    // Delete old commands first to force cache refresh
    try {
      const existingCommands = await rest.get(Routes.applicationCommands(applicationId));
      if (Array.isArray(existingCommands)) {
        for (const cmd of existingCommands) {
          await rest.delete(Routes.applicationCommand(applicationId, cmd.id));
        }
        console.log(`[Discord] Deleted ${existingCommands.length} old commands`);
      }
    } catch (err) {
      console.error("[Discord] Failed to delete old commands:", err);
    }
    
    // Register new commands
    await rest.put(Routes.applicationCommands(applicationId), { body: commands });
    console.log("[Discord] Slash commands registered successfully");

    // Create and start the bot client
    const client = new Client({
      intents: [GatewayIntentBits.Guilds],
    });

    client.on("ready", async () => {
      console.log(`[Discord] Bot logged in as ${client.user?.tag}`);
      
      // Set bot description with commands
      if (client.user) {
        try {
          await client.user.setPresence({
            activities: [
              {
                name: "/help for commands | Bot created by Rey",
                type: 0 // PLAYING
              }
            ]
          });
        } catch (err) {
          console.error("[Discord] Failed to set presence:", err);
        }
      }
    });

    // ─── SINGLE interaction handler for ALL interaction types ───────────
    client.on("interactionCreate", async (interaction) => {
      // Handle autocomplete
      if (interaction.isAutocomplete()) {
        try {
          const focusedOption = interaction.options.getFocused(true);
          if (focusedOption.name === "name" || focusedOption.name === "hero") {
            const input = focusedOption.value.toLowerCase();
            const matches = HEROES.filter(hero =>
              hero.name.toLowerCase().replace(/[\s\-]/g, "").includes(input.replace(/[\s\-]/g, ""))
            ).slice(0, 25);

            await interaction.respond(
              matches.map(hero => ({
                name: hero.name,
                value: hero.name,
              }))
            );
          }
        } catch (err) {
          // Autocomplete errors are non-critical, just log
          console.error("[Discord] Autocomplete error:", err);
        }
        return;
      }

      // Handle button interactions
      if (interaction.isButton()) {
        try {
          await handleButtonInteraction(interaction);
        } catch (error) {
          console.error("[Discord] Button interaction error:", error);
          try {
            await interaction.update({
              embeds: [
                new EmbedBuilder()
                  .setColor(0xff0000)
                  .setTitle("Error")
                  .setDescription("Failed to process. Please try again."),
              ],
              components: [],
            });
          } catch (replyError) {
            console.error("[Discord] Failed to send button error reply:", replyError);
          }
        }
        return;
      }

      // Handle slash commands
      if (interaction.isChatInputCommand()) {
        const { commandName } = interaction;

        // Defer reply ONCE here for all commands (except /link which is ephemeral, and /help, /name, /update, /hero which handle their own replies)
        const shouldDeferCentrally = commandName !== "link" && commandName !== "help" && commandName !== "name" && commandName !== "update" && commandName !== "hero";
        if (shouldDeferCentrally) {
          try {
            await interaction.deferReply();
          } catch (error) {
            console.error(`[Discord] Failed to defer reply for /${commandName}:`, error);
            return; // Can't respond if defer fails
          }
        } else {
          console.log(`[Discord] Skipping central defer for /${commandName}`);
        }

        try {
          switch (commandName) {
            case "hero":
              await handleHeroCommand(interaction);
              break;
            case "link":
              await handleLinkCommand(interaction);
              break;
            case "profile":
              await handleProfileCommand(interaction);
              break;
            case "update":
              await handleUpdateCommand(interaction);
              break;
            case "name":
              await handleNameCommand(interaction);
              break;
            case "help":
              await handleHelpCommand(interaction);
              break;
            default:
              console.warn(`[Discord] Unknown command: ${commandName}`);
          }
        } catch (error) {
          console.error(`[Discord] Error handling /${commandName}:`, error);
          await safeErrorReply(
            interaction,
            "Error",
            "An unexpected error occurred. Please try again later."
          );
        }
        return;
      }
    });

    await client.login(token);
  } catch (error) {
    console.error("[Discord] Failed to start bot:", error);
  }
}
