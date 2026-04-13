import { Client, REST, Routes, SlashCommandBuilder, EmbedBuilder, GatewayIntentBits, Interaction } from "discord.js";
import { ENV } from "./_core/env";
import * as db from "./db";
import { HEROES, getTierProgress, getUpcomingRewards, getRankTitle } from "../shared/proficiency";
import { getRawHeroAvatarForLevel } from "../shared/heroAvatars";

const TIER_COLORS: Record<string, number> = {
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

function createProgressBar(percent: number, length: number = 10): string {
  const filled = Math.round((percent / 100) * length);
  const empty = length - filled;
  return "█".repeat(filled) + "░".repeat(empty);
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

  return null;
}

/**
 * Build slash commands for the bot.
 * Uses autocomplete for the hero name option to support all 48 heroes.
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
        .setDescription("Hero proficiency level (1-50)")
        .setRequired(true)
        .setMinValue(1)
        .setMaxValue(50)
    )
    .addIntegerOption(option =>
      option
        .setName("exp")
        .setDescription("Experience points (0-100)")
        .setRequired(false)
        .setMinValue(0)
        .setMaxValue(100)
    );

  commands.push(updateCommand.toJSON());

  return commands;
}

async function handleHeroCommand(interaction: Interaction) {
  if (!interaction.isChatInputCommand()) return;

  const heroInput = interaction.options.getString("name", true);
  const mentionedUser = interaction.options.getUser("user");
  const uid = interaction.options.getString("uid");

  try {
    await interaction.deferReply();
  } catch (error) {
    console.error("[Discord] Failed to defer reply:", error);
    return;
  }

  try {
    // Use fuzzy matching to find the hero
    const heroName = fuzzyMatchHero(heroInput);
    if (!heroName) {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Hero Not Found")
            .setDescription(`Could not find a hero matching "${heroInput}". Try a different name!`),
        ],
      });
      return;
    }

    let user;
    if (uid) {
      user = await db.getUserByOpenId(uid);
    } else if (mentionedUser) {
      user = await db.getUserByDiscordId(mentionedUser.id);
    } else {
      user = await db.getUserByDiscordId(interaction.user.id);
    }

    if (!user) {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Account Not Found")
            .setDescription(
              mentionedUser
                ? `No account found for user: **${mentionedUser.username}**`
                : "Your Discord isn't linked yet! Use `/link <your-uid>` to connect your account."
            ),
        ],
      });
      return;
    }

    const progress = await db.getHeroProgressForUser(user.id);
    const hero = HEROES.find(h => h.name === heroName);
    if (!hero) {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Error")
            .setDescription("Hero data not found."),
        ],
      });
      return;
    }
    const heroProgress = progress.find(p => p.heroId === hero.id);

    if (!heroProgress) {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xf59e0b)
            .setTitle(`${heroName} - No Progress`)
            .setDescription("This hero hasn't been tracked yet. Update your levels on the tracker website!"),
        ],
      });
      return;
    }

    const rankTitle = getRankTitle(heroProgress.level);
    const tierData = getTierProgress(heroProgress.level, heroProgress.currentXp);
    const upcomingRewards = getUpcomingRewards(heroProgress.level);
    const tierColor = TIER_COLORS[rankTitle] || 0xffffff;
    const progressBar = createProgressBar(tierData.levelProgressPercent);

    const avatar = getRawHeroAvatarForLevel(heroName, heroProgress.level);
    const isChampion = heroProgress.level >= 50;

    const playerName = user.displayName || user.name || user.openId;
    const isOwnProgress = !mentionedUser && !uid;
    const titleSuffix = isOwnProgress ? "" : ` - ${playerName}`;

    const nextReward = upcomingRewards && upcomingRewards.length > 0 ? upcomingRewards[0].reward : "Max Level!";
    const nextRewardLevel = upcomingRewards && upcomingRewards.length > 0 ? `LV ${upcomingRewards[0].level}` : "N/A";
    const tierStatus = heroProgress.level >= 70 ? "MAX TIER" : `${rankTitle}`;
    const tierProgressBar = createProgressBar(tierData.tierProgressPercent);

    const embed = new EmbedBuilder()
      .setColor(tierColor)
      .setTitle(`${heroName} — ${rankTitle}${titleSuffix}`)
      .setDescription(`${user.openId}'s ${heroName} proficiency`)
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
      .setThumbnail(avatar)
      .setFooter({ text: `Rivals Proficiency Tracker • Today at ${new Date().toLocaleTimeString()}` });

    await interaction.editReply({ embeds: [embed] });
  } catch (error) {
    console.error("[Discord] Error handling hero command:", error);
    try {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Error")
            .setDescription("Failed to retrieve hero data. Please try again."),
        ],
      });
    } catch (replyError) {
      console.error("[Discord] Failed to send error reply:", replyError);
    }
  }
}

async function handleLinkCommand(interaction: Interaction) {
  if (!interaction.isChatInputCommand()) return;

  const uid = interaction.options.getString("uid", true);

  try {
    await interaction.deferReply({ flags: 64 }); // ephemeral
  } catch (error) {
    console.error("[Discord] Failed to defer reply:", error);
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
    try {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Error")
            .setDescription("Failed to link your account. Please try again."),
        ],
      });
    } catch (replyError) {
      console.error("[Discord] Failed to send error reply:", replyError);
    }
  }
}

async function handleProfileCommand(interaction: Interaction) {
  if (!interaction.isChatInputCommand()) return;

  const mentionedUser = interaction.options.getUser("user");

  try {
    await interaction.deferReply();
  } catch (error) {
    console.error("[Discord] Failed to defer reply:", error);
    return;
  }

  try {
    let user;
    if (mentionedUser) {
      user = await db.getUserByDiscordId(mentionedUser.id);
    } else {
      user = await db.getUserByDiscordId(interaction.user.id);
    }

    if (!user) {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Account Not Found")
            .setDescription(
              mentionedUser
                ? `No account found for user: **${mentionedUser.username}**`
                : "Your Discord isn't linked yet! Use `/link <your-uid>` to connect your account."
            ),
        ],
      });
      return;
    }

    const progress = await db.getHeroProgressForUser(user.id);
    const tracked = progress.filter(p => p.level > 1 || p.currentXp > 0);

    if (tracked.length === 0) {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xf59e0b)
            .setTitle(`${user.name || user.openId}'s Profile`)
            .setDescription("No hero progress tracked yet. Update your levels on the tracker website!"),
        ],
      });
      return;
    }

    // Calculate stats
    const avgLevel = Math.round(tracked.reduce((sum, p) => sum + p.level, 0) / tracked.length);
    const maxLevel = Math.max(...tracked.map(p => p.level));
    const maxHeroProgress = tracked.find(p => p.level === maxLevel);
    const maxHero = maxHeroProgress ? HEROES.find(h => h.id === maxHeroProgress.heroId) : null;

    const playerName = user.displayName || user.name || user.openId;
    const isOwnProfile = !mentionedUser;
    const titleSuffix = isOwnProfile ? "'s Profile" : ` - ${playerName}'s Profile`;

    const embed = new EmbedBuilder()
      .setColor(0x9333ea)
      .setTitle(`Profile${titleSuffix}`)
      .addFields(
        {
          name: "Heroes Tracked",
          value: `${tracked.length} / ${HEROES.length}`,
          inline: true,
        },
        {
          name: "Average Level",
          value: `${avgLevel}`,
          inline: true,
        },
        {
          name: "Highest Hero",
          value: `${maxHero?.name} (Level ${maxLevel})`,
          inline: false,
        }
      );

    await interaction.editReply({ embeds: [embed] });
  } catch (error) {
    console.error("[Discord] Profile command error:", error);
    try {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Error")
            .setDescription("Failed to retrieve profile. Please try again."),
        ],
      });
    } catch (replyError) {
      console.error("[Discord] Failed to send error reply:", replyError);
    }
  }
}

async function handleUpdateCommand(interaction: Interaction) {
  if (!interaction.isChatInputCommand()) return;

  const heroInput = interaction.options.getString("hero", true);
  const level = interaction.options.getInteger("level", true);
  const exp = interaction.options.getInteger("exp") ?? 0;

  try {
    await interaction.deferReply();
  } catch (error) {
    console.error("[Discord] Failed to defer reply:", error);
    return;
  }

  try {
    // Get user
    const user = await db.getUserByDiscordId(interaction.user.id);
    if (!user) {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Account Not Found")
            .setDescription("Your Discord isn't linked yet! Use `/link <your-uid>` to connect your account."),
        ],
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
            .setDescription(`Could not find a hero matching "${heroInput}". Try again with a different name.`),
        ],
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
            .setDescription(`Could not find hero "${heroName}".`),
        ],
      });
      return;
    }

    // Create confirmation embed
    const confirmEmbed = new EmbedBuilder()
      .setColor(0x9333ea)
      .setTitle("Confirm Update")
      .setDescription(`Are you sure you want to update **${hero.name}**?`)
      .addFields(
        { name: "Level", value: `${level}`, inline: true },
        { name: "Experience", value: `${exp}%`, inline: true },
        { name: "Role", value: hero.role, inline: true }
      )
      .setThumbnail(getRawHeroAvatarForLevel(hero.name, level));

    // Create buttons
    const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = await import("discord.js");
    const row = new ActionRowBuilder()
      .addComponents(
        new ButtonBuilder()
          .setCustomId(`update_confirm_${hero.id}_${level}_${exp}`)
          .setLabel("Yes, Update")
          .setStyle(ButtonStyle.Success),
        new ButtonBuilder()
          .setCustomId("update_cancel")
          .setLabel("Cancel")
          .setStyle(ButtonStyle.Danger)
      ) as any;

    await interaction.editReply({
      embeds: [confirmEmbed],
      components: [row as any],
    });
  } catch (error) {
    console.error("[Discord] Update command error:", error);
    try {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Error")
            .setDescription("Failed to process update. Please try again."),
        ],
      });
    } catch (replyError) {
      console.error("[Discord] Failed to send error reply:", replyError);
    }
  }
}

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
    await rest.put(Routes.applicationCommands(applicationId), { body: commands });
    console.log("[Discord] Slash commands registered successfully");

    // Create and start the bot client
    const client = new Client({
      intents: [GatewayIntentBits.Guilds],
    });

    client.on("ready", () => {
      console.log(`[Discord] Bot logged in as ${client.user?.tag}`);
    });

    // Handle autocomplete interactions
    client.on("interactionCreate", async (interaction) => {
      if (interaction.isAutocomplete()) {
        const focusedOption = interaction.options.getFocused(true);

        if (focusedOption.name === "name") {
          const input = focusedOption.value.toLowerCase();

          // Filter heroes based on input
          const matches = HEROES.filter(hero =>
            hero.name.toLowerCase().replace(/[\s\-]/g, "").includes(input.replace(/[\s\-]/g, ""))
          ).slice(0, 25); // Discord limits to 25 choices

          await interaction.respond(
            matches.map(hero => ({
              name: hero.name,
              value: hero.name,
            }))
          );
        }
      }
    });

    client.on("interactionCreate", async (interaction) => {
      if (!interaction.isChatInputCommand()) return;

      const { commandName } = interaction;

      try {
        if (commandName === "hero") {
          await handleHeroCommand(interaction);
        } else if (commandName === "link") {
          await handleLinkCommand(interaction);
        } else if (commandName === "profile") {
          await handleProfileCommand(interaction);
        } else if (commandName === "update") {
          await handleUpdateCommand(interaction);
        }
      } catch (error) {
        console.error(`[Discord] Error handling ${commandName} command:`, error);
        try {
          if (!interaction.replied && !interaction.deferred) {
            await interaction.reply({
              embeds: [
                new EmbedBuilder()
                  .setColor(0xff0000)
                  .setTitle("Error")
                  .setDescription("An unexpected error occurred. Please try again later."),
              ],
              flags: 64,
            });
          } else if (interaction.deferred) {
            await interaction.editReply({
              embeds: [
                new EmbedBuilder()
                  .setColor(0xff0000)
                  .setTitle("Error")
                  .setDescription("An unexpected error occurred. Please try again later."),
              ],
            });
          }
        } catch (replyError) {
          console.error("[Discord] Failed to send error reply:", replyError);
        }
      }
    });

    // Handle button interactions
    client.on("interactionCreate", async (interaction) => {
      if (!interaction.isButton()) return;

      const { customId } = interaction;

      try {
        if (customId === "update_cancel") {
          await interaction.update({
            content: "Update cancelled.",
            embeds: [],
            components: [],
          });
        } else if (customId.startsWith("update_confirm_")) {
          const parts = customId.split("_");
          const heroId = parts[2];
          const level = parseInt(parts[3]);
          const exp = parseInt(parts[4]);

          // Get user
          const user = await db.getUserByDiscordId(interaction.user.id);
          if (!user) {
            await interaction.update({
              embeds: [
                new EmbedBuilder()
                  .setColor(0xff0000)
                  .setTitle("Error")
                  .setDescription("Account not found. Please link your account first."),
              ],
              components: [],
            });
            return;
          }

          // Find hero
          const hero = HEROES.find((h: any) => h.id === heroId);
          if (!hero) {
            await interaction.update({
              embeds: [
                new EmbedBuilder()
                  .setColor(0xff0000)
                  .setTitle("Error")
                  .setDescription("Hero not found."),
              ],
              components: [],
            });
            return;
          }

          // Update hero progress
          await db.upsertHeroProgress(user.id, parseInt(heroId), level, exp);

          // Send success message
          await interaction.update({
            embeds: [
              new EmbedBuilder()
                .setColor(0x22c55e)
                .setTitle("Update Successful")
                .setDescription(`**${(hero as any).name}** updated to Level ${level} with ${exp}% experience.`)
                .setThumbnail(getRawHeroAvatarForLevel((hero as any).name, level)),
            ],
            components: [],
          });
        }
      } catch (error) {
        console.error("[Discord] Button interaction error:", error);
        try {
          await interaction.update({
            embeds: [
              new EmbedBuilder()
                .setColor(0xff0000)
                .setTitle("Error")
                .setDescription("Failed to process update. Please try again."),
            ],
            components: [],
          });
        } catch (replyError) {
          console.error("[Discord] Failed to send error reply:", replyError);
        }
      }
    });

    await client.login(token);
  } catch (error) {
    console.error("[Discord] Failed to start bot:", error);
  }
}
