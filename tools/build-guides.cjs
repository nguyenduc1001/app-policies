// Tạo trang hướng dẫn sử dụng tĩnh cho từng app: <app>/guide/ (English), <app>/guide/vi/, <app>/guide/ja/.
//   node tools/build-guides.cjs [app ...]      (mặc định: mọi app trong tools/guides/)
// Nội dung: tools/guides/<app>.cjs. Ảnh gốc: D:/Codes/store-shots/guide-raw/<app>/<lang>/<tên>.png
// → nén thành <app>/guide/img/<lang>/<tên>.webp (rộng 540 px). Cần sharp (mượn của asean-food/web).
const fs = require('fs');
const path = require('path');
const sharp = require('D:/Codes/asean-food/web/node_modules/sharp');

const ROOT = path.join(__dirname, '..');
const RAW = 'D:/Codes/store-shots/guide-raw';
const LANGS = ['en', 'vi', 'ja'];
const LANG_NAME = { en: 'English', vi: 'Tiếng Việt', ja: '日本語' };
const DIR = { en: '', vi: 'vi/', ja: 'ja/' };

const UI = {
  en: { guide: 'User guide', contents: 'Contents', privacy: 'Privacy policy', terms: 'Terms of use', contact: 'Questions or problems? Write to', top: 'Back to top', apps: 'Our apps' },
  vi: { guide: 'Hướng dẫn sử dụng', contents: 'Mục lục', privacy: 'Chính sách quyền riêng tư', terms: 'Điều khoản sử dụng', contact: 'Có câu hỏi hoặc gặp lỗi? Gửi thư tới', top: 'Lên đầu trang', apps: 'Các ứng dụng của chúng tôi' },
  ja: { guide: '使い方ガイド', contents: '目次', privacy: 'プライバシーポリシー', terms: '利用規約', contact: 'ご質問・不具合のご連絡は', top: 'ページの先頭へ', apps: 'ほかのアプリ' },
};
// Địa chỉ liên hệ ở chân trang: đặt bằng biến môi trường GUIDE_EMAIL khi chạy (không ghi trong mã)
const EMAIL = process.env.GUIDE_EMAIL;
if (!EMAIL) {
  console.error('Set GUIDE_EMAIL to the contact address shown in the footer.');
  process.exit(1);
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** **bold** and line breaks in content strings; everything else is escaped. */
const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

function page(app, lang) {
  const t = app.text[lang];
  const ui = UI[lang];
  const up = DIR[lang] ? '../' : '';
  const langLinks = LANGS.map((l) =>
    l === lang ? `<span aria-current="page">${LANG_NAME[l]}</span>` : `<a href="${up}${DIR[l] || './'}" hreflang="${l}" lang="${l}">${LANG_NAME[l]}</a>`,
  ).join('');
  const sections = t.sections
    .map((s, i) => {
      const steps = s.steps ? `<ol>${s.steps.map((x) => `<li>${rich(x)}</li>`).join('')}</ol>` : '';
      const tips = s.tips ? `<ul class="tips">${s.tips.map((x) => `<li>${rich(x)}</li>`).join('')}</ul>` : '';
      const size = app.sizes[s.img] ?? { width: 540, height: app.imgHeight };
      const img = s.img
        ? `<figure><img src="${up}img/${lang}/${s.img}.webp" alt="${esc(s.title)}" width="${size.width}" height="${size.height}" loading="${i < 2 ? 'eager' : 'lazy'}"></figure>`
        : '';
      const classes = [img && (s.wide ? 'has-img wide' : 'has-img'), s.highlight && 'feature'].filter(Boolean).join(' ');
      const badge = s.badge ? ` <span class="badge">${esc(s.badge)}</span>` : '';
      return `<section id="${s.id}"${classes ? ` class="${classes}"` : ''}${s.os ? ` data-os="${s.os}"` : ''}>
<div class="text"><h2><span class="num">${i + 1}</span><span>${esc(s.title)}${badge}</span></h2>
${(s.body || []).map((p) => `<p>${rich(p)}</p>`).join('\n')}
${steps}${tips}</div>
${img}
</section>`;
    })
    .join('\n');
  const toc = t.sections.map((s, i) => `<li${s.os ? ` data-os="${s.os}"` : ''}><a href="#${s.id}">${i + 1}. ${esc(s.title)}</a>${s.badge ? ` <span class="badge">${esc(s.badge)}</span>` : ''}</li>`).join('');
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(app.name)} — ${ui.guide}</title>
<meta name="description" content="${esc(t.intro)}">
${LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="https://nguyenduc1001.github.io/app-policies/${app.id}/guide/${DIR[l]}">`).join('\n')}
<style>
  :root { --text: #0f172a; --muted: #64748b; --accent: ${app.accent}; --soft: ${app.soft}; --bg: #ffffff; --card: #f8fafc; --line: #e2e8f0; }
  @media (prefers-color-scheme: dark) { :root { --text: #e2e8f0; --muted: #94a3b8; --accent: ${app.accentDark}; --soft: #1e293b; --bg: #0f172a; --card: #111827; --line: #1e293b; } }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--bg); color: var(--text); font: 16px/1.7 -apple-system, "Segoe UI", "Hiragino Sans", "Noto Sans JP", Roboto, sans-serif; }
  main { max-width: 920px; margin: 0 auto; padding: 24px 16px 64px; }
  a { color: var(--accent); }
  .langs { display: flex; gap: 14px; justify-content: flex-end; font-size: 14px; }
  .langs span { font-weight: 700; }
  header { display: flex; gap: 16px; align-items: center; margin: 16px 0 8px; }
  header img { width: 64px; height: 64px; border-radius: 16px; flex: none; }
  h1 { font-size: 28px; line-height: 1.25; margin: 0; }
  .sub { color: var(--muted); margin: 2px 0 0; }
  .intro { font-size: 17px; }
  nav.toc { background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 14px 20px; margin: 20px 0 8px; }
  nav.toc h2 { font-size: 15px; margin: 0 0 6px; color: var(--muted); }
  nav.toc ol { list-style: none; margin: 0; padding: 0; columns: 2 220px; column-gap: 24px; }
  nav.toc li { break-inside: avoid; padding: 2px 0; }
  nav.toc a { text-decoration: none; }
  section { border-top: 1px solid var(--line); padding: 28px 0 8px; scroll-margin-top: 12px; }
  section.has-img { display: grid; grid-template-columns: 1fr 270px; gap: 32px; align-items: start; }
  h2 { font-size: 21px; line-height: 1.35; margin: 0 0 10px; display: flex; gap: 10px; align-items: baseline; }
  .num { flex: none; display: inline-grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: var(--soft); color: var(--accent); font-size: 15px; font-weight: 800; }
  ol, ul { padding-left: 22px; }
  li { margin: 4px 0; }
  ul.tips { list-style: none; padding: 10px 14px; background: var(--card); border-left: 4px solid var(--accent); border-radius: 8px; }
  ul.tips li::before { content: "💡 "; }
  .badge { display: inline-block; vertical-align: 2px; margin-left: 6px; padding: 1px 8px; border-radius: 999px; background: var(--accent); color: #fff; font-size: 11px; font-weight: 800; letter-spacing: 0.04em; }
  section.feature { margin: 12px -16px 0; padding: 24px 16px 16px; border: 2px solid var(--accent); border-radius: 20px; background: var(--soft); }
  section.feature + section { border-top: 0; }
  section.has-img.wide { grid-template-columns: 1fr; gap: 16px; }
  section.has-img.wide figure img { border-radius: 12px; }
  html.apple [data-os="android"] { display: none; }
  figure { margin: 0; }
  figure img { display: block; width: 100%; height: auto; border-radius: 22px; border: 1px solid var(--line); box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12); }
  footer { border-top: 1px solid var(--line); margin-top: 32px; padding-top: 16px; color: var(--muted); font-size: 14px; }
  footer p { margin: 6px 0; }
  @media (max-width: 680px) {
    section.has-img { grid-template-columns: 1fr; gap: 12px; }
    figure { max-width: 300px; margin: 4px auto 0; }
  }
</style>
<script>
  // iPhone / iPad (iPad も Mac と名乗る) のアプリの中では、ほかのプラットフォーム (Android) の説明を出さない (App Review 2.3.10)。?os=ios|android で切り替えて確認できる
  (function () { var o = new URLSearchParams(location.search).get("os"); var apple = o ? o === "ios" : /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); if (apple) document.documentElement.classList.add("apple"); })();
</script>
</head>
<body>
<main>
<div class="langs">${langLinks}</div>
<header><img src="${up}img/icon.png" alt="" width="64" height="64"><div><h1>${esc(app.name)}</h1><p class="sub">${ui.guide}</p></div></header>
<p class="intro">${rich(t.intro)}</p>
<nav class="toc" aria-label="${ui.contents}"><h2>${ui.contents}</h2><ol>${toc}</ol></nav>
${sections}
<footer>
<p>${ui.contact} <a href="mailto:${EMAIL}">${EMAIL}</a></p>
<p><a href="${up}../privacy/">${ui.privacy}</a> · ${app.terms ? `<a href="${up}../terms/">${ui.terms}</a> · ` : ''}<a href="${up}../../apps/">${ui.apps}</a> · <a href="#">${ui.top}</a></p>
</footer>
</main>
</body>
</html>
`;
}

async function build(id) {
  const app = require(`./guides/${id}.cjs`);
  app.id = id;
  const out = path.join(ROOT, id, 'guide');
  // Image height from the first raw shot (all shots of an app have the same size)
  const first = app.text.en.sections.find((s) => s.img).img;
  const meta = await sharp(path.join(RAW, id, 'en', `${first}.png`)).metadata();
  const cropOf = (m) => Math.round(m.height * (app.cropTopRatio || 0));
  app.imgHeight = Math.round(((meta.height - cropOf(meta)) * 540) / meta.width);
  // 大きさの違う画像 (パソコンの画面など、wide の節) は 1 枚ずつ
  app.sizes = {};
  for (const s of app.text.en.sections.filter((x) => x.img && x.wide)) {
    const m = await sharp(path.join(RAW, id, 'en', `${s.img}.png`)).metadata();
    app.sizes[s.img] = { width: 920, height: Math.round((m.height * 920) / m.width) };
  }
  fs.mkdirSync(path.join(out, 'img'), { recursive: true });
  await sharp(app.icon).resize(128, 128).png().toFile(path.join(out, 'img', 'icon.png'));
  for (const lang of LANGS) {
    const dir = path.join(out, DIR[lang]);
    fs.mkdirSync(path.join(out, 'img', lang), { recursive: true });
    for (const s of app.text[lang].sections) {
      if (!s.img) continue;
      const src = path.join(RAW, id, lang, `${s.img}.png`);
      if (!fs.existsSync(src)) throw new Error(`Missing screenshot ${src}`);
      const m = await sharp(src).metadata();
      const pipeline = s.wide ? sharp(src).resize(920) : sharp(src).extract({ left: 0, top: cropOf(m), width: m.width, height: m.height - cropOf(m) }).resize(540);
      await pipeline.webp({ quality: 80 }).toFile(path.join(out, 'img', lang, `${s.img}.webp`));
    }
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), page(app, lang));
    console.log(`${id}/guide/${DIR[lang]}index.html`);
  }
}

(async () => {
  const ids = process.argv.slice(2);
  const all = fs.readdirSync(path.join(__dirname, 'guides')).filter((f) => f.endsWith('.cjs')).map((f) => f.replace('.cjs', ''));
  for (const id of ids.length ? ids : all) await build(id);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
