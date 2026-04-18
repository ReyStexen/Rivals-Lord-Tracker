import { REST, Routes, SlashCommandBuilder } from 'discord.js';
import * as dotenv from 'dotenv';

// Load env
dotenv.config();

const token = process.env.DISCORD_BOT_TOKEN;
if (!token) {
  console.error('No DISCORD_BOT_TOKEN found in environment');
  process.exit(1);
}

const rest = new REST({ version: '10' }).setToken(token);

// Get application ID
const botUser = await rest.get(Routes.user());
const applicationId = botUser.id;
console.log(`Bot: ${botUser.username}#${botUser.discriminator} (ID: ${applicationId})`);

// Build commands
const commands = [
  new SlashCommandBuilder()
    .setName('hero')
    .setDescription("Check a hero's proficiency level (yours or a friend's)")
    .addStringOption(o => o.setName('name').setDescription('Hero name').setRequired(true))
    .addUserOption(o => o.setName('user').setDescription('Discord user to check').setRequired(false)),

  new SlashCommandBuilder()
    .setName('link')
    .setDescription('Link your Discord account to your Rivals Tracker UID')
    .addStringOption(o => o.setName('uid').setDescription('Your Marvel Rivals UID').setRequired(true)),

  new SlashCommandBuilder()
    .setName('profile')
    .setDescription('View your overall proficiency summary')
    .addUserOption(o => o.setName('user').setDescription('Discord user to check').setRequired(false)),

  new SlashCommandBuilder()
    .setName('update')
    .setDescription('Update your hero level and experience')
    .addStringOption(o => o.setName('hero').setDescription('Hero name').setRequired(true))
    .addIntegerOption(o => o.setName('level').setDescription('Hero proficiency level (1-70)').setRequired(true).setMinValue(1).setMaxValue(70))
    .addIntegerOption(o => o.setName('exp').setDescription('Experience points (0-3100)').setRequired(false).setMinValue(0).setMaxValue(3100)),

  new SlashCommandBuilder()
    .setName('name')
    .setDescription('Update your display name')
    .addStringOption(o => o.setName('newname').setDescription('Your new display name (1-28 characters)').setRequired(true).setMinLength(1).setMaxLength(28)),

  new SlashCommandBuilder()
    .setName('help')
    .setDescription('Get help with all available commands'),
].map(c => c.toJSON());

console.log(`Registering ${commands.length} commands...`);

try {
  const result = await rest.put(Routes.applicationCommands(applicationId), { body: commands });
  console.log(`✅ Successfully registered ${result.length} commands!`);
  result.forEach(cmd => console.log(`  - /${cmd.name}: ${cmd.description}`));
} catch (err) {
  console.error('❌ Failed to register commands:', err.message);
  process.exit(1);
}
