/* ============================================================
   思维导图生成器（SVG，节点可点击 → 对应小节）
   数据来源：章节对象的 map 字段
   [{ t:'随机试验', s:'1.1', kids:['三条特征','样本空间'] }]
   ============================================================ */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  function palette() {
    const dark = document.documentElement.dataset.theme === 'dark';
    return dark ? {
      root: { fill: '#8f2b21', stroke: '#b0392c', text: '#fff' },
      branch: { fill: '#3a3122', stroke: '#5c4b2c', text: '#f0dfb0' },
      kid: { fill: '#26242c', stroke: '#3d3a46', text: '#e2dbcf' },
      kid2: { fill: '#1e2c3a', stroke: '#334a60', text: '#a8c6e4' },
      kid3: { fill: '#1f2e24', stroke: '#35503c', text: '#a5c9ae' }
    } : {
      root: { fill: '#b0392c', stroke: '#8f2b21', text: '#fff' },
      branch: { fill: '#fbf1d8', stroke: '#dcbf82', text: '#6b4b12' },
      kid: { fill: '#fffdf8', stroke: '#ded5c2', text: '#3c362c' },
      kid2: { fill: '#eef3f8', stroke: '#c3d3e4', text: '#274a6b' },
      kid3: { fill: '#eef4ee', stroke: '#c8dbc9', text: '#33553d' }
    };
  }

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function textWidth(s, size) {
    let w = 0;
    for (const ch of s) {
      if (/[\u4e00-\u9fa5（），。、：；！？·—…“”《》]/.test(ch)) w += size * 1.02;
      else if (/[A-Z]/.test(ch)) w += size * 0.68;
      else if (/[a-z0-9]/.test(ch)) w += size * 0.56;
      else w += size * 0.42;
    }
    return w;
  }

  function wrap(s, size, maxW) {
    const lines = []; let cur = '';
    for (const ch of s) {
      if (textWidth(cur + ch, size) > maxW && cur) { lines.push(cur); cur = ch; }
      else cur += ch;
    }
    if (cur) lines.push(cur);
    return lines.length ? lines : [''];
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

    // 背景装饰
    el('rect', { x: 0, y: 0, width: W, height: H, fill: 'transparent' }, svg);

    /* ---- 根节点 ---- */
    const rootLines = wrap(rootTitle, 16, ROOT_W - 28);
    const rootH = Math.max(56, rootLines.length * 25 + 26);
    const rg = el('g', { class: 'mm-node', 'data-href': '#/' + chapter.id }, svg);
    el('rect', {
      x: X0, y: rootY - rootH / 2, width: ROOT_W, height: rootH, rx: 12,
      fill: COL.root.fill, stroke: COL.root.stroke, 'stroke-width': 1.4
    }, rg);
    rootLines.forEach((ln, i) => {
      el('text', {
        x: X0 + ROOT_W / 2, y: rootY - (rootLines.length - 1) * 12.5 + i * 25 + 5.5,
        'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700, fill: COL.root.text,
        'font-family': 'Microsoft YaHei, PingFang SC, sans-serif', 'letter-spacing': .5
      }, rg).textContent = ln;
    });
    rg.addEventListener('click', () => { location.hash = '#/' + chapter.id; });

    /* ---- 分支 + 子节点 ---- */
    layout.forEach((L, bi) => {
      const m = L.m;
      const href = '#/' + chapter.id + (m.s ? '/s' + m.s : '');

      // 连线（根 → 分支）
      const bx = X1, by = L.y;
      const path = el('path', {
        d: bez(X0 + ROOT_W, rootY, bx, by), fill: 'none',
        stroke: 'rgba(176,57,44,.38)', 'stroke-width': 1.7
      }, svg);

      const bg = el('g', { class: 'mm-node', 'data-href': href }, svg);
      const titleLines = wrap(m.t, 14, BR_W - (m.p ? 44 : 22));
      const bh = Math.max(BR_MIN, titleLines.length * 20 + 16);
      el('rect', {
        x: bx, y: by - bh / 2, width: BR_W, height: bh, rx: 9,
        fill: COL.branch.fill, stroke: COL.branch.stroke, 'stroke-width': 1.2
      }, bg);
      titleLines.forEach((ln, i) => {
        el('text', {
          x: bx + 13, y: by - (titleLines.length - 1) * 10 + i * 20 + 5,
          'font-size': 14, 'font-weight': 600, fill: COL.branch.text,
          'font-family': 'Microsoft YaHei, PingFang SC, sans-serif'
        }, bg).textContent = ln;
      });
      if (m.p) {
        el('text', {
          x: bx + BR_W - 10, y: by + 5, 'text-anchor': 'end', 'font-size': 10.5,
          fill: '#9b7a3a', 'font-family': 'Consolas, monospace'
        }, bg).textContent = 'p.' + m.p;
      }
      bg.addEventListener('click', () => { location.hash = href; });

      // 子节点
      L.kids.forEach((k, ki) => {
        const ky = L.top + 6 + KID_H / 2 + ki * (KID_H + KID_GAP);
        el('path', {
          d: bez(bx + BR_W, by, X2, ky), fill: 'none',
          stroke: 'rgba(120,100,60,.28)', 'stroke-width': 1.2,
          'stroke-dasharray': '3 3'
        }, svg);
        const c = (k.tone === 2) ? COL.kid2 : (k.tone === 3) ? COL.kid3 : COL.kid;
        const kg = el('g', { class: 'mm-node', 'data-href': href }, svg);
        el('rect', {
          x: X2, y: ky - KID_H / 2, width: KID_W, height: KID_H, rx: 7,
          fill: c.fill, stroke: c.stroke, 'stroke-width': 1
        }, kg);
        const lines = wrap(k.t, 12.5, KID_W - 20);
        el('text', {
          x: X2 + 10, y: ky + 4.4 - (lines.length - 1) * 7,
          'font-size': 12.5, fill: c.text, 'font-family': 'Microsoft YaHei, PingFang SC, sans-serif'
        }, kg).textContent = lines[0];
        if (lines.length > 1) {
          el('text', {
            x: X2 + 10, y: ky + 16, 'font-size': 11, fill: c.text, opacity: .72,
            'font-family': 'Microsoft YaHei, PingFang SC, sans-serif'
          }, kg).textContent = lines[1];
        }
        if (k.mark) {
          el('circle', { cx: X2 + KID_W - 12, cy: ky, r: 3.2, fill: k.mark === 'core' ? '#b0392c' : k.mark === 'key' ? '#a8791f' : '#3f6b4f' }, kg);
        }
        kg.addEventListener('click', () => { location.hash = href; });
      });
    });

    // 底部提示
    el('text', {
      x: W - 10, y: H - 8, 'text-anchor': 'end', 'font-size': 10,
      fill: '#a59a88', 'font-family': 'Microsoft YaHei, sans-serif'
    }, svg).textContent = '点击任一节点可跳转到该小节 · 节点右侧 p.xx 为教材页码';
  }

  function bez(x1, y1, x2, y2) {
    const dx = Math.max(24, (x2 - x1) * .52);
    return `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
  }

  window.MindMap = { render };
})();
