// 生成「动效设计 Skill 图鉴」：技能清单 + motion-showreel 预览图索引。
// 用法：node build-index.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const skill = path.join(here, '..', 'motion-showreel');
const gallery = path.join(here, '..', 'motion-showreel-gallery');
const previewDir = path.join(gallery, 'preview');
const indexMd = fs.readFileSync(path.join(skill, 'references', 'styles', 'INDEX.md'), 'utf8');

// --- 解析风格表 ---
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
const hasPreview = slug => fs.existsSync(path.join(previewDir, 'style-' + slug + '.webp'));
const isAnimated = slug => fs.readFileSync(path.join(previewDir, 'style-' + slug + '.webp')).toString('latin1').includes('ANMF');
const withPreview = styles.filter(s => hasPreview(s.slug));
const withoutPreview = styles.filter(s => !hasPreview(s.slug));

// --- 技能清单 ---
const coreSkills = [
  {
    name: 'motion-showreel',
    ver: 'v0.2.2 · 已装',
    tag: '代码渲染动效视频',
    what: '把想法做成以图形、文字、界面动画为主的视频：页面提供确定性 render(t)，逐帧截图后用 ffmpeg 合成 MP4，交付成片和可编辑源码。',
    use: ['动效作品集 / 产品片 / UI 动效', '动态排版 / Logo 片头 / 生成艺术', '讲解视频，最长 20 分钟', 'BGM、音效、口播独立选择'],
    preview: '有预览图库：43 种风格 · 24 张官方预览（6 动图 + 18 静帧）+ 5 支成品',
    thumb: '../motion-showreel-gallery/preview/promo.webp',
    thumbAlt: 'motion-showreel 宣传片预览',
  },
  {
    name: 'chatcut-create-motion-graphics',
    ver: 'ChatCut · 已装',
    tag: 'ChatCut 内的 MG 动画',
    what: '在 ChatCut 项目里创建或修改 Motion Graphics：动画、字卡、叠加层、整屏 MG，也能把 Remotion / HyperFrames / Manim 做好的动画导入，或把 MG 烘成视频。',
    use: ['标题、字卡、数据板、叠层', '探索风格与参考实例', 'TTS / 配音驱动 MG', 'MG → MP4'],
    preview: '本地无预览图（在 ChatCut 里现做现看）',
    thumb: null,
  },
  {
    name: 'chatcut-caption-template-impl',
    ver: 'ChatCut · 已装',
    tag: '动态字幕 / 动力学排版',
    what: '把自定义动态字幕和 kinetic typography 做成可复用的 caption source，绑在真实口播上，随语音逐词出字、高亮。',
    use: ['口播动态字幕 / 花字', '逐词高亮、关键词强调', '复刻某条片子的字幕样式', '独立动画仍用 create-motion-graphics'],
    preview: '本地无预览图',
    thumb: null,
  },
  {
    name: 'chatcut-create-pixel-processor',
    ver: 'ChatCut · 已装',
    tag: '特效 / 转场 / 蒙版',
    what: '给已有画面加像素级处理：内置特效和转场，或写自定义 pixel code；也能做蒙版、抠像、去背景、物体替换。',
    use: ['片头转场、故障、光效', '抠像 / 去背景 / 换背景', '遮罩、跟踪、物体移除', '调色请用 color-grading'],
    preview: '本地无预览图',
    thumb: null,
  },
];

const workflowSkills = [
  { name: 'chatcut-app-promo-guide', what: '软件 / App / 网站 / SaaS 宣传片：MG 或 AI 视频，带脚本、分镜和包装。' },
  { name: 'chatcut-talking-head-guide', what: '口播 / 访谈剪辑与包装：去口癖、剪停顿、高光切片，加 MG、B-roll、字幕。' },
  { name: 'chatcut-viral-video-cloner', what: '视频复刻 / 做同款：保留原片动作与镜头，换人、换商品、换背景。' },
  { name: 'chatcut-visual-analysis', what: '视频拆解：逐帧看画面、找视觉变化、验证剪辑效果。' },
];

const diskSkills = [
  ['motion-design', '动效规划：brief、节拍表、视觉连续性、字体、节奏与时间轴落地'],
  ['motion-lab', '160 个 HTML/CSS/JS 动效案例与中英文索引（基础、文字、交互、高级）'],
  ['animate', '界面动效实现：缓动、弹簧、打断、退场、减少动态'],
  ['emilkowalski-motion', '产品级微交互与状态转场，讲究克制'],
  ['ui-animation', '从参考录屏量出时长、缓动、弹簧与手势，复刻界面动效'],
  ['review-animations', '按高工艺标准审查动画代码'],
  ['shader-dev', 'GLSL：光线步进、流体模拟、粒子、程序生成'],
  ['remotion', '用 React 做可复现的程序化视频'],
  ['threejs', 'Three.js 3D 场景、材质、后处理'],
  ['gsap-core / timeline / scrolltrigger', 'GSAP 基础补间、时间轴编排、滚动驱动动效'],
  ['chat-motion-overlay', '从逐字稿或截图生成聊天气泡动效，透明视频就绪'],
  ['huashu-art-motion', '35 种艺术风格配方 + 9 种解说语法，确定性 Canvas 绘制'],
  ['oil-motion', '把视频 / 序列帧编译成滚动、指针、拖动、状态驱动的网页动效'],
];

const works = [
  { file: 'promo.webp', title: 'Motion Showreel 宣传片', meta: '80 秒 · 多种风格', desc: 'Skill 自己的宣传片。一个橙色的点每拍换一种媒介重画一遍（水墨、剪纸、孔版印刷、CRT、拼贴、玻璃、黏土……），最后炸成 22 种风格同时运行的一面墙；配乐的配器跟着媒介一起换。' },
  { file: 'afterglow.webp', title: 'AFTERGLOW', meta: '19 秒 · synthwave-neon', desc: '虚构专辑的片头。镜头贴地穿过一道道霓虹门，穿过最后一道之后黑半拍，镀铬大字在 drop 上从地平线里弹起来。' },
  { file: 'boink.webp', title: 'boink', meta: '18 秒 · soft-3d-toy', desc: '一镜到底的连锁反应（对标本田「Cog」广告）。每块多米诺骨牌是一个马林巴音；果冻砸地后，一圈挤压冲击波扫过整个世界，开场那颗小球最后落成字母 i 上的点。' },
  { file: 'last-stroke.webp', title: '最后一笔 LAST STROKE', meta: '30 秒 · 自定义「墨线火柴人」', desc: '虚构小游戏预告：你画下的每一笔都会成真。主角一笔横穿 40 个敌人，全片唯一一拍完全静音，然后所有敌人炸成墨点，那一笔变成片名。' },
  { file: 'umbra.webp', title: 'UMBRA 本影', meta: '27 秒 · cinematic-title', desc: '虚构日全食电影的片头，2.39:1 黑边。一拍绝对静音之后，最后一颗贝利珠炸成钻石环，片名在月亮的黑盘里显影。' },
];

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ruleHref = s => '../motion-showreel-gallery/styles/' + esc(s) + '.md';
const styleImg = s => '../motion-showreel-gallery/preview/style-' + esc(s) + '.webp';

function coreCard(s) {
  const bullet = s.use.map(u => '<li>' + esc(u) + '</li>').join('');
  const media = s.thumb
    ? '<div class="media"><img src="' + esc(s.thumb) + '" alt="' + esc(s.thumbAlt) + '" loading="lazy"></div>'
    : '<div class="media nopre"><span>' + esc(s.tag) + '</span><small>暂无本地预览图</small></div>';
  return '<article class="skill' + (s.thumb ? '' : ' plain') + '">' +
    media +
    '<div class="body">' +
    '<div class="top"><h3><code>' + esc(s.name) + '</code></h3><span class="ver">' + esc(s.ver) + '</span></div>' +
    '<p class="tagline">' + esc(s.tag) + '</p>' +
    '<p class="what">' + esc(s.what) + '</p>' +
    '<ul>' + bullet + '</ul>' +
    '<p class="prevstate' + (s.thumb ? ' has' : '') + '">' + esc(s.preview) + '</p>' +
    '</div></article>';
}

function styleCard(s) {
  return '<article class="card" data-group="' + esc(s.group) + '" data-text="' + esc((s.slug + ' ' + s.desc + ' ' + s.tech + ' ' + s.uses + ' ' + s.mood).toLowerCase()) + '">' +
    '<div class="media"><img src="' + styleImg(s.slug) + '" alt="' + esc(s.slug) + ' 风格样片" loading="lazy"></div>' +
    '<div class="body">' +
    '<h3><code>' + esc(s.slug) + '</code><span class="badge">' + (isAnimated(s.slug) ? '动图' : '静帧') + '</span></h3>' +
    '<p class="desc">' + esc(s.desc) + '</p>' +
    '<dl><div><dt>技术</dt><dd>' + esc(s.tech) + '</dd></div><div><dt>用途</dt><dd>' + esc(s.uses) + '</dd></div><div><dt>情绪</dt><dd>' + esc(s.mood) + '</dd></div></dl>' +
    '<a class="rule" href="' + ruleHref(s.slug) + '">查看风格规则 ↗</a>' +
    '</div></article>';
}

const groups = [...new Set(withPreview.map(s => s.group))];
const groupsHtml = groups.map(g => {
  const list = withPreview.filter(s => s.group === g);
  return '<section class="group" data-group="' + esc(g) + '">' +
    '<div class="grouphead"><h2>' + esc(g) + '</h2><span>' + list.length + ' 种有预览</span></div>' +
    '<div class="grid">' + list.map(styleCard).join('') + '</div></section>';
}).join('\n');

const noPreviewHtml = withoutPreview.map(s => '<span class="chip" title="' + esc(s.desc) + '"><code>' + esc(s.slug) + '</code></span>').join('');

const worksHtml = works.map(w => '<article class="work">' +
  '<img src="../motion-showreel-gallery/preview/' + esc(w.file) + '" alt="' + esc(w.title) + '" loading="lazy">' +
  '<div class="body"><h3>' + esc(w.title) + '</h3><div class="meta">' + esc(w.meta) + '</div><p>' + esc(w.desc) + '</p></div>' +
  '</article>').join('\n');

const workflowHtml = workflowSkills.map(s => '<article class="mini"><h3><code>' + esc(s.name) + '</code></h3><p>' + esc(s.what) + '</p></article>').join('\n');
const diskHtml = diskSkills.map(([n, d]) => '<tr><td><code>' + esc(n) + '</code></td><td>' + esc(d) + '</td></tr>').join('\n');

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>手上的动效设计 Skill · 图鉴</title>
<style>
  :root{--bg:#101110;--panel:#181a18;--line:#2b2e2b;--text:#f2f1ea;--muted:#9b9e95;--accent:#87ea5c;--accent-ink:#12240a;--warm:#ffb454}
  *{box-sizing:border-box}
  html,body{margin:0;background:var(--bg);color:var(--text);font-family:"Segoe UI","PingFang SC","Microsoft YaHei",system-ui,sans-serif;line-height:1.55}
  a{color:var(--accent)}
  header{padding:46px 40px 22px;max-width:1500px;margin:0 auto}
  .kicker{font:600 12px/1 ui-monospace,Consolas,monospace;letter-spacing:.18em;color:var(--accent);text-transform:uppercase}
  h1{font-size:clamp(30px,4vw,52px);line-height:1.05;margin:14px 0 12px;letter-spacing:-.02em}
  header p.lead{color:var(--muted);max-width:960px;margin:0 0 8px}
  .stats{display:flex;gap:28px;flex-wrap:wrap;margin-top:22px}
  .stats b{display:block;font-size:30px;color:var(--accent);font-weight:700}
  .stats span{color:var(--muted);font-size:13px}
  .wrap{max-width:1500px;margin:0 auto;padding:0 40px}
  .sechead{display:flex;align-items:baseline;justify-content:space-between;gap:14px;flex-wrap:wrap;border-bottom:1px solid var(--line);padding-bottom:8px;margin:38px 0 16px}
  .sechead h2{font-size:23px;margin:0}
  .sechead small{color:var(--muted);font-size:13px}
  .skills{display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:16px}
  .skill{background:var(--panel);border:1px solid var(--line);border-radius:12px;overflow:hidden;display:flex;flex-direction:column}
  .skill .media img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#000}
  .nopre{aspect-ratio:16/9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:14px;text-align:center;background:radial-gradient(circle at 30% 20%,#242a24,#0c0d0c 70%);border-bottom:1px solid var(--line)}
  .nopre span{font:600 18px/1.3 ui-monospace,Consolas,monospace;color:#c9d1c4;word-break:break-all}
  .nopre small{color:var(--muted);font-size:12px}
  .skill .body{padding:14px 16px 16px;display:flex;flex-direction:column;gap:8px}
  .skill .top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
  .skill h3{margin:0;font-size:15px}
  .skill h3 code{font-size:14px}
  .ver{font-size:11px;color:var(--accent);border:1px solid #33502a;background:#182414;border-radius:999px;padding:2px 8px}
  .tagline{margin:0;color:var(--accent);font-size:13px}
  .what{margin:0;color:#cfd2c8;font-size:13.5px}
  .skill ul{margin:2px 0 0;padding-left:18px;color:var(--muted);font-size:13px}
  .skill li{margin:2px 0}
  .prevstate{margin:4px 0 0;font-size:12px;color:var(--muted);border-top:1px dashed var(--line);padding-top:8px}
  .prevstate.has{color:var(--accent)}
  .mini-wrap{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px}
  .mini{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:12px 14px}
  .mini h3{margin:0 0 4px;font-size:13px}
  .mini p{margin:0;color:var(--muted);font-size:12.5px}
  .works{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px}
  .work{background:var(--panel);border:1px solid var(--line);border-radius:12px;overflow:hidden}
  .work img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#000}
  .work .body{padding:13px 15px 16px}
  .work h3{margin:0 0 2px;font-size:16px}
  .work .meta{color:var(--accent);font-size:12px;margin-bottom:7px}
  .work p{color:var(--muted);font-size:13px;margin:0}
  .gridwrap{position:relative;margin-top:26px}
  .group{margin-top:28px}
  .grouphead{display:flex;align-items:baseline;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:7px;margin-bottom:14px}
  .grouphead h2{font-size:19px;margin:0}
  .grouphead span{color:var(--muted);font-size:12.5px}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px}
  .card{background:var(--panel);border:1px solid var(--line);border-radius:12px;overflow:hidden;display:flex;flex-direction:column}
  .card .media{background:#070807}
  .card .media img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}
  .card .body{padding:12px 14px 14px;display:flex;flex-direction:column;gap:7px;flex:1}
  .card h3{display:flex;align-items:center;gap:8px;margin:0;font-size:15px;flex-wrap:wrap}
  .card h3 code{font-size:14px}
  .badge{font-size:10.5px;font-weight:700;color:var(--accent-ink);background:var(--accent);padding:2px 7px;border-radius:999px}
  .card .desc{margin:0;font-size:12.5px;color:#cfd2c8}
  .card dl{margin:0;display:grid;gap:3px;font-size:11.5px}
  .card dl div{display:flex;gap:6px}
  .card dt{color:var(--muted);flex:0 0 30px}
  .card dd{margin:0;color:#cfd2c8}
  .card .rule{margin-top:auto;font-size:11.5px;text-decoration:none;color:var(--accent)}
  .no{padding:14px 16px;background:var(--panel);border:1px solid var(--line);border-radius:12px;margin-top:16px}
  .no h3{margin:0 0 10px;font-size:15px}
  .chips{display:flex;gap:8px;flex-wrap:wrap}
  .chip code{font-size:12px;color:#c9d1c4;background:#0e100e;border:1px solid var(--line);border-radius:999px;padding:4px 10px}
  table{width:100%;border-collapse:collapse;font-size:12.5px;background:var(--panel);border:1px solid var(--line);border-radius:10px;overflow:hidden}
  td,th{padding:8px 12px;border-bottom:1px solid var(--line);vertical-align:top;text-align:left}
  tr:last-child td{border-bottom:0}
  td:first-child{white-space:nowrap}
  td code{font-size:12px;color:#c9d1c4}
  td:last-child{color:var(--muted)}
  .note{color:var(--muted);font-size:12.5px;margin:10px 0 0}
  .cta{display:inline-block;margin-top:14px;background:var(--accent);color:var(--accent-ink);font-weight:700;text-decoration:none;padding:9px 16px;border-radius:8px;font-size:13.5px}
  footer{margin-top:46px;border-top:1px solid var(--line);padding:22px 40px 40px;color:var(--muted);font-size:12px}
  footer code{color:#c9d1c4}
  footer p{margin:4px 0}
  @media(max-width:720px){header,.wrap,footer{padding-left:18px;padding-right:18px}}
</style>
</head>
<body>
<header>
  <div class="kicker">motion · skill index · 2026-12-19</div>
  <h1>手上的动效设计 Skill</h1>
  <p class="lead">截至今天，本机 DSH 装好了 ${coreSkills.length + workflowSkills.length} 个和动效设计直接相关或常一起用的 Skill。<b>真正带预览图库的只有 <code>motion-showreel</code> 一个</b>：43 种风格里 24 种有官方预览（6 段循环动图 + 18 张关键帧），另有 5 支完整成品样片。ChatCut 系的动效 Skill 是现做现看，本地没有存预览图。</p>
  <div class="stats">
    <div><b>4</b><span>直接做动效</span></div>
    <div><b>4</b><span>工作流里带动效</span></div>
    <div><b>${styles.length}</b><span>motion-showreel 风格</span></div>
    <div><b>${withPreview.length}</b><span>张官方风格预览</span></div>
    <div><b>${works.length}</b><span>支成品样片</span></div>
  </div>
</header>

<div class="wrap">
  <section>
    <div class="sechead"><h2>A · 直接用来做动效</h2><small>生成画面 / 做动画本身</small></div>
    <div class="skills">
      ${coreSkills.map(coreCard).join('\n')}
    </div>
  </section>

  <section>
    <div class="sechead"><h2>B · 工作流里会用到动效</h2><small>先定内容与剪辑，动效是其中一环</small></div>
    <div class="mini-wrap">
      ${workflowHtml}
    </div>
  </section>

  <section>
    <div class="sechead"><h2>C · motion-showreel 预览图效果</h2><small>官方样片 · 完整图鉴 <a href="../motion-showreel-gallery/index.html">打开 43 种风格图鉴 ↗</a></small></div>
    <div class="works">
      ${worksHtml}
    </div>
    <div class="gridwrap">
      ${groupsHtml}
    </div>
    <div class="no">
      <h3>仅规则、暂无官方预览 · ${withoutPreview.length} 种</h3>
      <div class="chips">${noPreviewHtml}</div>
      <p class="note">这些风格此刻没有现成样片，但规则 Markdown 齐全，可以按规则现场渲一张关键帧（或动图）再决定用不用。</p>
    </div>
    <img src="style-previews-contact-sheet.png" alt="24 种有官方预览的风格一图总览" style="display:block;width:100%;height:auto;border:1px solid var(--line);border-radius:12px;margin-top:18px">
    <p class="note">↑ 24 种有官方预览的风格总览（第一帧；LOOP 为 6 段循环动图之一），单卡动图请打开上方完整图鉴。</p>
  </section>

  <section>
    <div class="sechead"><h2>D · 磁盘上有、但没装进 DSH 的动效 Skill</h2><small>vendor/open-design/skills，可随时接进来</small></div>
    <table>
      <thead><tr><th>Skill</th><th>做什么</th></tr></thead>
      <tbody>${diskHtml}</tbody>
    </table>
    <p class="note">这些在 <code>vendor/open-design/skills/</code> 里，只在本工作区有，没装进 DSH（所以不在当前可用技能清单里）。另外 <code>vendor/open-design</code> 还有一批视频模板，带 preview.png / preview.mp4 封面和样片，但不属于 Skill 预览图。</p>
  </section>
</div>

<footer>
  <p>生成日期：2026-12-19 · 图鉴目录：<code>out/motion-skills-index/</code></p>
  <p>预览图来自 <code>out/motion-showreel-gallery/</code>（motion-showreel 官方样片与关键帧，版权归原作者 ConardLi/garden-skills）；规则文件在同目录 <code>styles/</code>。</p>
  <p>已装 Skill 位置：<code>~/.dsh/skills/motion-showreel</code>（v0.2.2）等 · 统计口径：本机 DSH 当前可用技能清单。</p>
</footer>
</body>
</html>`;

fs.writeFileSync(path.join(here, 'index.html'), html, 'utf8');

// --- Markdown 版本 ---
const md = [];
md.push('# 手上的动效设计 Skill（截至 2026-12-19）\n');
md.push('> 本机 DSH 已装。**只有 `motion-showreel` 带预览图库**，其余 ChatCut 系技能为现做现看，无本地预览图。\n');
md.push('## A. 直接做动效\n');
md.push('| Skill | 做什么 | 预览 |');
md.push('|---|---|---|');
for (const s of coreSkills) md.push('| `' + s.name + '` | **' + s.tag + '**：' + s.what + ' 用于：' + s.use.join('、') + '。 | ' + s.preview + ' |');
md.push('\n## B. 工作流里会用到动效\n');
for (const s of workflowSkills) md.push('- `' + s.name + '` — ' + s.what);
md.push('\n## C. motion-showreel 预览图效果\n');
md.push('风格共 ' + styles.length + ' 种，有官方预览 ' + withPreview.length + ' 种（动图 ' + withPreview.filter(s => isAnimated(s.slug)).length + ' · 静帧 ' + withPreview.filter(s => !isAnimated(s.slug)).length + '），仅规则 ' + withoutPreview.length + ' 种。');
md.push('\n### 成品样片（5）\n');
for (const w of works) md.push('- **' + w.title + '**（' + w.meta + '）— ' + w.desc);
md.push('\n### 有预览的风格（24）\n');
md.push('| 风格 | 分组 | 一句话 | 预览 |');
md.push('|---|---|---|---|');
for (const s of withPreview) md.push('| `' + s.slug + '` | ' + s.group + ' | ' + s.desc + ' | ' + (isAnimated(s.slug) ? '动图' : '静帧') + ' |');
md.push('\n### 仅规则的风格（19）\n');
md.push(withoutPreview.map(s => '`' + s.slug + '`').join('、 ') + '。');
md.push('\n## D. 磁盘上有、未装进 DSH（vendor/open-design/skills）\n');
for (const [n, d] of diskSkills) md.push('- `' + n + '` — ' + d);
md.push('\n---\n');
md.push('- 完整风格图鉴（可看动图）：`../motion-showreel-gallery/index.html`');
md.push('- 官方预览图：`../motion-showreel-gallery/preview/`');
md.push('- 规则文件：`../motion-showreel-gallery/styles/`');
md.push('- 总览拼图：`style-previews-contact-sheet.png`');
md.push('');
fs.writeFileSync(path.join(here, 'README.md'), md.join('\n'), 'utf8');

console.log('styles:', styles.length, 'withPreview:', withPreview.length, 'without:', withoutPreview.length);
console.log('wrote', path.join(here, 'index.html'), 'and README.md');
