import { REST } from "@discordjs/rest";
import { Routes } from "discord-api-types/v10";

const token = process.env.DISCORD_BOT_TOKEN;
if (!token) {
  console.error("DISCORD_BOT_TOKEN not set");
  process.exit(1);
}

const rest = new REST({ version: "10" }).setToken(token);

try {
  const botUser = await rest.get(Routes.user());
  const applicationId = botUser.id;
  console.log(`Bot ID: ${applicationId}`);
  
  const commands = await rest.get(Routes.applicationCommands(applicationId));
  console.log(`Found ${commands.length} registered commands:`);
  commands.forEach(cmd => console.log(`  - /${cmd.name}`));
} catch (error) {
  console.error("Error:", error.message);
}
