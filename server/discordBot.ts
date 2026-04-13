import { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder, EmbedBuilder, type Interaction } from "discord.js";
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
 * Build slash commands for every hero in the game.
 * Format: /heroname [user_uid]
 */
function buildSlashCommands() {
  const commands: any[] = [];

  // /hero command with hero name as a required option
  const heroCommand = new SlashCommandBuilder()
    .setName("hero")
    .setDescription("Check a hero's proficiency level")
    .addStringOption(option =>
      option
        .setName("name")
        .setDescription("Hero name (e.g., Namor, Spider-Man)")
        .setRequired(true)
        .addChoices(
          ...HEROES.slice(0, 25).map(h => ({ name: h.name, value: h.name.toLowerCase() }))
        )
    )
    .addStringOption(option =>
      option
        .setName("uid")
        .setDescription("Player UID (uses your linked account if not provided)")
        .setRequired(false)
    );

  commands.push(heroCommand.toJSON());

  // /hero2 for the rest of the heroes (Discord limits choices to 25)
  if (HEROES.length > 25) {
    const heroCommand2 = new SlashCommandBuilder()
      .setName("hero2")
      .setDescription("Check a hero's proficiency level (more heroes)")
      .addStringOption(option =>
        option
          .setName("name")
          .setDescription("Hero name")
          .setRequired(true)
          .addChoices(
            ...HEROES.slice(25).map(h => ({ name: h.name, value: h.name.toLowerCase() }))
          )
      )
      .addStringOption(option =>
        option
          .setName("uid")
          .setDescription("Player UID (uses your linked account if not provided)")
          .setRequired(false)
      );

    commands.push(heroCommand2.toJSON());
  }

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
    .setDescription("View your overall proficiency summary")
    .addStringOption(option =>
      option
        .setName("uid")
        .setDescription("Player UID (uses your linked account if not provided)")
        .setRequired(false)
    );

  commands.push(profileCommand.toJSON());

  return commands;
}

async function handleHeroCommand(interaction: Interaction) {
  if (!interaction.isChatInputCommand()) return;

  const heroName = interaction.options.getString("name", true);
  const uid = interaction.options.getString("uid");

  try {
    await interaction.deferReply();
  } catch (error) {
    console.error("[Discord] Failed to defer reply:", error);
    return;
  }

  try {
    let user;
    if (uid) {
      user = await db.getUserByOpenId(uid);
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
              uid
                ? `No account found for UID: **${uid}**`
                : "Your Discord isn't linked yet! Use `/link <your-uid>` to connect your account."
            ),
        ],
      });
      return;
    }

    const hero = HEROES.find(h => h.name.toLowerCase() === heroName.toLowerCase());
    if (!hero) {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Hero Not Found")
            .setDescription(`Could not find hero: **${heroName}**`),
        ],
      });
      return;
    }

    const progress = await db.getHeroProgressForUserAndHero(user.id, hero.id);
    const level = progress?.level ?? 1;
    const currentXp = progress?.currentXp ?? 0;
    const tierInfo = getTierProgress(level, currentXp);
    const upcomingRewards = getUpcomingRewards(level, 2);
    const avatarUrl = getRawHeroAvatarForLevel(hero.name, level);

    const embed = new EmbedBuilder()
      .setColor(TIER_COLORS[tierInfo.rankTitle] || 0x71717a)
      .setTitle(`${hero.name} — ${tierInfo.rankTitle}`)
      .setDescription(`**${user.name || user.openId}**'s ${hero.name} proficiency`)
      .addFields(
        {
          name: "Level",
          value: `**${level}** / 70`,
          inline: true,
        },
        {
          name: "Rank",
          value: `**${tierInfo.rankTitle}**`,
          inline: true,
        },
        {
          name: "Role",
          value: hero.role,
          inline: true,
        },
        {
          name: `Level Progress (${tierInfo.levelProgressPercent}%)`,
          value: `${createProgressBar(tierInfo.levelProgressPercent)} ${currentXp}/${tierInfo.xpForThisLevel} XP`,
          inline: false,
        },
        {
          name: `Tier Progress — ${tierInfo.rankTitle} (${tierInfo.tierProgressPercent}%)`,
          value: createProgressBar(tierInfo.tierProgressPercent),
          inline: false,
        }
      );

    if (tierInfo.nextTier) {
      embed.addFields({
        name: "Next Tier",
        value: `**${tierInfo.nextTier.name}** in ${tierInfo.levelsToNextTier} level${tierInfo.levelsToNextTier !== 1 ? "s" : ""}`,
        inline: true,
      });
    } else {
      embed.addFields({
        name: "Status",
        value: tierInfo.isMaxLevel ? "**MAX LEVEL** 🏆" : "**MAX TIER** ⭐",
        inline: true,
      });
    }

    if (upcomingRewards.length > 0) {
      embed.addFields({
        name: "Upcoming Rewards",
        value: upcomingRewards.map(r => `LV ${r.level}: ${r.reward}`).join("\n"),
        inline: true,
      });
    }

    if (avatarUrl) {
      embed.setThumbnail(avatarUrl);
    }

    embed.setFooter({ text: "Rivals Proficiency Tracker" });
    embed.setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  } catch (error) {
    console.error("[Discord] Hero command error:", error);
    try {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Error")
            .setDescription("Something went wrong. Please try again later."),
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

  const uid = interaction.options.getString("uid");

  try {
    await interaction.deferReply();
  } catch (error) {
    console.error("[Discord] Failed to defer reply:", error);
    return;
  }

  try {
    let user;
    if (uid) {
      user = await db.getUserByOpenId(uid);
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
              uid
                ? `No account found for UID: **${uid}**`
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

    // Sort by level descending
    tracked.sort((a, b) => b.level - a.level || b.currentXp - a.currentXp);
    const top5 = tracked.slice(0, 5);

    const avgLevel = Math.round(tracked.reduce((sum, h) => sum + h.level, 0) / tracked.length);

    const embed = new EmbedBuilder()
      .setColor(0xef4444)
      .setTitle(`${user.name || user.openId}'s Proficiency Profile`)
      .addFields(
        { name: "Heroes Tracked", value: `**${tracked.length}**`, inline: true },
        { name: "Average Level", value: `**${avgLevel}**`, inline: true },
        { name: "Highest Rank", value: `**${getRankTitle(top5[0].level)}**`, inline: true },
      );

    const topHeroesText = top5.map(p => {
      const hero = HEROES.find(h => h.id === p.heroId);
      const rank = getRankTitle(p.level);
      return `**${hero?.name || "Unknown"}** — LV ${p.level} (${rank})`;
    }).join("\n");

    embed.addFields({
      name: "Top Heroes",
      value: topHeroesText,
      inline: false,
    });

    embed.setFooter({ text: "Rivals Proficiency Tracker" });
    embed.setTimestamp();

    await interaction.editReply({ embeds: [embed] });
  } catch (error) {
    console.error("[Discord] Profile command error:", error);
    try {
      await interaction.editReply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xff0000)
            .setTitle("Error")
            .setDescription("Something went wrong. Please try again later."),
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

    client.on("interactionCreate", async (interaction) => {
      if (!interaction.isChatInputCommand()) return;

      const { commandName } = interaction;

      try {
        if (commandName === "hero" || commandName === "hero2") {
          await handleHeroCommand(interaction);
        } else if (commandName === "link") {
          await handleLinkCommand(interaction);
        } else if (commandName === "profile") {
          await handleProfileCommand(interaction);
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

    await client.login(token);
  } catch (error) {
    console.error("[Discord] Failed to start bot:", error);
  }
}
