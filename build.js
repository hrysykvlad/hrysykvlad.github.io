/*
  Створює англійську сторінку en/index.html та sitemap.xml з index.html.
  Запускайте після кожної зміни в index.html:  node build.js
  Після змін у projects.js, style.css чи картинках запускати не потрібно.

  Англійський текст береться з атрибута data-en, а для alt, aria-label і content -
  з data-en-label, який має стояти одразу після них.
*/
const fs = require("fs");
const path = require("path");
const file = name => path.join(__dirname, name);

const uk = fs.readFileSync(file("index.html"), "utf8").replace(/\r\n/g, "\n");
const site = uk.match(/<link rel="canonical" href="([^"]+)">/)[1];
const decode = s => s.replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const swap = (text, from, to) => {
  if (!text.includes(from)) throw new Error("Не знайдено в index.html: " + from);
  return text.replace(from, () => to);
};

let en = uk
  .replace(/<(\w+)([^>]*?) data-en="([^"]*)"([^>]*)>[\s\S]*?<\/\1>/g, (_, tag, a, text, b) => `<${tag}${a}${b}>${decode(text)}</${tag}>`)
  .replace(/(alt|aria-label|content)="[^"]*" data-en-label="([^"]*)"/g, '$1="$2"')
  .replace(/(href|src)="(style\.css|favicon\.svg|projects\.js|app\.js|certificate\.pdf|img\/[^"]*)"/g, '$1="../$2"');
en = swap(en, '<html lang="uk">', '<html lang="en">');
en = swap(en, `<link rel="canonical" href="${site}">`, `<link rel="canonical" href="${site}en/">`);
en = swap(en, `<meta property="og:url" content="${site}">`, `<meta property="og:url" content="${site}en/">`);
en = swap(en, '<a id="lang" href="en/" lang="en" aria-label="English version">EN</a>', '<a id="lang" href="../" lang="uk" aria-label="Українська версія">UA</a>');
en = swap(en, "<!DOCTYPE html>\n", "<!DOCTYPE html>\n<!-- Цей файл створює build.js. Змінюйте ../index.html -->\n");
if (en.includes("data-en")) throw new Error("Частину текстів не вдалося перекласти, перевірте data-en в index.html");

fs.mkdirSync(file("en"), { recursive: true });
fs.writeFileSync(file("en/index.html"), en);
fs.writeFileSync(file("sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site}</loc></url>
  <url><loc>${site}en/</loc></url>
</urlset>
`);
fs.writeFileSync(file("robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`);
console.log("Готово: en/index.html, sitemap.xml, robots.txt");
