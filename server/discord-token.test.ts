import { describe, expect, it } from "vitest";

describe("Discord Bot Token", () => {
  it("validates the Discord bot token by calling the Discord API", async () => {
    const token = process.env.DISCORD_BOT_TOKEN;
    expect(token).toBeTruthy();

    // Call Discord's /users/@me endpoint to validate the token
    const response = await fetch("https://discord.com/api/v10/users/@me", {
      headers: {
        Authorization: `Bot ${token}`,
      },
    });

    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.id).toBeTruthy();
    expect(data.username).toBeTruthy();
    console.log(`Bot validated: ${data.username}#${data.discriminator} (ID: ${data.id})`);
  });
});
