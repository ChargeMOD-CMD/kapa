const fs = require('fs');
const cheerio = require('cheerio');
const html = fs.readFileSync('kapa_source.html', 'utf8');
const $ = cheerio.load(html);
const texts = [];
$('div, p, span, h1, h2, h3, h4').each((i, el) => {
  const t = $(el).text().trim().replace(/\s+/g, ' ');
  if (t.length > 20 && t.length < 200 && !texts.includes(t)) {
    texts.push(t);
  }
});
console.log(texts.slice(0, 30));
