const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

client.once("ready", () => {
  console.log(`✅ ${client.user.tag} جاهز`);
});

client.on("guildMemberRemove", (member) => {
  const channel = member.guild.channels.cache.get("1486947636308348990");

  if (!channel) return;

  const embed = new EmbedBuilder()
    .setAuthor({ name: "عضو غادر السيرفر 👋" })
    .setDescription(`**${member.user.username}** غادرنا، نتمنى لك التوفيق`)
    .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
    .setColor(0xff0000)
    .setFooter({ text: `عدد الأعضاء: ${member.guild.memberCount}` })
    .setTimestamp();

  channel.send({ embeds: [embed] });
});

client.login("MTQ3MjU4MDEzMjA4NTQzMjMzMA.GSMzIB.6_Kb6X5pVvqC5z94efWGmQgZo_Ld8HXOdWGWsE");

