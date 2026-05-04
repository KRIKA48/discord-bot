const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel, createAudioPlayer, createAudioResource, AudioPlayerStatus } = require('@discordjs/voice');
const play = require('play-dl');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates]
});

// 🔥 CAMBIA ESTO
const GUILD_ID = '1475601189742710865';
const CHANNEL_ID = '1500909279262019829';

// 🎵 RADIO 24/7
const STREAM_URL = 'https://stream-ssl.rockradio.com/rockradio';

client.once('ready', async () => {
  console.log(`Bot listo como ${client.user.tag}`);

  const guild = client.guilds.cache.get(GUILD_ID);
  const channel = guild.channels.cache.get(CHANNEL_ID);

  const connection = joinVoiceChannel({
    channelId: channel.id,
    guildId: guild.id,
    adapterCreator: guild.voiceAdapterCreator,
  });

  const player = createAudioPlayer();

  async function playMusic() {
    const stream = await play.stream(STREAM_URL);
    const resource = createAudioResource(stream.stream, {
      inputType: stream.type,
    });
    player.play(resource);
  }

  player.on(AudioPlayerStatus.Idle, () => {
    playMusic();
  });

  await playMusic();
  connection.subscribe(player);

  console.log('Música 24/7 activa 🎧');
});

client.login('MTUwMDkwMDQ0NTUyNTM4MTIxMA.G5duBL.BFTEK-D_2hjofsvw1n-rqbcRFHGUGHy5p-Kdys');