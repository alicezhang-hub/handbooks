/* ============================================================
   交互实验室 · 基础设施（数学函数 + Canvas 绘图 + UI 控件）
   ============================================================ */
(function () {
  'use strict';
  const LABS = window.LABS = window.LABS || {};

  /* ---------------- 数学 ---------------- */
  const M = {};
  M.lnGamma = function (x) {
    const c = [76.18009172947146, -86.50532032941677, 24.01409824083091,
      -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
    let y = x, tmp = x + 5.5;
    tmp -= (x + 0.5) * Math.log(tmp);
    let ser = 1.000000000190015;
    for (let j = 0; j < 6; j++) ser += c[j] / ++y;
    return -tmp + Math.log(2.5066282746310005 * ser / x);
  };
  M.gamma = x => Math.exp(M.lnGamma(x));
  M.erf = function (x) {
    const s = x < 0 ? -1 : 1; x = Math.abs(x);
    const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741,
      a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
    const t = 1 / (1 + p * x);
    const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
    return s * y;
  };
  M.normalPdf = (x, mu = 0, sd = 1) => Math.exp(-0.5 * ((x - mu) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI));
  M.normalCdf = (x, mu = 0, sd = 1) => 0.5 * (1 + M.erf((x - mu) / (sd * Math.SQRT2)));
  M.normalInv = function (p) { // Acklam 近似
    const a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
    const b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01];
    const c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
    const d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00];
    const pl = 0.02425;
    let q, r;
    if (p < pl) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p > 1 - pl) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    q = p - .5; r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  };
  M.choose = function (n, k) {
    if (k < 0 || k > n) return 0;
    let r = 1;
    for (let i = 1; i <= k; i++) r = r * (n - k + i) / i;
    return r;
  };
  M.binomPmf = (k, n, p) => M.choose(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
  M.binomCdf = (k, n, p) => { let s = 0; for (let i = 0; i <= k; i++) s += M.binomPmf(i, n, p); return s; };
  M.poissonPmf = (k, l) => Math.exp(-l + k * Math.log(l) - M.lnGamma(k + 1));
  M.poissonCdf = (k, l) => { let s = 0; for (let i = 0; i <= k; i++) s += M.poissonPmf(i, l); return s; };
  M.expPdf = (x, th) => x < 0 ? 0 : Math.exp(-x / th) / th;
  M.expCdf = (x, th) => x < 0 ? 0 : 1 - Math.exp(-x / th);
  M.unifPdf = (x, a, b) => (x < a || x > b) ? 0 : 1 / (b - a);
  M.unifCdf = (x, a, b) => x < a ? 0 : x > b ? 1 : (x - a) / (b - a);
  M.geomPmf = (k, p) => Math.pow(1 - p, k - 1) * p;
  M.chi2Pdf = function (x, k) {
    if (x <= 0) return 0;
    return Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.LN2 - M.lnGamma(k / 2));
  };
  M.tPdf = function (x, n) {
    return Math.exp(M.lnGamma((n + 1) / 2) - M.lnGamma(n / 2)) / Math.sqrt(n * Math.PI) * Math.pow(1 + x * x / n, -(n + 1) / 2);
  };
  M.fPdf = function (x, d1, d2) {
    if (x <= 0) return 0;
    return Math.exp(M.lnGamma((d1 + d2) / 2) - M.lnGamma(d1 / 2) - M.lnGamma(d2 / 2) + (d1 / 2) * Math.log(d1 / d2) + (d1 / 2 - 1) * Math.log(x) - ((d1 + d2) / 2) * Math.log(1 + d1 * x / d2));
  };
  M.integrate = function (f, a, b, n = 800) {
    const h = (b - a) / n; let s = 0;
    for (let i = 0; i < n; i++) s += (f(a + i * h) + f(a + (i + 1) * h)) / 2;
    return s * h;
  };
  M.chi2Cdf = (x, k) => x <= 0 ? 0 : M.integrate(t => M.chi2Pdf(t, k), 1e-9, x, 600);
  M.tCdf = (x, n) => M.integrate(t => M.tPdf(t, n), -18, x, 900);
  M.fCdf = (x, d1, d2) => x <= 0 ? 0 : M.integrate(t => M.fPdf(t, d1, d2), 1e-9, x, 800);
  M.mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  M.var = a => { const m = M.mean(a); return a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1); };
  M.sd = a => Math.sqrt(M.var(a));
  M.sum = a => a.reduce((x, y) => x + y, 0);
  M.linspace = (a, b, n) => { const r = []; const h = (b - a) / (n - 1 || 1); for (let i = 0; i < n; i++) r.push(a + i * h); return r; };
  M.rnorm = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  M.rbinom = (n, p) => { let c = 0; for (let i = 0; i < n; i++) if (Math.random() < p) c++; return c; };
  M.hist = function (data, bins, min, max) {
    min = min === undefined ? Math.min.apply(null, data) : min;
    max = max === undefined ? Math.max.apply(null, data) : max;
    const w = (max - min) / bins;
    const counts = new Array(bins).fill(0);
    data.forEach(v => { let i = Math.floor((v - min) / w); if (i === bins) i = bins - 1; if (i >= 0 && i < bins) counts[i]++; });
    return { counts, min, max, w, n: data.length };
  };
  M.sample = function (arr, k) {
    const a = arr.slice(), out = [];
    for (let i = 0; i < k && a.length; i++) out.push(a.splice(Math.floor(Math.random() * a.length), 1)[0]);
    return out;
  };
  M.fmt = (v, d = 3) => {
    if (!isFinite(v)) return '—';
    if (Math.abs(v) >= 1e5 || (Math.abs(v) < 1e-4 && v !== 0)) return v.toExponential(2);
    return Number(v.toFixed(d)).toString();
  };
  window.M = M;
  LABS.M = M;

  /* ---------------- 调色 ---------------- */
  function theme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    return dark ? {
      ink: '#e8e2d6', ink2: '#b3aa9c', ink3: '#857d70', grid: '#35323a', axis: '#4a464f',
      red: '#e0705f', gold: '#d6a94a', blue: '#7aa8d4', green: '#82b08f', purple: '#a99ad6', paper: '#212026'
    } : {
      ink: '#241f18', ink2: '#5b5348', ink3: '#8a8073', grid: '#eee7d8', axis: '#c9bfae',
      red: '#b0392c', gold: '#a8791f', blue: '#1f4e79', green: '#3f6b4f', purple: '#5b4b8a', paper: '#fffdf8'
    };
  }
  LABS.theme = theme;

  /* ---------------- 绘图 ---------------- */
  function niceTicks(min, max, count) {
    if (!(max > min)) { max = min + 1; }
    const span = max - min, step0 = span / count, mag = Math.pow(10, Math.floor(Math.log10(step0)));
    let step = mag;
    const norm = step0 / mag;
    if (norm >= 7.5) step = 10 * mag; else if (norm >= 3.5) step = 5 * mag; else if (norm >= 1.5) step = 2 * mag;
    const lo = Math.floor(min / step) * step, hi = Math.ceil(max / step) * step;
    const ticks = [];
    for (let v = lo; v <= hi + step * 1e-6; v += step) ticks.push(Number(v.toFixed(10)));
    return { ticks, lo, hi, step };
  }

  class Plot {
    constructor(canvas, o) {
      o = o || {};
      this.canvas = canvas;
      this.o = o;
      this.c = theme();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = Math.max(240, canvas.parentElement.clientWidth - (o.padAdj || 0));
      const H = o.h || 270;
      this.W = W; this.H = H;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      this.ctx = canvas.getContext('2d');
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.box = { l: o.l || 48, r: W - (o.r || 14), t: o.t || 16, b: H - (o.b || 34) };
      this.xr = o.xr || [0, 1];
      this.yr = o.yr || [0, 1];
      this.xlabel = o.xlabel || ''; this.ylab = o.ylabel || o.ylabel || '';
    }
    setRange(xr, yr) { this.xr = xr; this.yr = yr; return this; }
    X(v) { const b = this.box; return b.l + (v - this.xr[0]) / (this.xr[1] - this.xr[0]) * (b.r - b.l); }
    Y(v) { const b = this.box; return b.b - (v - this.yr[0]) / (this.yr[1] - this.yr[0]) * (b.b - b.t); }
    clear() {
      const { ctx, W, H } = this;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = this.c.paper === '#212026' ? '#fffdf8' : this.c.paper;
      return this;
    }
    axes(o) {
      o = o || {};
      const { ctx } = this, b = this.box, c = this.c;
      const xt = niceTicks(this.xr[0], this.xr[1], o.nx || 6);
      const yt = niceTicks(this.yr[0], this.yr[1], o.ny || 5);
      this.xr = [xt.lo, xt.hi];
      this.yr = [yt.lo, yt.hi];
      ctx.save();
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      ctx.font = '11px "Microsoft YaHei", sans-serif'; ctx.fillStyle = c.ink3;
      xt.ticks.forEach(v => {
        if (v < this.xr[0] - 1e-9 || v > this.xr[1] + 1e-9) return;
        const x = this.X(v);
        ctx.beginPath(); ctx.moveTo(x, b.t); ctx.lineTo(x, b.b); ctx.stroke();
        if (!o.noX) { ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(fmtTick(v), x, b.b + 5); }
      });
      yt.ticks.forEach(v => {
        if (v < this.yr[0] - 1e-9 || v > this.yr[1] + 1e-9) return;
        const y = this.Y(v);
        ctx.beginPath(); ctx.moveTo(b.l, y); ctx.lineTo(b.r, y); ctx.stroke();
        if (!o.noY) { ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillText(fmtTick(v), b.l - 6, y); }
      });
      ctx.strokeStyle = c.axis; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(b.l, b.t); ctx.lineTo(b.l, b.b); ctx.lineTo(b.r, b.b); ctx.stroke();
      ctx.fillStyle = c.ink3; ctx.font = '11.5px "Microsoft YaHei", sans-serif';
      if (this.xlabel) { ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillText(this.xlabel, b.r, this.H - 2); }
      if (this.ylab) { ctx.save(); ctx.translate(11, b.t + 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'right'; ctx.textBaseline = 'top'; ctx.fillText(this.ylab, 0, 0); ctx.restore(); }
      ctx.restore();
      return this;
    }
    clip() {
      const b = this.box, ctx = this.ctx;
      ctx.beginPath(); ctx.rect(b.l, b.t, b.r - b.l, b.b - b.t); ctx.clip();
      return this;
    }
    line(pts, color, w = 2, dash) {
      const { ctx } = this;
      ctx.save(); this.clip(); ctx.strokeStyle = color || this.c.red; ctx.lineWidth = w;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath();
      pts.forEach((p, i) => { const x = this.X(p[0]), y = this.Y(p[1]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
      ctx.stroke(); ctx.restore(); return this;
    }
    fn(f, color, w, n = 320, dash) {
      const n2 = n || 320;
      const pts = [];
      for (let i = 0; i <= n2; i++) {
        const x = this.xr[0] + (this.xr[1] - this.xr[0]) * i / n2;
        pts.push([x, f(x)]);
      }
      return this.line(pts, color, w, dash);
    }
    area(f, a, b, color, base) {
      const { ctx } = this, c = this.c;
      const y0 = this.Y(base === undefined ? this.yr[0] : base);
      const n = 200;
      ctx.save(); this.clip(); ctx.fillStyle = color || 'rgba(176,57,44,.18)';
      ctx.beginPath(); ctx.moveTo(this.X(a), y0);
      for (let i = 0; i <= n; i++) {
        const x = a + (b - a) * i / n;
        ctx.lineTo(this.X(x), this.Y(f(x)));
      }
      ctx.lineTo(this.X(b), y0); ctx.closePath(); ctx.fill(); ctx.restore();
      return this;
    }
    bars(cx, w, h, color, stroke) {
      const { ctx } = this, c = this.c;
      cx.forEach((x, i) => {
        const px = this.X(x), pw = Math.abs(this.X(x + w / 2) - this.X(x - w / 2));
        const y0 = this.Y(0), y1 = this.Y(h[i]);
        ctx.save(); this.clip(); ctx.fillStyle = color || 'rgba(31,78,121,.55)';
        ctx.fillRect(px - pw / 2, y1, pw, y0 - y1);
        if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.strokeRect(px - pw / 2, y1, pw, y0 - y1); }
        ctx.restore();
      });
      return this;
    }
    dots(pts, color, r = 2.4) {
      const { ctx } = this;
      ctx.save(); this.clip(); ctx.fillStyle = color || this.c.red;
      pts.forEach(p => { ctx.beginPath(); ctx.arc(this.X(p[0]), this.Y(p[1]), r, 0, 7); ctx.fill(); });
      ctx.restore(); return this;
    }
    vline(x, color, dash = [4, 4], label) {
      const { ctx, box } = this;
      ctx.save(); this.clip(); ctx.strokeStyle = color || this.c.ink3; ctx.lineWidth = 1;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(this.X(x), box.t); ctx.lineTo(this.X(x), box.b); ctx.stroke();
      if (label) {
        ctx.setLineDash([]); ctx.fillStyle = color || this.c.ink3; ctx.font = '11px "Microsoft YaHei"';
        ctx.textAlign = this.X(x) > (box.l + box.r) / 2 ? 'right' : 'left'; ctx.textBaseline = 'top';
        ctx.fillText(label, this.X(x) + (ctx.textAlign === 'right' ? -4 : 4), box.t + 2);
      }
      ctx.restore(); return this;
    }
    hline(y, color, dash) {
      const { ctx, box } = this;
      ctx.save(); this.clip(); ctx.strokeStyle = color || this.c.ink3; ctx.lineWidth = 1;
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(box.l, this.Y(y)); ctx.lineTo(box.r, this.Y(y)); ctx.stroke();
      ctx.restore(); return this;
    }
    label(x, y, text, color, align = 'left', size = 11.5) {
      const { ctx } = this;
      ctx.save(); ctx.fillStyle = color || this.c.ink2; ctx.font = size + 'px "Microsoft YaHei"';
      ctx.textAlign = align; ctx.textBaseline = 'middle';
      ctx.fillText(text, x, y); ctx.restore(); return this;
    }
    legend(items) {
      const { ctx, box } = this;
      ctx.save(); ctx.font = '11px "Microsoft YaHei"'; ctx.textBaseline = 'middle';
      let x = box.l + 6, y = box.t + 9;
      items.forEach(it => {
        ctx.fillStyle = it[1]; ctx.fillRect(x, y - 3, 10, 6);
        ctx.fillStyle = this.c.ink2; ctx.textAlign = 'left'; ctx.fillText(it[0], x + 14, y);
        x += ctx.measureText(it[0]).width + 34;
      });
      ctx.restore(); return this;
    }
    textCenter(text, color, size) {
      const { ctx, box } = this;
      ctx.save(); ctx.fillStyle = color || this.c.ink3; ctx.font = (size || 12) + 'px "Microsoft YaHei"';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, (box.l + box.r) / 2, (box.t + box.b) / 2); ctx.restore(); return this;
    }
  }
  function fmtTick(v) {
    if (v === 0) return '0';
    const a = Math.abs(v);
    if (a >= 1000) return (v / 1000).toFixed(a >= 10000 ? 0 : 1) + 'k';
    if (a < 0.01) return v.toExponential(0).replace('e-', 'e-');
    if (a < 1) return Number(v.toFixed(2)).toString();
    return Number(v.toFixed(1)).toString();
  }
  LABS.Plot = Plot;

  /* ---------------- UI 控件 ---------------- */
  const UI = {};
  UI.ctrl = function (label, inner, hint) {
    return `<div class="ctrl"><label>${label}${hint ? `<span class="mini">${hint}</span>` : ''}</label>${inner}</div>`;
  };
  UI.slider = function (id, label, min, max, val, step, unit) {
    return `<div class="ctrl"><label>${label}<b id="${id}v">${val}${unit || ''}</b></label>
      <input type="range" id="${id}" min="${min}" max="${max}" value="${val}" step="${step || 1}" data-unit="${unit || ''}"></div>`;
  };
  UI.select = function (id, label, opts, val) {
    return `<div class="ctrl"><label>${label}</label><select id="${id}">${opts.map(o => {
      const v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o;
      return `<option value="${v}"${v == val ? ' selected' : ''}>${t}</option>`;
    }).join('')}</select></div>`;
  };
  UI.buttons = function (arr) {
    return `<div class="btns">${arr.map(b => `<button${b.cls ? ' class="' + b.cls + '"' : ''} data-b="${b.id}">${b.t}</button>`).join('')}</div>`;
  };
  UI.layout = function (canvasHtml, ctrls, wide) {
    return `<div class="lab-grid${wide ? ' wide' : ''}"><div>${canvasHtml}</div>${wide ? '' : `<div class="ctrls">${ctrls}</div>`}</div>${wide ? `<div class="ctrls" style="flex-direction:row;flex-wrap:wrap;gap:14px;margin-top:10px">${ctrls}</div>` : ''}`;
  };
  LABS.UI = UI;

  /* ---------------- 通用：滑杆联动 ---------------- */
  LABS.bind = function (root, ids, fn) {
    ids.forEach(id => {
      const el = root.querySelector('#' + id);
      if (!el) return;
      const upd = () => {
        const out = root.querySelector('#' + id + 'v');
        if (out && el.type === 'range') out.textContent = el.value + (el.dataset.unit || '');
        fn(id, el.value);
      };
      el.addEventListener('input', upd);
      el.addEventListener('change', upd);
    });
  };
  /* 重绘总线 */
  const resizeFns = [];
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => resizeFns.forEach(f => { try { f(); } catch (e) { } }), 160); });
  LABS.onResize = fn => resizeFns.push(fn);

  LABS.debounce = (fn, ms) => {
    let t; return function () { const a = arguments, s = this; clearTimeout(t); t = setTimeout(() => fn.apply(s, a), ms || 100); };
  };
  LABS.hist = function (data, bins, min, max) {
    min = min === undefined ? Math.min.apply(null, data) : min;
    max = max === undefined ? Math.max.apply(null, data) : max;
    const w = (max - min) / bins;
    const counts = new Array(bins).fill(0);
    data.forEach(v => { let i = Math.floor((v - min) / w); if (i === bins) i = bins - 1; if (i >= 0 && i < bins) counts[i]++; });
    return { counts, min, max, w, n: data.length };
  };
})();
