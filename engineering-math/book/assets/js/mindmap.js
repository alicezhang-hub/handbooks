/* ============================================================
   思维导图生成器（SVG，节点可点击 → 对应小节）
   数据来源：章节对象的 map 字段
   [{ t:'随机试验', s:'1.1', kids:['三条特征','样本空间'] }]
   子节点支持轻量数学记法：_{下标}、^{上标}、u_x、e^z、√2、Unicode 上下标，
   渲染为 SVG tspan 的上下标与 Times New Roman 斜体变量。
   ============================================================ */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const FAMILY = '"Times New Roman","Cambria Math","Microsoft YaHei","PingFang SC",sans-serif';
  const FAMILY_UI = 'Microsoft YaHei, PingFang SC, sans-serif';

  const SUP_MAP = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8',
    '⁹': '9', '⁺': '+', '⁻': '−', '⁼': '=', '⁽': '(', '⁾': ')', 'ⁿ': 'n', 'ⁱ': 'i'
  };
  const SUB_MAP = {
    '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8',
    '₉': '9', '₊': '+', '₋': '−', '₌': '=', '₍': '(', '₎': ')', 'ₐ': 'a', 'ₑ': 'e', 'ₕ': 'h',
    'ᵢ': 'i', 'ⱼ': 'j', 'ₖ': 'k', 'ₗ': 'l', 'ₘ': 'm', 'ₙ': 'n', 'ₒ': 'o', 'ₚ': 'p', 'ᵣ': 'r',
    'ₛ': 's', 'ₜ': 't', 'ᵤ': 'u', 'ᵥ': 'v', 'ₓ': 'x'
  };

  function palette() {
    const dark = document.documentElement.dataset.theme === 'dark';
    return dark ? {
      root: { fill: '#8a4a73', stroke: '#d48bb6', text: '#fff' },
      branch: { fill: '#332630', stroke: '#5a3f4f', text: '#f0d9e6' },
      kid: { fill: '#24222c', stroke: '#3a3444', text: '#e2dbe9' },
      kid2: { fill: '#1e2836', stroke: '#33465c', text: '#a8c4e2' },
      kid3: { fill: '#1f2c24', stroke: '#3a4a3d', text: '#a8c7b2' }
    } : {
      root: { fill: '#7d3a66', stroke: '#63304f', text: '#fff' },
      branch: { fill: '#f6ecf1', stroke: '#dbb3c8', text: '#6a3a55' },
      kid: { fill: '#fffdfe', stroke: '#e3d7e6', text: '#3d3340' },
      kid2: { fill: '#eef2f8', stroke: '#c6d2e2', text: '#2d4664' },
      kid3: { fill: '#eef4ee', stroke: '#c9d9cb', text: '#35543f' }
    };
  }

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function charWidth(ch, size) {
    if (/[\u4e00-\u9fa5（），。、：；！？·—…“”《》]/.test(ch)) return size * 1.02;
    if (/[A-Z]/.test(ch)) return size * 0.68;
    if (/[a-z0-9]/.test(ch)) return size * 0.56;
    if (ch === ' ') return size * 0.3;
    return size * 0.44;
  }

  /* 把 e^{iax}、u_x、z²、R₁ 等解析成普通/上标/下标片段 */
  function parseMath(str) {
    const segs = [];
    const push = (kind, text, ital) => {
      if (!text) return;
      const last = segs[segs.length - 1];
      if (last && last.k === kind && last.ital === ital) last.t += text;
      else segs.push({ k: kind, t: text, ital: !!ital });
    };
    let i = 0;
    while (i < str.length) {
      const ch = str[i];
      if (SUP_MAP[ch]) { push('sup', SUP_MAP[ch], false); i++; continue; }
      if (SUB_MAP[ch]) { push('sub', SUB_MAP[ch], false); i++; continue; }
      if (ch === '^' || ch === '_') {
        const kind = ch === '^' ? 'sup' : 'sub';
        if (str[i + 1] === '{') {
          const j = str.indexOf('}', i + 2);
          if (j > 0) { push(kind, str.slice(i + 2, j), false); i = j + 1; continue; }
        }
        if (ch === '^') {
          const m = /^(?:√([A-Za-z0-9]+)|([A-Za-z0-9α-ω+\-−∞]))/.exec(str.slice(i + 1));
          if (m) { push(kind, m[0].replace(/^√/, '√'), false); i += 1 + m[0].length; continue; }
        } else {
          const m = /^([A-Za-z0-9α-ωΑ-Ω]+)/.exec(str.slice(i + 1));
          if (m) { push(kind, m[1], false); i += 1 + m[1].length; continue; }
        }
      }
      // 孤立的拉丁/希腊字母按数学变量斜体；多字母函数名与标签保持直立
      const before = i > 0 ? str[i - 1] : '';
      const after = str[i + 1] || '';
      const isLetter = /[A-Za-zα-ω]/.test(ch);
      const standalone = isLetter && !/[A-Za-z0-9–\-]/.test(before) && !/[A-Za-z0-9.–\-]/.test(after);
      push('n', ch, standalone);
      i++;
    }
    return segs;
  }

  /* 按字符宽度换行（识别上下标的小字号） */
  function wrapSegs(segs, size, maxW) {
    const lines = [];
    let cur = [], width = 0;
    const pushLineChar = (kind, ch, ital) => {
      if (!cur.length) cur.push({ k: kind, t: ch, ital });
      else {
        const last = cur[cur.length - 1];
        if (last.k === kind && last.ital === ital) last.t += ch;
        else cur.push({ k: kind, t: ch, ital });
      }
    };
    for (const seg of segs) {
      const sz = seg.k === 'n' ? size : size * 0.7;
      for (const ch of seg.t) {
        const w = (seg.k === 'n' ? charWidth(ch, size) : charWidth(ch, sz));
        if (width + w > maxW && cur.length) {
          lines.push(cur); cur = []; width = 0;
        }
        pushLineChar(seg.k, ch, seg.ital);
        width += w;
      }
    }
    if (cur.length) lines.push(cur);
    return lines.length ? lines : [[{ k: 'n', t: '', ital: false }]];
  }

  function plainText(segs) { return segs.map(s => s.t).join(''); }

  /* 画一行富文本：上下标用 tspan 的 font-size + dy 实现，基线自动复位 */
  function drawLine(parent, attrs, segs, size) {
    const text = el('text', attrs, parent);
    let curShift = 0;
    segs.forEach(s => {
      if (!s.t) return;
      const small = s.k !== 'n';
      const shift = s.k === 'sub' ? size * 0.30 : s.k === 'sup' ? -size * 0.38 : 0;
      const delta = shift - curShift;
      curShift = shift;
      const ts = el('tspan', {
        'font-size': small ? (size * 0.68).toFixed(2) : size,
        'font-family': FAMILY,
        'font-style': s.ital ? 'italic' : 'normal',
        dy: delta ? delta.toFixed(2) : 0
      }, text);
      ts.textContent = s.t;
    });
    return text;
  }

  function render(container, chapter) {
    const COL = palette();
    const map = chapter.map || [];
    const rootTitle = chapter.num + ' ' + chapter.title;
    const ROOT_W = 252, BR_W = 230, KID_W = 226;
    const X0 = 4, X1 = X0 + ROOT_W + 38, X2 = X1 + BR_W + 34;
    const KID_H = 26, KID_GAP = 7, BR_MIN = 40;
    const PAD = 22;

    const layout = [];
    let cursor = PAD;
    map.forEach(m => {
      const kids = (m.kids || []).map(k => (typeof k === 'string' ? { t: k } : k));
      const h = Math.max(BR_MIN, kids.length * (KID_H + KID_GAP) - KID_GAP + 12);
      const y = cursor + h / 2;
      layout.push({ m, kids, h, y, top: cursor });
      cursor += h + 14;
    });
    const H = Math.max(cursor + PAD, 260);
    const W = X2 + KID_W + 14;
    const rootY = H / 2;

    const svg = el('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}`, 'data-w': W, xmlns: NS }, container);
    svg.style.width = W + 'px';
    svg.style.maxWidth = 'none';

    el('rect', { x: 0, y: 0, width: W, height: H, fill: 'transparent' }, svg);

    /* ---- 根节点 ---- */
    const rootLines = wrapSegs(parseMath(rootTitle), 16, ROOT_W - 28);
    const rootH = Math.max(56, rootLines.length * 25 + 26);
    const rg = el('g', { class: 'mm-node', 'data-href': '#/' + chapter.id }, svg);
    el('rect', {
      x: X0, y: rootY - rootH / 2, width: ROOT_W, height: rootH, rx: 12,
      fill: COL.root.fill, stroke: COL.root.stroke, 'stroke-width': 1.4
    }, rg);
    rootLines.forEach((ln, i) => {
      drawLine(rg, {
        x: X0 + ROOT_W / 2, y: rootY - (rootLines.length - 1) * 12.5 + i * 25 + 5.5,
        'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700, fill: COL.root.text,
        'font-family': FAMILY, 'letter-spacing': .5
      }, ln, 16);
    });
    rg.addEventListener('click', () => { location.hash = '#/' + chapter.id; });

    /* ---- 分支 + 子节点 ---- */
    layout.forEach((L) => {
      const m = L.m;
      const href = '#/' + chapter.id + (m.s ? '/s' + m.s : '');

      const bx = X1, by = L.y;
      el('path', {
        d: bez(X0 + ROOT_W, rootY, bx, by), fill: 'none',
        stroke: 'rgba(125,58,102,.40)', 'stroke-width': 1.7
      }, svg);

      const bg = el('g', { class: 'mm-node', 'data-href': href }, svg);
      const titleLines = wrapSegs(parseMath(m.t), 14, BR_W - (m.p ? 44 : 22));
      const bh = Math.max(BR_MIN, titleLines.length * 20 + 16);
      el('rect', {
        x: bx, y: by - bh / 2, width: BR_W, height: bh, rx: 9,
        fill: COL.branch.fill, stroke: COL.branch.stroke, 'stroke-width': 1.2
      }, bg);
      titleLines.forEach((ln, i) => {
        drawLine(bg, {
          x: bx + 13, y: by - (titleLines.length - 1) * 10 + i * 20 + 5,
          'font-size': 14, 'font-weight': 600, fill: COL.branch.text,
          'font-family': FAMILY
        }, ln, 14);
      });
      if (m.p) {
        el('text', {
          x: bx + BR_W - 10, y: by + 5, 'text-anchor': 'end', 'font-size': 10.5,
          fill: '#8a5a74', 'font-family': 'Consolas, monospace'
        }, bg).textContent = 'p.' + m.p;
      }
      bg.addEventListener('click', () => { location.hash = href; });

      L.kids.forEach((k, ki) => {
        const ky = L.top + 6 + KID_H / 2 + ki * (KID_H + KID_GAP);
        el('path', {
          d: bez(bx + BR_W, by, X2, ky), fill: 'none',
          stroke: 'rgba(110,90,110,.28)', 'stroke-width': 1.2,
          'stroke-dasharray': '3 3'
        }, svg);
        const c = (k.tone === 2) ? COL.kid2 : (k.tone === 3) ? COL.kid3 : COL.kid;
        const kg = el('g', { class: 'mm-node', 'data-href': href }, svg);
        el('rect', {
          x: X2, y: ky - KID_H / 2, width: KID_W, height: KID_H, rx: 7,
          fill: c.fill, stroke: c.stroke, 'stroke-width': 1
        }, kg);
        const lines = wrapSegs(parseMath(k.t), 12.5, KID_W - 20);
        drawLine(kg, {
          x: X2 + 10, y: ky + 4.4 - (lines.length - 1) * 7,
          'font-size': 12.5, fill: c.text, 'font-family': FAMILY
        }, lines[0], 12.5);
        if (lines.length > 1) {
          drawLine(kg, {
            x: X2 + 10, y: ky + 16, 'font-size': 11, fill: c.text, opacity: .78,
            'font-family': FAMILY
          }, lines[1], 11);
        }
        if (k.mark) {
          el('circle', { cx: X2 + KID_W - 12, cy: ky, r: 3.2, fill: k.mark === 'core' ? '#7d3a66' : k.mark === 'key' ? '#a37b34' : '#4d6b55' }, kg);
        }
        kg.addEventListener('click', () => { location.hash = href; });
      });
    });

    el('text', {
      x: W - 10, y: H - 8, 'text-anchor': 'end', 'font-size': 10,
      fill: '#9d93a5', 'font-family': FAMILY_UI
    }, svg).textContent = '点击任一节点可跳转到该小节 · 节点右侧 p.xx 为课件页码';
  }

  function bez(x1, y1, x2, y2) {
    const dx = Math.max(24, (x2 - x1) * .52);
    return `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
  }

  window.MindMap = { render };
})();
