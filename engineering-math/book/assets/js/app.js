/* ============================================================
   工程数学（复变函数 · 矢量与场 · 数学物理方法）· 知识册  —  核心脚本
   ============================================================ */
(function () {
  'use strict';

  const PPT_BASE = '../课件/';

  const KB = window.KB = {
    chapters: [],
    appendices: [],
    parts: [
      { id: 'complex', name: '复变函数', sub: 'COMPLEX ANALYSIS' },
      { id: 'vector', name: '矢量与场', sub: 'VECTOR & FIELD' },
      { id: 'mphy', name: '数学物理方法', sub: 'MATHEMATICAL PHYSICS' }
    ],
    bookHref(p) { return '#'; },
    pptHref(file, p) { return PPT_BASE + encodeURIComponent(file) + '#page=' + p; }
  };
  const pptFile = (c, o) => (o && o.pptFile) || (c.ppt && c.ppt.f);

  /* ---------------- 工具 ---------------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const stripTags = s => String(s).replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
  const uid = () => 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  KB.esc = esc;
  KB.uid = uid;
  KB.LS = LS;

  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }
  KB.toast = toast;

  /* ---------------- 上下文无关的 HTML 组件 ---------------- */
  const G = {};

  G.fm = html => `<div class="fm">${html}</div>`;
  G.frac = (a, b) => `<span class="frac"><span class="num">${a}</span><span class="den">${b}</span></span>`;
  G.sqrt = expr => `<span class="rad"><span class="radsym">√</span><span class="radicand">${expr}</span></span>`;
  G.box = (type, title, html) =>
    `<div class="box ${type}">${title ? `<span class="bt">${title}</span>` : ''}${html}</div>`;
  G.tbl = o => {
    const cls = o.cls ? ' ' + o.cls : '';
    const head = o.head ? `<thead><tr>${o.head.map((h, i) =>
      `<th class="${i === 0 && o.firstLeft !== false ? 'l' : ''}">${h}</th>`).join('')}</tr></thead>` : '';
    const body = `<tbody>${o.rows.map(r => `<tr>${r.map((c, i) =>
      `<td class="${i === 0 && o.firstLeft !== false ? 'l' : ''}${c && String(c).indexOf('*') === 0 ? ' hl' : ''}">${String(c).replace(/^\*/, '')}</td>`).join('')}</tr>`).join('')}</tbody>`;
    return `<div class="tblwrap"><table class="tbl${cls}">${o.caption ? `<caption>${o.caption}</caption>` : ''}${head}${body}</table></div>`;
  };
  G.flow = nodes => {
    let out = '<div class="flow">';
    nodes.forEach((n, i) => {
      if (n && n.branch) {
        out += '<div class="fbranch">' + n.branch.map(col =>
          '<div class="fcol">' + col.map((c, j) =>
            (j ? '<div class="farrow"></div>' : '') + nodeHtml(c)).join('') + '</div>').join('') + '</div>';
      } else {
        if (i) out += '<div class="farrow"></div>';
        out += nodeHtml(n);
      }
    });
    return out + '</div>';
    function nodeHtml(n) {
      if (typeof n === 'string') n = { t: n };
      return `<div class="fnode ${n.cls || ''}">${n.t}${n.sub ? `<small>${n.sub}</small>` : ''}</div>`;
    }
  };
  G.fig = (inner, caption, src) => {
    const body = /^\s*(<)/.test(inner) ? inner : `<img src="${inner}" alt="${esc(caption || '')}" loading="lazy">`;
    return `<figure class="fig">${body}${caption ? `<figcaption>${caption}${src ? `<span class="src">${src}</span>` : ''}</figcaption>` : ''}</figure>`;
  };
  G.img = (src, caption, src2) => G.fig(`<img src="${src}" alt="${esc(caption || '')}" loading="lazy">`, caption, src2);
  G.lab = (kind, cfg) => {
    const c = cfg || {};
    return `<div class="lab" data-lab="${kind}" data-cfg='${esc(JSON.stringify(c))}'>` +
      `<div class="lab-head"><span class="lt">交互实验室</span><h5>${c.title || ''}</h5>` +
      `<span class="spacer"></span><span class="lhint">${c.hint || '拖动滑块 · 观察规律'}</span></div>` +
      `<div class="lab-body" data-lab-body></div></div>`;
  };
  G.badge = (txt, kind) => `<span class="badge ${kind || ''}">${txt}</span>`;
  G.chip = (txt, cls) => `<span class="chip ${cls || ''}">${txt}</span>`;
  G.legend = rows => `<div class="legend-row">${rows.map(r =>
    `<span class="k"><i style="background:${r[1]}"></i>${r[0]}</span>`).join('')}</div>`;

  /* ---------------- 数学排版内核 ----------------
     统一处理：√(...) → 带顶线的标准根号；Unicode 上下标 → <sup>/<sub>；
     文本记法 e^{iax}、u_x、f^{(n)} → HTML 上下标；孤立拉丁/希腊变量 → 斜体。
     只在文本节点上操作，不触碰标签与属性。 */
  const SUP_MAP = { '⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9',
    '⁺':'+','⁻':'−','⁼':'=','⁽':'(','⁾':')','ⁿ':'n','ⁱ':'i' };
  const SUB_MAP = { '₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9',
    '₊':'+','₋':'−','₌':'=','₍':'(','₎':')','ₐ':'a','ₑ':'e','ₕ':'h','ᵢ':'i','ⱼ':'j','ₖ':'k','ₗ':'l',
    'ₘ':'m','ₙ':'n','ₒ':'o','ₚ':'p','ᵣ':'r','ₛ':'s','ₜ':'t','ᵤ':'u','ᵥ':'v','ₓ':'x' };

  function mathMapNodes(html, fn, skipTags) {
    let out = '', i = 0;
    const stack = [];
    const skip = skipTags || [];
    while (i < html.length) {
      if (html[i] === '<') {
        const gt = html.indexOf('>', i);
        if (gt < 0) { out += html.slice(i); break; }
        const tag = html.slice(i, gt + 1);
        out += tag;
        const m = /^<\s*(\/)?\s*([A-Za-z][A-Za-z0-9]*)/.exec(tag);
        if (m) {
          const name = m[2].toLowerCase();
          if (m[1]) {
            for (let k = stack.length - 1; k >= 0; k--) if (stack[k] === name) { stack.length = k; break; }
          } else if (!/\/>\s*$/.test(tag) && !/^(br|img|hr|input|meta|link)$/.test(name)) {
            stack.push(name);
          }
        }
        i = gt + 1;
        continue;
      }
      const lt = html.indexOf('<', i);
      const end = lt < 0 ? html.length : lt;
      const text = html.slice(i, end);
      const blocked = stack.some(t => skip.indexOf(t) >= 0);
      out += blocked ? text : fn(text, {
        italic: stack.some(t => t === 'i' || t === 'em' || t === 'var'),
        bold: stack.some(t => t === 'b' || t === 'strong')
      });
      i = end;
    }
    return out;
  }

  function radicalizeHtml(html) {
    let out = '', i = 0;
    const len = html.length;
    while (i < len) {
      const ch = html[i];
      if (ch !== '√') { out += ch; i++; continue; }
      const lt = html.lastIndexOf('<', i), gt = html.lastIndexOf('>', i);
      if (gt < lt && /radsym/.test(html.slice(lt, i))) { out += ch; i++; continue; }
      let j = i + 1;
      if (j >= len) { out += ch; i++; continue; }
      let radicand = '', end = j;
      if (html[j] === '(') {
        let depth = 0, k = j;
        for (; k < len; k++) {
          if (html[k] === '(') depth++;
          else if (html[k] === ')') { depth--; if (depth === 0) break; }
        }
        radicand = html.slice(j + 1, k);
        end = k + 1;
      } else if (html[j] === '<') {
        const close = html.indexOf('>', j);
        const tag = html.slice(j, close + 1);
        const mt = /^<([a-zA-Z0-9]+)/.exec(tag);
        if (mt) {
          const name = mt[1], endTag = '</' + name + '>';
          const at = html.indexOf(endTag, close + 1);
          if (at >= 0) { radicand = html.slice(j, at + endTag.length); end = at + endTag.length; }
        }
      } else {
        const mt = /^[A-Za-z0-9\u0370-\u03ff\u0304\u0302]+/.exec(html.slice(j));
        if (mt) { radicand = mt[0]; end = j + mt[0].length; }
        else { radicand = html[j]; end = j + 1; }
      }
      if (!radicand) { out += ch; i++; continue; }
      out += '<span class="rad"><span class="radsym">√</span><span class="radicand">' + radicand + '</span></span>';
      i = end;
    }
    return out;
  }

  function mathScripts(t) {
    t = t.replace(/[\u00b2\u00b3\u00b9\u2070-\u2079\u207a\u207b\u207f\u2071]+/g, m =>
      '<sup>' + Array.from(m).map(ch => SUP_MAP[ch] || ch).join('') + '</sup>');
    t = t.replace(/[\u2080-\u209c\u1d62-\u1d6a]+/g, m =>
      '<sub>' + Array.from(m).map(ch => SUB_MAP[ch] || ch).join('') + '</sub>');
    t = t.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>')
         .replace(/\^√([A-Za-z0-9]+)/g, '<sup>√$1</sup>')
         .replace(/\^([A-Za-z0-9\u0370-\u03ff+\-−∞])/g, '<sup>$1</sup>')
         .replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>')
         .replace(/_([A-Za-z0-9α-ωΑ-Ω]+)/g, '<sub>$1</sub>');
    return t;
  }

  function mathItalic(t, ctx) {
    if (ctx.italic || ctx.bold) return t;
    return t.replace(/(?<![A-Za-z0-9–\-])([A-Za-zα-ω])(?![A-Za-z0-9.–\-])/g, '<i>$1</i>');
  }

  KB.mathify = function (html) {
    if (html == null) return '';
    html = String(html);
    /* 先处理 ^ / _ / Unicode 上下标，再把 √ 变成带顶线的根号（否则 1^√2 会被根号拆开） */
    html = mathMapNodes(html, t => mathScripts(t), ['code', 'pre', 'script', 'style']);
    if (html.indexOf('√') >= 0) html = radicalizeHtml(html);
    html = mathMapNodes(html, (t, ctx) => mathItalic(t, ctx), ['code', 'pre', 'script', 'style', 'i', 'em', 'var', 'b', 'strong']);
    return html;
  };

  Object.assign(window, G);
  KB.G = G;

  /* ---------------- 侧边栏 & 路由 ---------------- */
  const state = {
    route: { page: 'home' },
    annoOpen: false,
    chapter: null
  };

  function buildNav() {
    const nav = $('#nav');
    let h = '<div class="nav-group">开始</div>' +
      `<a href="#/home" data-r="home"><span class="idx">00</span>知识册总览</a>`;
    h += '<div class="nav-group">三大板块</div>';
    let curPart = null;
    KB.chapters.forEach((c, i) => {
      if (c.part !== curPart) {
        curPart = c.part;
        const pt = KB.parts.find(p => p.id === c.part);
        h += `<div class="nav-sub">${pt ? pt.name : ''}</div>`;
      }
      const n = (i + 1).toString().padStart(2, '0');
      h += `<a href="#/${c.id}" data-r="${c.id}"><span class="idx">${n}</span>${c.num} ${KB.mathify(c.title)}</a>`;
      h += `<div class="subnav" data-sub="${c.id}" style="display:none">` +
        c.sections.map(s => `<a class="sec-link" href="#/${c.id}/s${s.id}">§${s.id} ${KB.mathify(s.title)}</a>`).join('') +
        `<a class="sec-link" href="#/${c.id}/quiz">本章习题</a></div>`;
    });
    h += '<div class="nav-group">附录</div>';
    KB.appendices.forEach(a => {
      h += `<a href="#/app/${a.id}" data-r="app-${a.id}"><span class="idx">A${a.no}</span>${a.title}</a>`;
    });
    h += '<div class="side-foot">教材：《复变函数与数学物理方法》郭玉翠（清华大学出版社）<br>课件：北邮 · 王俊<br><span style="opacity:.7">页码链接可直接跳转课件 PDF 原页</span></div>';
    nav.innerHTML = h;

    nav.addEventListener('click', e => {
      const a = e.target.closest('a'); if (!a) return;
      if (window.innerWidth <= 1080) $('#sidebar').classList.remove('open');
    });
  }

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, '');
    if (!raw) return { page: 'home' };
    const parts = raw.split('/').filter(Boolean);
    if (parts[0] === 'app') return { page: 'app', id: parts[1] };
    const ch = KB.chapters.find(c => c.id === parts[0]);
    if (!ch) return { page: 'home' };
    return { page: 'chapter', id: parts[0], anchor: parts[1] || null, card: parts[2] || null };
  }

  function markNav(r) {
    $$('#nav a').forEach(a => a.classList.remove('active'));
    $$('.subnav').forEach(s => s.style.display = 'none');
    if (r.page === 'home') { const a = $('#nav a[data-r="home"]'); if (a) a.classList.add('active'); }
    else if (r.page === 'chapter') {
      const a = $('#nav a[data-r="' + r.id + '"]'); if (a) a.classList.add('active');
      const sub = $('.subnav[data-sub="' + r.id + '"]');
      if (sub) {
        sub.style.display = 'block';
        if (r.anchor) {
          const sa = $('a.sec-link[href="#/' + r.id + '/' + r.anchor + '"]', sub);
          if (sa) sa.classList.add('active');
        }
      }
    } else if (r.page === 'app') {
      const a = $('#nav a[data-r="app-' + r.id + '"]'); if (a) a.classList.add('active');
    }
  }

  function crumb(txt) { $('#crumb').innerHTML = txt; }

  /* ---------------- 渲染：首页 ---------------- */
  function chapterStats(c) {
    const total = c.sections.reduce((n, s) => n + (s.points || []).length, 0);
    const q = (c.quiz || []).length;
    const learned = (c.quiz || []).filter(x => isMastered(c.id, x.id)).length;
    return { total, q, learned };
  }
  function isMastered(ch, qid) { return !!LS.get('kb.master', {})[ch + '/' + qid]; }
  function setMastered(ch, qid, on) {
    const m = LS.get('kb.master', {});
    if (on) m[ch + '/' + qid] = 1; else delete m[ch + '/' + qid];
    LS.set('kb.master', m);
  }

  function renderHome() {
    state.chapter = null;
    crumb('知识册 / 总览');
    const totalPts = KB.chapters.reduce((n, c) => n + c.sections.reduce((m, s) => m + (s.points || []).length, 0), 0);
    const totalQ = KB.chapters.reduce((n, c) => n + (c.quiz || []).length, 0);
    const totalLabs = KB.chapters.reduce((n, c) => n + c.sections.reduce((m, s) => m + (s.points || []).filter(p => /data-lab/.test(p.body || '')).length, 0), 0);
    let h = `<div class="wrap">
      <div class="hero">
        <div class="stamp">工程数学<br>知识册</div>
        <div class="kicker" style="font-family:var(--font-sans);font-size:12px;letter-spacing:4px;color:var(--red)">课件同步 · 可定位 · 可标注 · 例题详解</div>
        <h2>工程数学</h2>
        <p class="sub">以《复变函数与数学物理方法》（郭玉翠，清华大学出版社）为骨架，配合北邮王俊老师课堂课件，把「复变函数 · 矢量与场 · 数学物理方法」三大板块整理成「思维导图 → 分点知识 → 例题详解 → 分节小结 → 习题」的可交互知识册。每个知识点都标注主次与重要程度，并可直接跳转到课件对应页码。</p>
        <div class="stats">
          <div><b>${KB.parts.length}</b>板块</div>
          <div><b>${KB.chapters.length}</b>章</div>
          <div><b>${KB.chapters.reduce((n, c) => n + c.sections.length, 0)}</b>节</div>
          <div><b>${totalPts}</b>个知识点</div>
          <div><b>${totalQ}</b>道习题</div>
        </div>
      </div>
      <div class="legend-row">
        重要程度：${G.badge('核心 · 必考', 'core')} ${G.badge('重点', 'key')} ${G.badge('基础', 'basic')} ${G.badge('拓展 · 了解', 'ext')}
        <span style="margin-left:auto">★ 数量 = 考试权重</span>
      </div>`;
    KB.parts.forEach(pt => {
      const list = KB.chapters.filter(c => c.part === pt.id);
      if (!list.length) return;
      h += `<div class="part-head"><span class="pn">${pt.name}</span><span class="ps">${pt.sub}</span>
        <span class="pc">${list.length} 章 · ${list.reduce((n, c) => n + c.sections.reduce((m, s) => m + (s.points || []).length, 0), 0)} 个知识点</span></div>
      <div class="home-grid">`;
      list.forEach(c => {
        const st = chapterStats(c);
        h += `<a class="chcard" href="#/${c.id}">
          <div class="num">${c.num} · ${c.ppt.f.replace('.pdf', '')}</div>
          <h3>${KB.mathify(c.title)}</h3>
          <div class="desc">${KB.mathify(c.desc)}</div>
          <div class="foot"><span>${c.sections.length} 节</span><span>${st.total} 知识点</span><span>${st.q} 题</span><span>已掌握 ${st.learned}/${st.q}</span></div>
          <div class="glyph">${c.glyph || ''}</div>
        </a>`;
      });
      h += '</div>';
    });
    h += `<div class="box tip" style="margin:28px 0"><span class="bt">使用指南</span>
      <ul style="margin:4px 0 0;padding-left:20px">
        <li><b>定位</b>：每个知识点右上角的「PPT p.xx」会直接打开课件 PDF 并跳到该页；思维导图节点、节标题同样可点。</li>
        <li><b>例题</b>：<span class="chip red">例题</span> 卡片给「思路 → 解 → 答案 → 易错」，是这本册子的重点，建议先遮住答案自己做一遍。</li>
        <li><b>标注</b>：选中任意段落文字 → 弹出荧光笔工具条 → 选颜色/写笔记；右下角「标注」按钮查看全部笔记（存在浏览器本地）。</li>
        <li><b>自测</b>：习题答案默认隐藏，点击「显示答案」；掌握后点「✓ 掌握」，左侧章节计数会更新。</li>
        <li><b>打印</b>：顶栏「打印 / PDF」会生成适合 A4 的纯知识版（答案自动展开）。</li>
        <li><b>PDF</b>：<a href="工程数学_知识册_打印版.pdf" target="_blank" rel="noopener">打开打印版 PDF</a>（A4 · 含封面与目录）。</li>
      </ul></div>
      <div style="height:30px"></div>
    </div>`;
    $('#content').innerHTML = h;
    postRender();
  }

  /* ---------------- 渲染：章 ---------------- */
  function pointHtml(c, s, p, idx) {
    const lv = p.level || 'basic';
    const lvName = { core: '核心', key: '重点', basic: '基础', ext: '拓展' }[lv];
    const stars = p.stars || 3;
    const starHtml = '★'.repeat(stars) + '☆'.repeat(Math.max(0, 5 - stars));
    const tags = (p.tags || []).map(t => `<span class="badge ${tagCls(t)}">${t}</span>`).join('');
    const pFile = p.pptFile || (s && s.pptFile) || (c.ppt && c.ppt.f);
    const loc = p.ppt
      ? `<a href="${KB.pptHref(pFile, p.ppt)}" target="_blank" rel="noopener" title="在课件 PDF 中打开第 ${p.ppt} 页">PPT p.${p.ppt}</a>`
      : '';
    const anchor = `k-${c.id}-${s.id}-${p.id}`;
    return `<article class="kcard level-${lv}" id="${anchor}" data-pid="${p.id}">
      <div class="khead">
        <h4><span class="kid">${p.id}</span>${KB.mathify(p.title)}</h4>
        <span class="badge ${lv}">${lvName}</span>
        <span class="stars" title="重要程度 ${stars}/5">${starHtml}</span>
        ${p.role ? `<span class="badge ${p.role === '主要' ? 'primary' : 'secondary'}">${p.role}</span>` : ''}
        ${tags}
        <span class="kloc">${loc}</span>
      </div>
      <div class="kbody">${KB.mathify(p.body || '')}</div>
    </article>`;
  }
  function tagCls(t) {
    if (/难点|易错|必考|重点|注意/.test(t)) return 'hard';
    if (/方法|技巧|套路|模板/.test(t)) return 'key';
    if (/理解|直观|背景/.test(t)) return 'basic';
    if (/高频|常考/.test(t)) return 'hot';
    return 'ext';
  }

  function summaryHtml(s) {
    const sm = s.summary || {};
    const col = (title, arr, cls) => arr && arr.length
      ? `<div><h6>${title}</h6><ul class="${cls}">${arr.map(x => `<li>${KB.mathify(x)}</li>`).join('')}</ul></div>` : '';
    return `<div class="summary">
      <div class="sh"><span class="t">小结</span><h4>§${s.id} ${s.title} · 知识小结</h4></div>
      <div class="sb"><div class="cols">
        ${col('必须记住', sm.must, 'must')}
        ${col('易错 / 易混', sm.pit, 'pit')}
        ${col('题型与套路', sm.method, 'method')}
        ${col('一句话联系', sm.link, 'method')}
      </div></div>
    </div>`;
  }

  function sectionHtml(c, s) {
    const loc = (s.ppt && s.ppt.length)
      ? `<a class="chip" href="${KB.pptHref(pptFile(c, s), s.ppt[0])}" target="_blank" rel="noopener">课件 p.${s.ppt[0]}${s.ppt[1] && s.ppt[1] !== s.ppt[0] ? '–' + s.ppt[1] : ''}</a>`
      : '';
    const goals = (s.goals && s.goals.length) ? `<div class="sec-goal"><span class="t">学习目标</span><ul>${s.goals.map(g => `<li>${KB.mathify(g)}</li>`).join('')}</ul></div>` : '';
    return `<section class="section" id="s-${s.id}">
      <div class="sec-title"><span class="n">§${s.id}</span><h3>${KB.mathify(s.title)}</h3><span class="loc">${loc}</span></div>
      ${s.intro ? `<p style="color:var(--ink2)">${KB.mathify(s.intro)}</p>` : ''}
      ${goals}
      ${(s.points || []).map((p, i) => pointHtml(c, s, p, i)).join('')}
      ${summaryHtml(s)}
    </section>`;
  }

  function galleryHtml(c) {
    const g = (window.KB.gallery || {})[c.id];
    if (!g || !g.length) return '';
    return `<section class="gallerysec" id="gallery">
      <div class="sec-title"><span class="n">原图</span><h3>${c.num} · 课件原图</h3>
        <span class="loc"><span class="mini">点击图片可跳转到 PDF 原页</span></span></div>
      <div class="gallery">${g.map(it => {
        const href = KB.pptHref(pptFile(c, it), it.ppt);
        const src = `课件 p.${it.ppt}`;
        return `<figure class="gitem">
          <a href="${href}" target="_blank" rel="noopener"><img src="assets/img/${it.img}" alt="${esc(it.cap)}" loading="lazy"></a>
          <figcaption>${it.cap}<span class="src">${src}</span></figcaption>
        </figure>`;
      }).join('')}</div>
    </section>`;
  }

  function quizHtml(c, q) {
    const typeName = { choice: '选择', fill: '填空', judge: '判断', calc: '计算', proof: '证明' }[q.type] || '解答';
    const diff = q.diff || 2;
    const diffName = ['', '基础', '中等', '提高'][diff];
    const opts = (q.opts || []).length
      ? `<div class="opts">${q.opts.map((o, i) => `<div class="o">${String.fromCharCode(65 + i)}. ${KB.mathify(o)}</div>`).join('')}</div>` : '';
    const srcLinks = [
      q.src ? `<span>${q.src}</span>` : '',
      q.ppt ? `<a href="${KB.pptHref(pptFile(c, q), q.ppt)}" target="_blank" rel="noopener">PPT p.${q.ppt}</a>` : ''
    ].filter(Boolean).join(' · ');
    return `<div class="q" id="q-${c.id}-${q.id}" data-qid="${q.id}">
      <div class="qtop"><span class="qno">${q.id}</span>
        <span class="badge basic">${typeName}题</span>
        <span class="badge ${diff >= 3 ? 'hard' : diff === 2 ? 'key' : 'ext'}">${diffName}</span>
        <span class="master" data-master="${q.id}">✓ 掌握</span>
        <span class="qsrc">${srcLinks}</span></div>
      <div class="qtext">${KB.mathify(q.q)}</div>
      ${opts}
      <button class="ansbtn" data-ans="${q.id}">显示答案与解析</button>
      <div class="sol" data-sol="${q.id}"><span class="at">答案解析</span>
        ${q.ans ? `<div class="ansline">答案：${KB.mathify(q.ans)}</div>` : ''}${KB.mathify(q.sol || '')}</div>
    </div>`;
  }

  function quizSectionHtml(c) {
    const groups = c.quizGroups || c.sections.map(s => ({
      sid: s.id, title: s.title,
      items: (c.quiz || []).filter(q => q.sec === s.id)
    }));
    const total = (c.quiz || []).length;
    const learned = (c.quiz || []).filter(q => isMastered(c.id, q.id)).length;
    let h = `<section class="quizsec" id="quiz">
      <div class="sec-title"><span class="n">习题</span><h3>${c.num} · 习题训练</h3>
        <span class="loc">共 ${total} 题 · 已掌握 ${learned}</span></div>
      <p style="color:var(--ink2)">题目来源于课件例题与课后习题，以及少量根据知识点自编的基础题。按节分组，先做后看解析。</p>
      <div class="quiz-tools">
        <button class="tbtn" data-qall="1">全部展开答案</button>
        <button class="tbtn" data-qall="0">全部收起</button>
        <button class="tbtn" data-qfilter="undone">只看未掌握</button>
        <span class="spacer"></span>
        <span class="mini">点击右上角「✓ 掌握」记录自测进度</span>
      </div>`;
    groups.forEach(g => {
      if (!g.items.length) return;
      h += `<div class="qgroup" data-qgroup="${g.sid}">
        <div class="qh"><b>§${g.sid} ${KB.mathify(g.title)}</b><span class="sub">${g.items.length} 题</span></div>
        ${g.items.map(q => quizHtml(c, q)).join('')}
      </div>`;
    });
    return h + '</section>';
  }

  function renderChapter(id, anchor, card) {
    const c = KB.chapters.find(x => x.id === id);
    if (!c) { location.hash = '#/home'; return; }
    state.chapter = c;
    const st = chapterStats(c);
    crumb(`知识册 / ${c.num} ${KB.mathify(c.title)}`);
    let h = `<div class="wrap">
      <div class="page-head">
        <div class="kicker">${c.num} · CHAPTER</div>
        <h2>${KB.mathify(c.title)}</h2>
        <p class="sub">${KB.mathify(c.sub)}</p>
        <div class="meta">
          <span class="chip"><b>课件</b> ${c.ppt.f.replace('.pdf', '')} · ${c.ppt.pages} 页</span>
          <span class="chip blue">${c.sections.length} 节</span>
          <span class="chip gold">${st.total} 个知识点</span>
          <span class="chip green">${st.q} 道习题</span>
        </div>
      </div>
      ${c.lede ? `<div class="lede">${KB.mathify(c.lede)}</div>` : ''}
      <div class="mapsec">
        <div class="sec-title"><span class="n">导图</span><h3>本章思维导图</h3>
          <span class="loc"><span class="mini">点击节点跳转到对应小节 · 节点右侧数字为课件页码</span></span></div>
        <div class="mindmap-box" data-map="${c.id}">
          <div class="mm-tools">
            <button class="tbtn" data-mm-zoom="1">放大</button>
            <button class="tbtn" data-mm-zoom="-1">缩小</button>
            <button class="tbtn" data-mm-svg="1">下载 SVG</button>
          </div>
          <div class="mm-scroll"><div class="mm-canvas"></div></div>
          <div class="legend">
            <span><i style="background:#7d3a66"></i>章主题</span>
            <span><i style="background:#dbb3c8"></i>节（点击跳转）</span>
            <span><i style="background:#fffdfe;border:1px solid #e3d7e6"></i>知识点</span>
            <span>p.xx = 课件页码</span>
          </div>
        </div>
      </div>`;
    h += c.sections.map(s => sectionHtml(c, s)).join('');
    h += galleryHtml(c);
    h += quizSectionHtml(c);
    h += `<div class="pagenav">${prevNext(c)}</div><div style="height:40px"></div></div>`;
    $('#content').innerHTML = h;
    postRender();
    // 定位
    requestAnimationFrame(() => {
      let el = null;
      if (card) el = document.getElementById(card) || document.getElementById('q-' + c.id + '-' + card);
      else if (anchor === 'quiz') el = document.getElementById('quiz');
      else if (anchor) el = document.getElementById('s-' + anchor.replace(/^s/, ''));
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 66;
        window.scrollTo({ top: y, behavior: 'auto' });
        el.classList.add('flash');
        setTimeout(() => el.classList.remove('flash'), 1600);
      } else window.scrollTo({ top: 0, behavior: 'auto' });
    });
  }

  function prevNext(c) {
    const i = KB.chapters.indexOf(c);
    const p = KB.chapters[i - 1], n = KB.chapters[i + 1];
    return `${p ? `<a class="prev" href="#/${p.id}"><small>上一章</small>${p.num} ${KB.mathify(p.title)}</a>` : '<span></span>'}
      ${n ? `<a class="next" href="#/${n.id}"><small>下一章</small>${n.num} ${KB.mathify(n.title)}</a>` : '<span></span>'}`;
  }

  function renderAppendix(id) {
    const a = KB.appendices.find(x => x.id === id);
    if (!a) { location.hash = '#/home'; return; }
    crumb(`知识册 / 附录 / ${a.title}`);
    $('#content').innerHTML = `<div class="wrap"><div class="page-head"><div class="kicker">附录 · APPENDIX</div>
      <h2>${KB.mathify(a.title)}</h2><p class="sub">${KB.mathify(a.sub || '')}</p></div>
      <div class="appendix-body">${KB.mathify(a.body)}</div>
      <div class="pagenav"><a href="#/home"><small>返回</small>知识册总览</a><span></span></div>
      <div style="height:40px"></div></div>`;
    postRender();
    window.scrollTo({ top: 0 });
  }

  /* ---------------- 渲染后处理 ---------------- */
  function postRender() {
    mountLabs();
    renderMaps();
    applyAnnotations();
    bindQuiz();
    updateAnnoCount();
  }

  function mountLabs() {
    $$('.lab[data-lab]').forEach(el => {
      if (el.dataset.mounted) return;
      el.dataset.mounted = '1';
      let cfg = {};
      try { cfg = JSON.parse(el.dataset.cfg || '{}'); } catch (e) { }
      const body = $('[data-lab-body]', el);
      try {
        if (window.LABS && window.LABS[el.dataset.lab]) window.LABS[el.dataset.lab](body, cfg);
        else body.innerHTML = '<div class="note">（实验室组件未加载）</div>';
      } catch (err) {
        console.error('lab error', el.dataset.lab, err);
        body.innerHTML = '<div class="note">实验室渲染出错：' + esc(err.message) + '</div>';
      }
    });
  }

  function renderMaps() {
    $$('.mindmap-box[data-map]').forEach(box => {
      if (box.dataset.mounted) return;
      box.dataset.mounted = '1';
      const c = KB.chapters.find(x => x.id === box.dataset.map);
      if (!c || !window.MindMap) return;
      const canvas = $('.mm-canvas', box);
      window.MindMap.render(canvas, c);
      box.dataset.scale = '1';
      box.querySelectorAll('[data-mm-zoom]').forEach(btn => btn.addEventListener('click', () => {
        const k = Number(btn.dataset.mmZoom);
        let sc = Number(box.dataset.scale || 1) * (k > 0 ? 1.15 : 1 / 1.15);
        sc = Math.max(0.5, Math.min(2.4, sc));
        box.dataset.scale = sc;
        const svg = $('svg', canvas);
        if (svg) svg.style.width = (svg.dataset.w * sc) + 'px';
      }));
      const svgBtn = box.querySelector('[data-mm-svg]');
      if (svgBtn) svgBtn.addEventListener('click', () => {
        const svg = $('svg', canvas);
        if (!svg) return;
        const blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = c.num + '-' + c.title + '-思维导图.svg';
        a.click();
      });
    });
  }

  /* ---------------- 习题交互 ---------------- */
  function bindQuiz() {
    $$('.q').forEach(q => {
      const qid = q.dataset.qid;
      const ch = state.chapter && state.chapter.id;
      if (!ch) return;
      const sol = $('[data-sol]', q), btn = $('[data-ans]', q), m = $('[data-master]', q);
      if (btn) btn.onclick = () => {
        sol.classList.toggle('open');
        btn.textContent = sol.classList.contains('open') ? '收起答案' : '显示答案与解析';
        q.classList.toggle('solved', sol.classList.contains('open'));
      };
      if (m) {
        if (isMastered(ch, qid)) m.classList.add('on');
        m.onclick = () => {
          const on = !m.classList.contains('on');
          m.classList.toggle('on', on);
          setMastered(ch, qid, on);
          updateQuizStat();
        };
      }
    });
    const tools = $('.quiz-tools');
    if (tools && !tools.dataset.bound) {
      tools.dataset.bound = '1';
      tools.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.qall !== undefined) {
          const open = b.dataset.qall === '1';
          $$('.q [data-sol]').forEach(s => s.classList.toggle('open', open));
          $$('.q .ansbtn').forEach(x => x.textContent = open ? '收起答案' : '显示答案与解析');
          $$('.q').forEach(q => q.classList.toggle('solved', open));
        }
        if (b.dataset.qfilter) {
          const onlyUndone = b.classList.toggle('on');
          $$('.q').forEach(q => {
            const m = $('[data-master]', q);
            const done = m && m.classList.contains('on');
            q.style.display = (onlyUndone && done) ? 'none' : '';
          });
          $$('.qgroup').forEach(g => {
            const visible = $$('.q', g).some(q => q.style.display !== 'none');
            g.style.display = visible ? '' : 'none';
          });
        }
      });
    }
  }
  function updateQuizStat() {
    const c = state.chapter; if (!c) return;
    const total = (c.quiz || []).length;
    const learned = (c.quiz || []).filter(q => isMastered(c.id, q.id)).length;
    const loc = $('.quizsec .loc');
    if (loc) loc.textContent = `共 ${total} 题 · 已掌握 ${learned}`;
  }

  /* ---------------- 标注系统 ---------------- */
  const ANNO_KEY = 'kb.anno';
  const ANNO_COLORS = { yellow: '黄色', green: '绿色', pink: '粉色', blue: '蓝色' };

  function getAnnos() { return LS.get(ANNO_KEY, []); }
  function saveAnnos(a) { LS.set(ANNO_KEY, a); updateAnnoCount(); }

  function updateAnnoCount() {
    const n = getAnnos().length;
    const b = $('#annoCount');
    if (b) b.textContent = n ? n : '';
    b && (b.style.display = n ? 'inline-block' : 'none');
  }

  let pendingSel = null;
  let curColor = 'yellow';

  function initAnno() {
    const bar = $('#annoBar');
    let hideTimer;
    document.addEventListener('mouseup', e => {
      if (bar.contains(e.target)) return;
      if (e.target.closest('.lab')) return;
      setTimeout(() => {
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed) return;
        const text = sel.toString().replace(/\s+/g, ' ').trim();
        if (text.length < 2 || text.length > 600) return;
        const range = sel.getRangeAt(0);
        const host = closestSection(range.commonAncestorContainer);
        if (!host) return;
        pendingSel = { range: range.cloneRange(), text: text, host: host };
        const rect = range.getBoundingClientRect();
        bar.classList.add('show');
        bar.style.left = Math.max(8, rect.left + rect.width / 2 - 150 + window.scrollX) + 'px';
        bar.style.top = (rect.top + window.scrollY - 46) + 'px';
      }, 10);
    });
    document.addEventListener('mousedown', e => {
      if (!bar.contains(e.target)) bar.classList.remove('show');
      clearTimeout(hideTimer);
    });
    document.addEventListener('scroll', () => { clearTimeout(hideTimer); hideTimer = setTimeout(() => bar.classList.remove('show'), 120); }, { passive: true });

    bar.addEventListener('click', e => {
      const sw = e.target.closest('[data-color]');
      if (sw) { curColor = sw.dataset.color; saveFromSel(''); return; }
      if (e.target.dataset.act === 'note') { saveFromSel(prompt('给这段标注写一条笔记（可留空）：') || ''); }
      if (e.target.dataset.act === 'done') { bar.classList.remove('show'); pendingSel = null; }
    });
  }

  function closestSection(node) {
    while (node && node !== document.body) {
      if (node.nodeType === 1) {
        if (node.classList && (node.classList.contains('kbody') || node.classList.contains('section') ||
          node.classList.contains('qtext') || node.classList.contains('summary') || node.classList.contains('box'))) {
          const sec = node.closest('.section') || node.closest('.quizsec');
          return { el: sec || node, secId: sec ? (sec.id || '') : '', el2: node };
        }
      }
      node = node.parentNode;
    }
    return null;
  }

  function saveFromSel(note) {
    if (!pendingSel) return;
    const c = state.chapter;
    if (!c) return;
    const host = pendingSel.host;
    const secId = (host.secId || '').replace(/^s-/, '').replace(/^(.*-)/, '') || '';
    const a = {
      id: uid(), ch: c.id, sec: secId,
      text: pendingSel.text, color: curColor, note: note || '', ts: Date.now()
    };
    const all = getAnnos(); all.push(a); saveAnnos(all);
    window.getSelection().removeAllRanges();
    $('#annoBar').classList.remove('show');
    pendingSel = null;
    applyAnnotations();
    toast(note ? '已保存标注与笔记' : '已添加荧光标注');
  }

  function unwrapMarks(root) {
    $$('mark.anno', root).forEach(m => {
      const p = m.parentNode;
      while (m.firstChild) p.insertBefore(m.firstChild, m);
      p.removeChild(m);
      p.normalize();
    });
  }

  // 在章节内容中恢复标注
  function applyAnnotations() {
    const c = state.chapter; if (!c) return;
    const root = $('#content');
    unwrapMarks(root);
    const list = getAnnos().filter(a => a.ch === c.id);
    if (!list.length) return;
    list.forEach(a => {
      if (!a.text) return;
      wrapFirst(root, a.text, a);
    });
  }

  function wrapFirst(root, needle, anno) {
    // 收集可标注文本节点
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        let p = n.parentNode;
        while (p && p !== root) {
          const tag = p.nodeName;
          if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'MARK' || tag === 'BUTTON' || tag === 'CANVAS') return NodeFilter.FILTER_REJECT;
          p = p.parentNode;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = []; let total = ''; let n;
    while ((n = walker.nextNode())) { nodes.push({ node: n, start: total.length, end: total.length + n.nodeValue.length }); total += n.nodeValue; }
    // 归一化空白后再找
    const norm = s => s.replace(/\s+/g, ' ');
    const target = norm(needle);
    // 逐段尝试：先精确匹配
    let idx = total.indexOf(needle);
    let len = needle.length;
    if (idx < 0) {
      // 构造归一化索引
      let map = [], normStr = '';
      nodes.forEach((o, i) => {
        const v = o.node.nodeValue;
        for (let k = 0; k < v.length; k++) {
          const ch = v[k];
          if (/\s/.test(ch)) {
            if (normStr.endsWith(' ')) { map.push(null); continue; }
            normStr += ' '; map.push({ i, k });
          } else { normStr += ch; map.push({ i, k }); }
        }
      });
      const j = normStr.indexOf(target);
      if (j < 0) return;
      const startM = map[j], endM = map[j + target.length - 1];
      if (!startM || !endM) return;
      wrapRange(nodes, startM.i, startM.k, endM.i, endM.k, anno);
      return;
    }
    // 精确定位到段
    const seg = nodes.find(o => idx >= o.start && idx < o.end);
    const seg2 = nodes.find(o => idx + len > o.start && idx + len <= o.end);
    if (!seg || !seg2) return;
    wrapRange(nodes, nodes.indexOf(seg), idx - seg.start, nodes.indexOf(seg2), idx + len - seg2.start, anno);
  }

  function wrapRange(nodes, i0, k0, i1, k1, anno) {
    const marks = [];
    for (let i = i0; i <= i1; i++) {
      const o = nodes[i]; if (!o) continue;
      const v = o.node.nodeValue;
      const s = (i === i0) ? k0 : 0;
      const e = (i === i1) ? k1 : v.length;
      if (e <= s) continue;
      let target = o.node;
      if (s > 0) { target = target.splitText(s); }
      if (e - s < target.nodeValue.length) { target.splitText(e - s); }
      const m = document.createElement('mark');
      m.className = 'anno' + (anno.note ? ' hasnote' : '');
      m.dataset.color = anno.color || 'yellow';
      m.dataset.id = anno.id;
      if (anno.note) m.title = anno.note;
      target.parentNode.insertBefore(m, target);
      m.appendChild(target);
      marks.push(m);
      target = null;
    }
    marks.forEach(m => m.addEventListener('click', ev => {
      ev.stopPropagation();
      const a = getAnnos().find(x => x.id === anno.id);
      if (a && a.note) toast('笔记：' + a.note);
      else { openDrawer(); }
    }));
  }

  /* ---------------- 标注抽屉 ---------------- */
  function openDrawer() {
    const d = $('#drawer');
    d.classList.add('open');
    state.annoOpen = true;
    renderDrawer();
  }
  function closeDrawer() { $('#drawer').classList.remove('open'); state.annoOpen = false; }

  function renderDrawer() {
    const body = $('#drawerBody');
    const all = getAnnos().sort((a, b) => b.ts - a.ts);
    if (!all.length) {
      body.innerHTML = `<div class="anno-empty">还没有标注。<br>在正文中选中文字，<br>即可用荧光笔标出重点并添加笔记。</div>`;
      return;
    }
    body.innerHTML = all.map(a => {
      const c = KB.chapters.find(x => x.id === a.ch);
      const s = c && c.sections.find(x => x.id === a.sec);
      return `<div class="anno-item" data-anno="${a.id}">
        <div class="am">
          <span style="width:9px;height:9px;border-radius:50%;display:inline-block;background:${colorHex(a.color)}"></span>
          <span>${c ? c.num : a.ch} ${s ? '§' + s.id : ''}</span>
          <span class="sp"></span>
          <button data-go>跳转</button><button data-del>删除</button>
        </div>
        <blockquote>${esc(a.text)}</blockquote>
        ${a.note ? `<div class="nt">${esc(a.note)}</div>` : ''}
      </div>`;
    }).join('');
    body.onclick = e => {
      const item = e.target.closest('[data-anno]'); if (!item) return;
      const id = item.dataset.anno;
      const a = getAnnos().find(x => x.id === id);
      if (!a) return;
      if (e.target.hasAttribute('data-del')) {
        if (!confirm('删除这条标注？')) return;
        saveAnnos(getAnnos().filter(x => x.id !== id));
        renderDrawer(); applyAnnotations();
        return;
      }
      if (e.target.hasAttribute('data-go')) {
        const c = KB.chapters.find(x => x.id === a.ch);
        const sec = c && c.sections.find(x => x.id === a.sec);
        location.hash = '#/' + a.ch + (sec ? '/s' + sec.id : '');
        closeDrawer();
        setTimeout(() => { const m = $('mark.anno[data-id="' + id + '"]'); if (m) m.scrollIntoView({ block: 'center' }); }, 60);
      }
    };
  }
  function colorHex(c) {
    return { yellow: '#f2c94c', green: '#6fcf97', pink: '#f299a9', blue: '#7aa7e8' }[c] || '#f2c94c';
  }

  function exportAnnos() {
    const all = getAnnos();
    if (!all.length) { toast('还没有标注'); return; }
    let md = '# 概率论与数理统计 · 知识册标注笔记\n\n';
    KB.chapters.forEach(c => {
      const list = all.filter(a => a.ch === c.id).sort((a, b) => a.ts - b.ts);
      if (!list.length) return;
      md += `## ${c.num} ${c.title}\n\n`;
      c.sections.forEach(s => {
        const ls = list.filter(a => a.sec === s.id);
        if (!ls.length) return;
        md += `### §${s.id} ${s.title}\n\n`;
        ls.forEach(a => {
          md += `> ${a.text}\n\n`;
          if (a.note) md += `笔记：${a.note}\n\n`;
        });
      });
    });
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const el = document.createElement('a');
    el.href = URL.createObjectURL(blob);
    el.download = '概率论知识册-标注笔记.md';
    el.click();
    toast('已导出 Markdown 笔记');
  }

  /* ---------------- 搜索 ---------------- */
  let searchIndex = null;
  function buildSearchIndex() {
    const idx = [];
    KB.chapters.forEach(c => {
      idx.push({ t: c.num + ' ' + c.title, s: c.sub || '', href: '#/' + c.id, sc: c.num + ' 章' });
      c.sections.forEach(s => {
        idx.push({ t: '§' + s.id + ' ' + s.title, s: stripTags((s.goals || []).join(' ')).slice(0, 80), href: '#/' + c.id + '/s' + s.id, sc: c.num + ' · 节' });
        (s.points || []).forEach(p => {
          idx.push({ t: p.title, s: stripTags(p.body || '').slice(0, 110), href: '#/' + c.id + '/s' + s.id + '/k-' + c.id + '-' + s.id + '-' + p.id, sc: c.num + ' · §' + s.id });
        });
      });
      (c.quiz || []).forEach(q => {
        idx.push({ t: stripTags(q.q).slice(0, 60), s: '习题 · ' + (q.src || ''), href: '#/' + c.id + '/quiz/' + q.id, sc: c.num + ' · 习题' });
      });
    });
    KB.appendices.forEach(a => idx.push({ t: a.title, s: stripTags(a.sub || ''), href: '#/app/' + a.id, sc: '附录' }));
    searchIndex = idx;
  }

  function doSearch(kw) {
    if (!searchIndex) buildSearchIndex();
    const panel = $('#searchpanel');
    kw = kw.trim().toLowerCase();
    if (!kw) { panel.classList.remove('open'); return; }
    const hits = searchIndex.filter(x =>
      x.t.toLowerCase().includes(kw) || x.s.toLowerCase().includes(kw)).slice(0, 40);
    panel.innerHTML = hits.length ? hits.map(x =>
      `<a href="${x.href}"><div>${hl(x.t, kw)}</div><div class="sc">${x.sc}${x.s ? ' · ' + hl(x.s, kw) : ''}</div></a>`).join('')
      : '<div class="empty">没有找到相关内容，试试「柯西积分」「留数」「分离变量」「旋度」。</div>';
    panel.classList.add('open');
  }
  function hl(t, kw) {
    const i = t.toLowerCase().indexOf(kw);
    if (i < 0) return esc(t);
    return esc(t.slice(0, i)) + '<b style="color:var(--red)">' + esc(t.slice(i, i + kw.length)) + '</b>' + esc(t.slice(i + kw.length));
  }

  /* ---------------- 打印版：全书拼装 ---------------- */
  KB.buildPrint = function () {
    return KB.chapters.map(function (c) {
      const head = `<div class="wrap print-chapter" id="print-${c.id}">
        <div class="page-head">
          <div class="kicker">${c.num} · CHAPTER</div>
          <h2>${KB.mathify(c.title)}</h2>
          <p class="sub">${KB.mathify(c.sub)}</p>
          <div class="meta">
            <span class="chip"><b>课件</b> ${c.ppt.f.replace('.pdf', '')}</span>
            <span class="chip blue">${c.sections.length} 节</span>
            <span class="chip gold">${c.sections.reduce((n, s) => n + s.points.length, 0)} 个知识点</span>
            <span class="chip green">${c.quiz.length} 道习题</span>
          </div>
        </div>
        ${c.lede ? `<div class="lede">${KB.mathify(c.lede)}</div>` : ''}
        <div class="mapsec"><div class="mindmap-box" data-map="${c.id}"><div class="mm-scroll"><div class="mm-canvas"></div></div></div></div>`;
      return head + c.sections.map(s => sectionHtml(c, s)).join('') + galleryHtml(c) + quizSectionHtml(c) + '</div>';
    }).join('');
  };
  KB.mountAll = function () { postRender(); };

  /* ---------------- 初始化 ---------------- */
  function route() {
    const r = parseHash();
    state.route = r;
    if (r.page === 'home') renderHome();
    else if (r.page === 'chapter') renderChapter(r.id, r.anchor, r.card);
    else if (r.page === 'app') renderAppendix(r.id);
    markNav(r);
    if (r.page !== 'chapter') window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function boot() {
    if (!document.getElementById('nav')) return;
    // 主题
    const qTheme = new URLSearchParams(location.search).get('theme');
    const th = qTheme || LS.get('kb.theme', 'light');
    document.documentElement.dataset.theme = th;
    $('#themeBtn').textContent = th === 'dark' ? '纸色' : '夜间';
    $('#themeBtn').onclick = () => {
      const cur = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = cur;
      LS.set('kb.theme', cur);
      $('#themeBtn').textContent = cur === 'dark' ? '纸色' : '夜间';
    };

    buildNav();
    initAnno();

    $('#printBtn').onclick = () => window.print();
    $('#annoBtn').onclick = () => state.annoOpen ? closeDrawer() : openDrawer();
    $('#drawerClose').onclick = closeDrawer;
    $('#annoExport').onclick = exportAnnos;

    const si = $('#searchInput');
    si.addEventListener('input', () => doSearch(si.value));
    si.addEventListener('focus', () => { if (si.value.trim()) doSearch(si.value); });
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); si.focus(); }
      if (e.key === 'Escape') { $('#searchpanel').classList.remove('open'); closeDrawer(); $('#annoBar').classList.remove('show'); }
    });
    document.addEventListener('click', e => {
      if (!e.target.closest('.searchwrap') && !e.target.closest('#searchpanel')) $('#searchpanel').classList.remove('open');
    });
    $('#menuBtn').onclick = () => $('#sidebar').classList.toggle('open');

    // 阅读进度条
    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? window.scrollY / h * 100 : 0;
      $('#progress').style.width = p + '%';
    }, { passive: true });

    window.addEventListener('hashchange', route);
    buildSearchIndex();
    route();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
