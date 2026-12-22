// 仅在网站已部署上线后，按需手动执行以通知 Bing/IndexNow 变更的 URL
// 用法：node scripts/indexnow-submit.mjs https://airportrank.blog/ https://airportrank.blog/year/2026/ https://airportrank.blog/year/2027/

const HOST = 'airportrank.blog';
const KEY = '8e6a7e59c4544190b1a6cb98f8bc093a';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const urls = process.argv.slice(2);
if (urls.length === 0) {
  console.log('请传入需要通知的正式 URL，例如：');
  console.log(`node scripts/indexnow-submit.mjs https://${HOST}/ https://${HOST}/year/2026/ https://${HOST}/year/2027/`);
  process.exit(0);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: urls,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log('IndexNow HTTP Status:', res.status, res.statusText);
const body = await res.text();
if (body) console.log('Response:', body);
