const https = require('https');

const urls = [
  'https://api.sansekai.my.id/api/dramabox/allepisode?bookId=42000003025',
  'https://api.sansekai.my.id/api/dramabox/detail?bookId=42000003025'
];

urls.forEach(url => {
  https.get(url, (res) => {
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    res.on('end', () => {
      console.log(`\n--- Response from ${url} ---`);
      console.log('Status Code:', res.statusCode);
      try {
        const json = JSON.parse(data);
        console.log(JSON.stringify(json, null, 2).substring(0, 2000));
      } catch (e) {
        console.log(data.substring(0, 500));
      }
    });
  }).on('error', (err) => {
    console.log(`Error fetching ${url}:`, err.message);
  });
});
