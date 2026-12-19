// Build a local, offline gallery of the motion-showreel style library.
// Usage: node build-gallery.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const skill = path.join(here, '..', 'motion-showreel');
const indexMd = fs.readFileSync(path.join(skill, 'references', 'styles', 'INDEX.md'), 'utf8');

// --- parse the style table from INDEX.md ---
const styles = [];
let group = '';
for (const raw of indexMd.split(/\r?\n/)) {
  if (!raw.startsWith('|')) continue;
  const cells = raw.split('|').slice(1, -1).map(c => c.trim());
  if (cells.length < 6) continue;
  if (cells[0] === '分组' || /^-+$/.test(cells[0])) continue;
  if (cells[0]) group = cells[0];
  const m = /`([^`]+)\.md`/.exec(cells[1]);
  if (!m) continue;
  styles.push({ slug: m[1], group, desc: cells[2], tech: cells[3], uses: cells[4], mood: cells[5] });
}

const works = [
  { file: 'promo.webp', title: 'Motion Showreel 宣传片', meta: '80 秒 · 多种风格', desc: 'Skill 自己的宣传片。一个橙色的点每拍换一种媒介重画一遍（水墨、剪纸、孔版印刷、CRT、拼贴、玻璃、黏土……），最后炸成 22 种风格同时运行的一面墙；合成配乐的配器跟着媒介一起换。' },
  { file: 'afterglow.webp', title: 'AFTERGLOW', meta: '19 秒 · synthwave-neon', desc: '一张虚构专辑的片头。镜头贴地穿过一道道霓虹门，穿过最后一道之后黑半拍，镀铬大字在 drop 上从地平线里弹起来。' },
  { file: 'boink.webp', title: 'boink', meta: '18 秒 · soft-3d-toy', desc: '一镜到底的连锁反应（对标本田「Cog」广告）。每块多米诺骨牌是一个马林巴音；果冻砸地后，一圈挤压冲击波扫过整个世界，开场那颗小球最后落成字母 i 上的点。' },
  { file: 'last-stroke.webp', title: '最后一笔 LAST STROKE', meta: '30 秒 · 自定义「墨线火柴人」', desc: '一款虚构小游戏的预告：你画下的每一笔都会成真。主角一笔横穿 40 个敌人，之后是全片唯一一拍完全静音，然后所有敌人炸成墨点，那一笔变成片名。' },
  { file: 'umbra.webp', title: 'UMBRA 本影', meta: '27 秒 · cinematic-title', desc: '一部虚构的日全食电影的片头，2.39:1 黑边。一拍绝对静音之后，最后一颗贝利珠炸成钻石环，片名在月亮的黑盘里显影。钢琴用 Salamander 采样（第 2 档），上面叠第 1 档合成的预告片音效。' },
];

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hasPreview = slug => fs.existsSync(path.join(here, 'preview', 'style-' + slug + '.webp'));
const isAnimated = slug => fs.readFileSync(path.join(here, 'preview', 'style-' + slug + '.webp')).toString('latin1').includes('ANMF');
const groups = [...new Set(styles.map(s => s.group))];
const withPreview = styles.filter(s => hasPreview(s.slug)).length;
const animatedCount = styles.filter(s => hasPreview(s.slug) && isAnimated(s.slug)).length;

function card(s) {
  const img = hasPreview(s.slug)
    ? '<img src="preview/style-' + esc(s.slug) + '.webp" alt="' + esc(s.slug) + ' 风格样片" loading="lazy">'
    : '<div class="noimg"><span>' + esc(s.slug) + '</span><small>暂无官方样片<br>可让 Agent 现场渲一张</small></div>';
  const badge = hasPreview(s.slug) ? '<span class="badge">' + (isAnimated(s.slug) ? '动图' : '静帧') + '</span>' : '';
  return '<article class="card" data-group="' + esc(s.group) + '" data-has="' + (hasPreview(s.slug) ? '1' : '0') + '" data-text="' + esc((s.slug + ' ' + s.desc + ' ' + s.tech + ' ' + s.uses).toLowerCase()) + '">' +
    '<div class="media">' + img + '</div>' +
    '<div class="body">' +
    '<h3><code>' + esc(s.slug) + '</code>' + badge + '</h3>' +
    '<p class="desc">' + esc(s.desc) + '</p>' +
    '<dl>' +
    '<div><dt>技术</dt><dd>' + esc(s.tech) + '</dd></div>' +
    '<div><dt>用途</dt><dd>' + esc(s.uses) + '</dd></div>' +
    '<div><dt>情绪</dt><dd>' + esc(s.mood) + '</dd></div>' +
    '</dl>' +
    '<a class="rule" href="styles/' + esc(s.slug) + '.md">查看风格规则 ↗</a>' +
    '</div></article>';
}

const sectionsHtml = groups.map(g => {
  const list = styles.filter(s => s.group === g);
  return '<section class="group" data-group="' + esc(g) + '">' +
    '<div class="grouphead"><h2>' + esc(g) + '</h2><span>' + list.length + ' 种</span></div>' +
    '<div class="grid">' + list.map(card).join('') + '</div></section>';
}).join('\n');

const chipsHtml = '<button class="on" data-g="all">全部</button>' + groups.map(g => '<button data-g="' + esc(g) + '">' + esc(g) + '</button>').join('');

const worksHtml = works.map(w => '<article class="work">' +
  '<img src="preview/' + esc(w.file) + '" alt="' + esc(w.title) + '" loading="lazy">' +
  '<div class="body"><h3>' + esc(w.title) + '</h3><div class="meta">' + esc(w.meta) + '</div><p>' + esc(w.desc) + '</p></div>' +
  '</article>').join('\n');

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>motion-showreel · 风格图鉴（${styles.length} 种）</title>
<style>
  :root{--bg:#101110;--panel:#181a18;--line:#2b2e2b;--text:#f2f1ea;--muted:#9b9e95;--accent:#87ea5c;--accent-ink:#12240a}
  *{box-sizing:border-box}
  html,body{margin:0;background:var(--bg);color:var(--text);font-family:"Segoe UI","PingFang SC","Microsoft YaHei",system-ui,sans-serif;line-height:1.55}
  a{color:var(--accent)}
  header{padding:48px 40px 24px;max-width:1500px;margin:0 auto}
  .kicker{font:600 12px/1 ui-monospace,Consolas,monospace;letter-spacing:.18em;color:var(--accent);text-transform:uppercase}
  h1{font-size:clamp(30px,4vw,54px);line-height:1.05;margin:14px 0 12px;letter-spacing:-.02em}
  header p{color:var(--muted);max-width:920px;margin:0 0 8px}
  .stats{display:flex;gap:26px;flex-wrap:wrap;margin-top:22px}
  .stats b{display:block;font-size:30px;color:var(--accent);font-weight:700}
  .stats span{color:var(--muted);font-size:13px}
  .worksbar{padding:8px 40px 0;max-width:1500px;margin:0 auto}
  .worksbar h2{font-size:20px;margin:30px 0 4px}
  .worksbar p{color:var(--muted);font-size:14px;margin:0 0 16px}
  .works{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:18px;max-width:1500px;margin:0 auto;padding:0 40px 30px}
  .work{background:var(--panel);border:1px solid var(--line);border-radius:12px;overflow:hidden}
  .work img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#000}
  .work .body{padding:14px 16px 18px}
  .work h3{margin:0 0 2px;font-size:17px}
  .work .meta{color:var(--accent);font-size:12px;margin-bottom:8px}
  .work p{color:var(--muted);font-size:13px;margin:0}
  .tools{position:sticky;top:0;z-index:5;display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:14px 40px;background:rgba(16,17,16,.94);backdrop-filter:blur(8px);border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-top:10px}
  .tools input{flex:1 1 240px;max-width:420px;background:#0b0c0b;border:1px solid var(--line);color:var(--text);border-radius:8px;padding:9px 12px;font-size:14px}
  .chips{display:flex;gap:8px;flex-wrap:wrap}
  .chips button{background:#1d201d;border:1px solid var(--line);color:var(--text);padding:7px 12px;border-radius:999px;font-size:13px;cursor:pointer}
  .chips button.on{background:var(--accent);border-color:var(--accent);color:var(--accent-ink);font-weight:700}
  .toggle{font-size:13px;color:var(--muted);display:flex;gap:6px;align-items:center;cursor:pointer}
  main{max-width:1500px;margin:0 auto;padding:8px 40px 30px}
  .group{margin-top:34px}
  .grouphead{display:flex;align-items:baseline;gap:12px;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:8px;margin-bottom:16px}
  .grouphead h2{font-size:22px;margin:0;letter-spacing:.01em}
  .grouphead span{color:var(--muted);font-size:13px}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(285px,1fr));gap:16px}
  .card{background:var(--panel);border:1px solid var(--line);border-radius:12px;overflow:hidden;display:flex;flex-direction:column}
  .card .media{background:#070807}
  .card .media img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}
  .noimg{aspect-ratio:16/9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:radial-gradient(circle at 30% 20%,#242a24,#0c0d0c 70%);padding:14px;text-align:center}
  .noimg span{font:700 19px ui-monospace,Consolas,monospace;color:#c9d1c4}
  .noimg small{color:var(--muted);font-size:12px;line-height:1.35}
  .card .body{padding:13px 15px 16px;display:flex;flex-direction:column;gap:8px;flex:1}
  .card h3{display:flex;align-items:center;gap:8px;margin:0;font-size:16px;flex-wrap:wrap}
  code{font:600 .92em ui-monospace,Consolas,monospace;color:var(--accent)}
  .badge{font-size:10px;font-weight:700;letter-spacing:.06em;color:var(--accent-ink);background:var(--accent);border-radius:4px;padding:2px 5px}
  .card .desc{margin:0;font-size:14px}
  .card dl{margin:0;display:grid;gap:3px;font-size:12px}
  .card dl div{display:flex;gap:8px}
  .card dt{color:var(--muted);flex:0 0 34px}
  .card dd{margin:0;color:#cdd1c7}
  .rule{margin-top:auto;padding-top:6px;font-size:12px;text-decoration:none}
  footer{max-width:1500px;margin:0 auto;padding:20px 40px 60px;color:var(--muted);font-size:13px;border-top:1px solid var(--line)}
  footer p{margin:6px 0}
  .hidden{display:none!important}
  @media (max-width:640px){header,.worksbar,.work,.tools,main,footer{padding-left:16px;padding-right:16px}.works{grid-template-columns:1fr;padding:0 16px 20px}}
</style>
</head>
<body>
<header>
  <div class="kicker">motion-showreel · style library</div>
  <h1>${styles.length} 种动效风格，一眼选完</h1>
  <p>本地风格图鉴，来自已安装的 <code>motion-showreel v0.2.2</code>（ConardLi/garden-skills）。风格规则是起点，不是选择题：可以直接用、改造、混搭，也可以按模板自定义。带<b>「动图」</b>标记的卡片播放官方 4 秒循环样片（${animatedCount} 种），<b>「静帧」</b>是官方关键帧（${withPreview - animatedCount} 种）；其余 ${styles.length - withPreview} 种暂无官方样片，但规则文件齐全，可以让 Agent 按规则现场渲一张关键帧。</p>
  <div class="stats">
    <div><b>${styles.length}</b><span>种风格</span></div>
    <div><b>${groups.length}</b><span>个分组</span></div>
    <div><b>${withPreview}</b><span>种带官方预览</span></div>
    <div><b>${styles.length - withPreview}</b><span>种仅规则</span></div>
  </div>
</header>
<div class="worksbar">
  <h2>先看成品</h2>
  <p>下面是 Skill 用代码渲染的 5 支作品预览（4 秒动图，原片 1920×1080 / 30fps）。</p>
</div>
<section class="works">${worksHtml}</section>
<div class="tools">
  <input id="q" type="search" placeholder="搜索风格：比如 水墨 / ink / 3D / 数据…">
  <div class="chips" id="chips">${chipsHtml}</div>
  <label class="toggle"><input type="checkbox" id="only"> 只看有官方预览</label>
</div>
<main>${sectionsHtml}</main>
<footer>
  <p>选好风格后直接对 Agent 说：<b>「用 motion-showreel，风格用 &lt;风格名&gt;（可混搭 / 改造）」</b>，或说「给我三个方向」让 Skill 用真代码渲染三张对比关键帧。</p>
  <p>来源：<a href="https://github.com/ConardLi/garden-skills/tree/main/skills/motion-showreel">ConardLi/garden-skills · motion-showreel</a> · 官方画廊见其 README「风格库」。样片版权归原作者所有；规则 Markdown 已复制到本目录 <code>styles/</code>。</p>
  <p>技能目录：<code>skills/motion-showreel</code> · 版本 0.2.2</p>
</footer>
<script>
  const cards = [...document.querySelectorAll('.card')];
  const groups = [...document.querySelectorAll('.group')];
  const q = document.getElementById('q'), only = document.getElementById('only');
  let activeGroup = 'all';
  function apply() {
    const term = q.value.trim().toLowerCase();
    for (const g of groups) {
      const showG = activeGroup === 'all' || g.dataset.group === activeGroup;
      let shown = 0;
      for (const c of g.querySelectorAll('.card')) {
        const ok = showG && (!term || c.dataset.text.includes(term)) && (!only.checked || c.dataset.has === '1');
        c.classList.toggle('hidden', !ok);
        if (ok) shown++;
      }
      g.classList.toggle('hidden', shown === 0);
    }
  }
  q.addEventListener('input', apply);
  only.addEventListener('change', apply);
  for (const b of document.querySelectorAll('#chips button')) b.addEventListener('click', () => {
    document.querySelectorAll('#chips button').forEach(x => x.classList.toggle('on', x === b));
    activeGroup = b.dataset.g; apply();
  });
</script>
</body>
</html>`;

fs.writeFileSync(path.join(here, 'index.html'), html, 'utf8');
console.log('styles=' + styles.length + ' groups=' + groups.length + ' withPreview=' + withPreview);
console.log('wrote ' + path.join(here, 'index.html'));
