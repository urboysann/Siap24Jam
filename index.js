require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");
const { joinVoiceChannel, VoiceConnectionStatus } = require("@discordjs/voice");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
  ],
});

client.once("ready", async () => {
  console.log(`🤖 Bot login sebagai ${client.user.tag}`);

  const guild = client.guilds.cache.get(process.env.GUILD_ID);
  if (!guild) {
    console.log("❌ Guild tidak ditemukan");
    return;
  }

  const channel = guild.channels.cache.get(process.env.VOICE_CHANNEL_ID);
  if (!channel) {
    console.log("❌ Voice channel tidak ditemukan");
    return;
  }

  const connection = joinVoiceChannel({
    channelId: channel.id,
    guildId: guild.id,
    adapterCreator: guild.voiceAdapterCreator,
    selfDeaf: false,
    selfMute: false,
  });

  connection.on(VoiceConnectionStatus.Ready, () => {
    console.log("🔊 Bot berhasil join voice channel (24/7)");
  });

  connection.on(VoiceConnectionStatus.Disconnected, async () => {
    console.log("⚠️ Terputus, mencoba reconnect...");
    joinVoiceChannel({
      channelId: channel.id,
      guildId: guild.id,
      adapterCreator: guild.voiceAdapterCreator,
      selfDeaf: false,
      selfMute: false,
    });
  });
});

client.login(process.env.TOKEN);