/* ============================================================
   交互实验室 · C 组
   sample 抽样分布 / ci 置信区间 / mle 极大似然
   hist 直方图与箱线图 / corr 相关系数
   ============================================================ */
(function () {
  'use strict';
  const LABS = window.LABS, M = window.M, UI = LABS.UI, Plot = LABS.Plot;

  function quantile(cdf, target, lo, hi) {
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      if (cdf(mid) < target) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }
  LABS.quantile = quantile;

  /* =========================================================
     1. 抽样分布（χ² / t / F）与分位点
     ========================================================= */
  LABS.sample = function (root, cfg) {
    let kind = 'chi2', n = 10, d1 = 5, d2 = 10, alpha = .05;
    root.innerHTML = `<div class="lab-grid">
      <div><canvas id="spc"></canvas><div class="readout" id="spr"></div>
      <div class="note">观察要点：三个分布都随自由度变化形状；χ²、F 只在 (0, +∞) 上取值，t 关于 0 对称且 n → ∞ 时趋于 N(0,1)。粉色面积 = 上 α 分位点右尾概率，紫线即分位点。</div></div>
      <div class="ctrls" id="spctrl"></div></div>`;
    function ctrls() {
      let h = UI.select('spk', '分布', [['chi2', 'χ²(n)'], ['t', 't(n)'], ['f', 'F(d₁,d₂)']], kind);
      if (kind === 'chi2') h += UI.slider('spn', '自由度 n', 1, 30, n, 1);
      if (kind === 't') h += UI.slider('spn', '自由度 n', 1, 40, n, 1);
      if (kind === 'f') {
        h += UI.slider('spd1', '分子自由度 d₁', 2, 30, d1, 1);
        h += UI.slider('spd2', '分母自由度 d₂', 2, 40, d2, 1);
      }
      h += UI.slider('spa', '上侧 α', .01, .5, alpha, .01);
      const box = root.querySelector('#spctrl'); box.innerHTML = h;
      box.querySelector('#spk').onchange = e => { kind = e.target.value; ctrls(); draw(); };
      ['spn', 'spd1', 'spd2', 'spa'].forEach(id => {
        const el = box.querySelector('#' + id); if (!el) return;
        el.oninput = () => {
          const v = +el.value;
          if (id === 'spn') n = v; if (id === 'spd1') d1 = v; if (id === 'spd2') d2 = v; if (id === 'spa') alpha = v;
          draw();
        };
      });
    }
    function pdf(x) { return kind === 'chi2' ? M.chi2Pdf(x, n) : kind === 't' ? M.tPdf(x, n) : M.fPdf(x, d1, d2); }
    function cdf(x) { return kind === 'chi2' ? M.chi2Cdf(x, n) : kind === 't' ? M.tCdf(x, n) : M.fCdf(x, d1, d2); }
    function draw() {
      const isT = kind === 't';
      const xmax = kind === 'chi2' ? Math.max(8, n * 2.2) : kind === 't' ? 5 : Math.max(4, d1 * 1.5);
      const xmin = isT ? -xmax : 0;
      const pl = new Plot(root.querySelector('#spc'), { h: 280, xr: [xmin, xmax], yr: [0, .5], xlabel: 'x', ylabel: '密度' });
      let ymax = 0;
      for (let i = 0; i <= 300; i++) { const x = xmin + (xmax - xmin) * i / 300; const v = pdf(x); if (isFinite(v)) ymax = Math.max(ymax, v); }
      pl.yr = [0, ymax * 1.22 || 1];
      pl.axes({ nx: 7, ny: 4 });
      const q = quantile(cdf, 1 - alpha, xmin, xmax);
      pl.area(pdf, q, xmax, 'rgba(242,153,169,.5)');
      pl.fn(pdf, pl.c.blue, 2.2);
      pl.vline(q, pl.c.purple, [5, 4], '分位点 = ' + M.fmt(q, 3));
      pl.label(pl.X(q) + 4, pl.box.t + 42, 'P(X ≥ ' + M.fmt(q, 3) + ') = ' + alpha, pl.c.purple, 'left', 11);
      const mean = kind === 'chi2' ? n : isT ? 0 : (d2 > 2 ? d2 / (d2 - 2) : NaN);
      const va = kind === 'chi2' ? 2 * n : isT ? (n > 2 ? n / (n - 2) : NaN) : (d2 > 4 ? 2 * d2 * d2 * (d1 + d2 - 2) / (d1 * (d2 - 2) ** 2 * (d2 - 4)) : NaN);
      root.querySelector('#spr').innerHTML =
        `<div class="row"><span>上 α = ${alpha} 分位点</span><b>${M.fmt(q, 4)}</b></div>
         <div class="row"><span>E(X)</span><b>${isFinite(mean) ? M.fmt(mean, 3) : '不存在'}</b></div>
         <div class="row"><span>D(X)</span><b>${isFinite(va) ? M.fmt(va, 3) : '不存在'}</b></div>
         <div class="row"><span>分位点关系</span><b>${kind === 'chi2' ? 'χ²_{1−α/2} < χ²_{α/2}' : isT ? 't_{1−α}(n) = −t_α(n)' : 'F_{1−α}(d₁,d₂)=1/F_α(d₂,d₁)'}</b></div>`;
    }
    ctrls(); draw();
    LABS.onResize(LABS.debounce(draw, 120));
  };

  /* =========================================================
     2. 置信区间：重复抽样的覆盖率
     ========================================================= */
  LABS.ci = function (root, cfg) {
    let conf = .95, n = 16, known = true, reps = 100, data = [];
    root.innerHTML = `<div class="lab-grid">
      <div><canvas id="cic"></canvas><div class="readout" id="cir"></div>
      <div class="note">观察要点：真值 μ 固定不动，样本在变，所以每次算出的区间都不同。约 100(1−α)% 的区间会「套住」μ。置信度说的是「方法」的可靠性，不是「这一个区间」包含 μ 的概率。</div></div>
      <div class="ctrls" id="cictrl"></div></div>`;
    function ctrls() {
      let h = UI.select('ciconf', '置信度 1−α', [['0.9', '90%'], ['0.95', '95%'], ['0.99', '99%']], String(conf));
      h += UI.slider('cin', '样本容量 n', 4, 60, n, 1);
      h += UI.select('ciok', 'σ 是否已知', [['1', '已知 σ = 15'], ['0', '未知 σ（用 t）']], known ? '1' : '0');
      h += UI.buttons([{ id: 'cires', t: '重新抽样', cls: 'pri' }]);
      const box = root.querySelector('#cictrl'); box.innerHTML = h;
      box.querySelector('#ciconf').onchange = e => { conf = +e.target.value; gen(); draw(); };
      box.querySelector('#cin').oninput = e => { n = +e.target.value; box.querySelector('#cinv').textContent = n; gen(); draw(); };
      box.querySelector('#ciok').onchange = e => { known = e.target.value === '1'; gen(); draw(); };
      box.querySelector('[data-b="cires"]').onclick = () => { gen(); draw(); };
    }
    const MU = 100, SIG = 15;
    function gen() {
      data = [];
      const alpha = 1 - conf;
      const z = M.normalInv(1 - alpha / 2);
      const tq = known ? 0 : quantile(x => M.tCdf(x, n - 1), 1 - alpha / 2, -12, 12);
      for (let i = 0; i < reps; i++) {
        const xs = [];
        for (let j = 0; j < n; j++) xs.push(MU + SIG * M.rnorm());
        const xb = M.mean(xs), s = M.sd(xs);
        const half = known ? z * SIG / Math.sqrt(n) : tq * s / Math.sqrt(n);
        data.push({ xb, lo: xb - half, hi: xb + half, hit: Math.abs(xb - MU) <= half });
      }
    }
    function draw() {
      const canvas = root.querySelector('#cic');
      const W = Math.max(320, canvas.parentElement.clientWidth);
      const H = 56 + reps * 5.4;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const c = LABS.theme(); ctx.clearRect(0, 0, W, H);
      const padL = 50, padR = 20, padT = 26, padB = 12;
      const lo = Math.min(...data.map(d => d.lo)) - 1, hi = Math.max(...data.map(d => d.hi)) + 1;
      const X = v => padL + (v - lo) / (hi - lo) * (W - padL - padR);
      const rowH = (H - padT - padB) / reps;
      // 真值
      ctx.strokeStyle = c.green; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(X(MU), padT - 8); ctx.lineTo(X(MU), H - padB); ctx.stroke();
      ctx.fillStyle = c.green; ctx.font = '11.5px "Microsoft YaHei"'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText('真值 μ = ' + MU, X(MU), padT - 10);
      // 区间
      data.forEach((d, i) => {
        const y = padT + i * rowH + rowH / 2;
        ctx.strokeStyle = d.hit ? 'rgba(31,78,121,.55)' : c.red;
        ctx.lineWidth = d.hit ? 1.8 : 2.4;
        ctx.beginPath(); ctx.moveTo(X(d.lo), y); ctx.lineTo(X(d.hi), y); ctx.stroke();
        ctx.beginPath(); ctx.arc(X(d.xb), y, 1.7, 0, 7); ctx.fillStyle = d.hit ? 'rgba(31,78,121,.8)' : c.red; ctx.fill();
      });
      // 轴
      ctx.strokeStyle = c.axis; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(padL, H - padB); ctx.lineTo(W - padR, H - padB); ctx.stroke();
      ctx.fillStyle = c.ink3; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (let v = Math.ceil(lo / 5) * 5; v <= hi; v += 5) ctx.fillText(v, X(v), H - padB + 2);
      const hits = data.filter(d => d.hit).length;
      const avgLen = M.mean(data.map(d => d.hi - d.lo));
      root.querySelector('#cir').innerHTML =
        `<div class="row"><span>覆盖率（套住 μ 的区间数 / 总数）</span><b>${hits}/${reps} = ${(hits / reps * 100).toFixed(1)}%</b></div>
         <div class="row"><span>理论置信度 1−α</span><b>${(conf * 100).toFixed(0)}%</b></div>
         <div class="row"><span>平均区间长度</span><b>${M.fmt(avgLen, 2)}</b></div>
         <div class="row"><span>枢轴量</span><b>${known ? '(X̄−μ)/(σ/√n) ~ N(0,1)' : '(X̄−μ)/(S/√n) ~ t(n−1)'}</b></div>`;
    }
    gen(); ctrls(); draw();
    LABS.onResize(LABS.debounce(() => { draw(); }, 140));
  };

  /* =========================================================
     3. 极大似然估计
     ========================================================= */
  LABS.mle = function (root, cfg) {
    let model = 'bern', k = 14, nn = 20, dataPois = [], dataNorm = [];
    root.innerHTML = `<div class="lab-grid">
      <div><canvas id="mlec"></canvas><div class="readout" id="mler"></div>
      <div class="note">观察要点：把样本看作已发生的事实，选择让「这件事出现的概率最大」的参数。曲线是对数似然函数 ℓ(θ)，最高点就是最大似然估计 θ̂。换一组样本，曲线的峰位会随之移动。</div></div>
      <div class="ctrls" id="mlectrl"></div></div>`;
    function genData() {
      dataPois = []; for (let i = 0; i < 12; i++) { let l = M.poissonPmf, kk = 0, L = Math.exp(-3), p = 1; do { kk++; p *= Math.random(); } while (p > L); dataPois.push(kk - 1); }
      dataNorm = []; for (let i = 0; i < 10; i++) dataNorm.push(5 + 2 * M.rnorm());
    }
    function ctrls() {
      let h = UI.select('mlm', '模型', [['bern', '0-1 / 伯努利 p'], ['pois', '泊松 π(λ)'], ['norm', '正态 N(μ,2²)']], model);
      if (model === 'bern') h += UI.slider('mlk', '20 次试验中成功次数 k', 0, 20, k, 1);
      if (model === 'bern') h += `<div class="mini">样本：${'1 '.repeat(k)}${'0 '.repeat(20 - k)}</div>`;
      if (model !== 'bern') h += UI.buttons([{ id: 'mlres', t: '重新抽样', cls: 'pri' }]);
      const box = root.querySelector('#mlectrl'); box.innerHTML = h;
      box.querySelector('#mlm').onchange = e => { model = e.target.value; ctrls(); draw(); };
      const ke = box.querySelector('#mlk');
      if (ke) ke.oninput = () => { k = +ke.value; ctrls(); draw(); };
      const rb = box.querySelector('[data-b="mlres"]');
      if (rb) rb.onclick = () => { genData(); draw(); };
    }
    function draw() {
      const canvas = root.querySelector('#mlec');
      let th, thmin, thmax, L, mle, dataStr, formula;
      if (model === 'bern') {
        thmin = .01; thmax = .99; mle = k / nn;
        L = p => k * Math.log(p) + (nn - k) * Math.log(1 - p);
        dataStr = `n=20，成功 ${k} 次`;
        formula = 'L(p)=p^k(1−p)^(n−k)，p̂=k/n';
      } else if (model === 'pois') {
        const xs = dataPois, sum = M.sum(xs), nb = xs.length;
        thmin = .2; thmax = 8; mle = sum / nb;
        L = l => sum * Math.log(l) - nb * l;
        dataStr = `样本(${nb}个)：${xs.join(', ')}`;
        formula = 'L(λ)=λ^(Σxᵢ)e^(−nλ)/Πxᵢ!，λ̂=X̄';
      } else {
        const xs = dataNorm, nb = xs.length, sum = M.sum(xs);
        thmin = 2; thmax = 8; mle = sum / nb;
        L = mu => -M.sum(xs.map(x => (x - mu) * (x - mu))) / (2 * 4);
        dataStr = `样本(${nb}个)：${xs.map(v => v.toFixed(1)).join(', ')}`;
        formula = 'L(μ)=Π(1/√(2π)2)e^(−(xᵢ−μ)²/8)，μ̂=X̄';
      }
      const grid = [], vals = [];
      for (let i = 0; i <= 200; i++) {
        const t = thmin + (thmax - thmin) * i / 200;
        grid.push(t); vals.push(L(t));
      }
      const fin = vals.filter(isFinite);
      const vmax = Math.max(...fin), vmin = Math.min(...fin);
      const pl = new Plot(canvas, { h: 280, l: 64, xr: [thmin, thmax], yr: [vmin - (vmax - vmin) * .15 - .5, vmax + .3], xlabel: 'θ', ylabel: '对数似然 ℓ(θ)' });
      pl.axes({ nx: 6, ny: 4 });
      const pts = grid.map((t, i) => [t, isFinite(vals[i]) ? vals[i] : NaN]).filter(p => isFinite(p[1]));
      pl.line(pts, pl.c.blue, 2.2);
      pl.vline(mle, pl.c.red, [5, 4], 'θ̂ = ' + M.fmt(mle, 3));
      pl.dots([[mle, L(mle)]], pl.c.red, 4);
      pl.label(pl.X(mle) + 6, pl.Y(L(mle)) - 11, '最大值', pl.c.red);
      root.querySelector('#mler').innerHTML =
        `<div class="row"><span>样本</span><b>${dataStr}</b></div>
         <div class="row"><span>最大似然估计 θ̂</span><b>${M.fmt(mle, 4)}</b></div>
         <div class="row"><span>似然函数</span><b style="font-size:11px">${formula}</b></div>`;
    }
    genData(); ctrls(); draw();
    LABS.onResize(LABS.debounce(draw, 120));
  };

  /* =========================================================
     4. 直方图与箱线图
     ========================================================= */
  LABS.histbox = function (root, cfg) {
    let shape = 'norm', n = 200, bins = 12, data = [];
    root.innerHTML = `<div class="lab-grid wide"><div>
      <canvas id="hhc"></canvas>
      <canvas id="hhb" style="margin-top:6px"></canvas>
      <div class="readout" id="hhr" style="margin-top:8px"></div>
      <div class="note">观察要点：直方图的形状随组距变化，所以组距要选得合适；箱线图用「五数概括」压缩分布，箱体是中间 50%，胡须外 1.5 倍 IQR 之外的点被标为异常值。</div>
    </div></div>
    <div class="ctrls" style="flex-direction:row;flex-wrap:wrap;gap:14px;margin-top:8px" id="hhctrl"></div>`;
    const ctrl = root.querySelector('#hhctrl');
    ctrl.innerHTML = UI.select('hhs', '数据分布', [['norm', '正态（对称）'], ['skew', '右偏（指数）'], ['bim', '双峰混合']], 'norm') +
      UI.slider('hhn', '样本量', 50, 800, 200, 50) +
      UI.slider('hhbins', '组数', 5, 30, 12, 1) +
      `<button class="tbtn" data-b="hhres" style="align-self:flex-end">重新抽样</button>`;
    function gen() {
      data = [];
      for (let i = 0; i < n; i++) {
        if (shape === 'norm') data.push(70 + 10 * M.rnorm());
        else if (shape === 'skew') data.push(20 + 15 * (-Math.log(1 - Math.random())));
        else data.push((Math.random() < .5 ? 55 : 85) + 6 * M.rnorm());
      }
    }
    function quart(a) {
      const s = a.slice().sort((x, y) => x - y);
      const q = p => { const h = (s.length - 1) * p, i = Math.floor(h); return s[i] + (h - i) * (s[i + 1] - s[i] || 0); };
      return { q1: q(.25), q2: q(.5), q3: q(.75), lo: s[0], hi: s[s.length - 1] };
    }
    function draw() {
      const pl = new Plot(root.querySelector('#hhc'), { h: 250, xr: [Math.min(...data) - 2, Math.max(...data) + 2], yr: [0, .2], xlabel: 'x', ylabel: '频率密度' });
      const h = M.hist(data, bins);
      const dens = h.counts.map(c => c / (data.length * h.w));
      let dm = Math.max(...dens);
      pl.yr = [0, dm * 1.25]; pl.axes({ nx: 7, ny: 4 });
      pl.bars(dens.map((_, i) => h.min + h.w * (i + .5)), h.w * .96, dens, 'rgba(31,78,121,.5)', 'rgba(31,78,121,.85)');
      pl.legend([['组距 = ' + M.fmt(h.w, 2) + '，组数 = ' + bins, 'rgba(31,78,121,.6)']]);
      const q = quart(data);
      const iqr = q.q3 - q.q1;
      const loW = Math.max(q.lo, q.q1 - 1.5 * iqr), hiW = Math.min(q.hi, q.q3 + 1.5 * iqr);
      const outliers = data.filter(v => v < loW || v > hiW);

      // 箱线图
      const c2 = root.querySelector('#hhb');
      const pl2 = new Plot(c2, { h: 110, l: 48, xr: pl.xr, yr: [0, 1], xlabel: '', ylabel: '', b: 30, t: 8 });
      pl2.axes({ nx: 7, ny: 1 });
      const y = pl2.Y(.5), hh = 26;
      const cx = v => pl2.X(v);
      pl2.ctx.strokeStyle = pl2.c.ink2; pl2.ctx.lineWidth = 1.4;
      pl2.ctx.beginPath(); pl2.ctx.moveTo(cx(loW), y); pl2.ctx.lineTo(cx(q.q1), y); pl2.ctx.stroke();
      pl2.ctx.beginPath(); pl2.ctx.moveTo(cx(q.q3), y); pl2.ctx.lineTo(cx(hiW), y); pl2.ctx.stroke();
      [loW, hiW].forEach(v => { pl2.ctx.beginPath(); pl2.ctx.moveTo(cx(v), y - 8); pl2.ctx.lineTo(cx(v), y + 8); pl2.ctx.stroke(); });
      pl2.ctx.fillStyle = 'rgba(31,78,121,.18)'; pl2.ctx.strokeStyle = pl2.c.blue; pl2.ctx.lineWidth = 1.6;
      pl2.ctx.fillRect(cx(q.q1), y - hh / 2, cx(q.q3) - cx(q.q1), hh);
      pl2.ctx.strokeRect(cx(q.q1), y - hh / 2, cx(q.q3) - cx(q.q1), hh);
      pl2.ctx.beginPath(); pl2.ctx.moveTo(cx(q.q2), y - hh / 2); pl2.ctx.lineTo(cx(q.q2), y + hh / 2); pl2.ctx.strokeStyle = pl2.c.red; pl2.ctx.lineWidth = 2.2; pl2.ctx.stroke();
      outliers.forEach(v => {
        pl2.ctx.beginPath(); pl2.ctx.arc(cx(v), y, 2.8, 0, 7);
        pl2.ctx.fillStyle = pl2.c.red; pl2.ctx.fill();
      });
      pl2.label(pl2.box.r - 4, pl2.box.t + 9, `Q1=${M.fmt(q.q1, 1)}  中位数=${M.fmt(q.q2, 1)}  Q3=${M.fmt(q.q3, 1)}  IQR=${M.fmt(iqr, 1)}`, pl2.c.ink2, 'right');

      root.querySelector('#hhr').innerHTML =
        `<div class="row"><span>样本均值 / 中位数</span><b>${M.fmt(M.mean(data), 2)} / ${M.fmt(q.q2, 2)}</b></div>
         <div class="row"><span>标准差 / IQR</span><b>${M.fmt(M.sd(data), 2)} / ${M.fmt(iqr, 2)}</b></div>
         <div class="row"><span>异常值个数（1.5 IQR 规则）</span><b>${outliers.length}</b></div>
         <div class="row"><span>极差</span><b>${M.fmt(q.hi - q.lo, 2)}</b></div>`;
    }
    root.querySelector('#hhs').onchange = e => { shape = e.target.value; gen(); draw(); };
    root.querySelector('#hhn').oninput = e => { n = +e.target.value; root.querySelector('#hhnv').textContent = n; gen(); draw(); };
    root.querySelector('#hhbins').oninput = e => { bins = +e.target.value; root.querySelector('#hhbinsv').textContent = bins; draw(); };
    root.querySelector('[data-b="hhres"]').onclick = () => { gen(); draw(); };
    gen(); draw();
    LABS.onResize(LABS.debounce(draw, 140));
  };

  /* =========================================================
     5. 相关系数：线性相关 ≠ 相关（依赖）
     ========================================================= */
  LABS.corr = function (root, cfg) {
    let rho = .7, mode = 'linear', n = 160, pts = [];
    root.innerHTML = `<div class="lab-grid">
      <div><canvas id="crc"></canvas><div class="readout" id="crr"></div>
      <div class="note">观察要点：相关系数只度量「线性」关系。二次关系（右图）中 ρ≈0，但 X 与 Y 明显不独立——不相关不等于独立。切换关系类型，比较 ρ 的变化。</div></div>
      <div class="ctrls">
        ${UI.select('crm', '关系类型', [['linear', '线性 Y = ρX + 噪声'], ['quad', '二次 Y = X² + 噪声'], ['sine', '正弦 Y = sin(2X) + 噪声']], 'linear')}
        ${UI.slider('crr2', 'ρ / 噪声水平', -.95, .95, .7, .05)}
        ${UI.slider('crn', '样本量', 30, 400, 160, 10)}
        ${UI.buttons([{ id: 'crres', t: '重新抽样', cls: 'pri' }])}
      </div></div>`;
    function gen() {
      pts = [];
      for (let i = 0; i < n; i++) {
        const x = 3 * M.rnorm();
        let y;
        if (mode === 'linear') y = rho * x + Math.sqrt(Math.max(0, 1 - rho * rho)) * 3 * M.rnorm();
        else if (mode === 'quad') y = (x * x) / 3 - 1 + (1 - Math.abs(rho)) * 2 * M.rnorm();
        else y = 2 * Math.sin(1.2 * x) + (1 - Math.abs(rho)) * 2 * M.rnorm();
        pts.push([x, y]);
      }
    }
    function draw() {
      let x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0]));
      let y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
      const px = (x1 - x0) * .08, py = (y1 - y0) * .08;
      const pl = new Plot(root.querySelector('#crc'), { h: 300, xr: [x0 - px, x1 + px], yr: [y0 - py, y1 + py], xlabel: 'x', ylabel: 'y' });
      pl.axes({ nx: 6, ny: 6 });
      const mx = M.mean(pts.map(p => p[0])), my = M.mean(pts.map(p => p[1]));
      const sxy = M.mean(pts.map(p => (p[0] - mx) * (p[1] - my)));
      const sx = Math.sqrt(M.mean(pts.map(p => (p[0] - mx) ** 2)));
      const sy = Math.sqrt(M.mean(pts.map(p => (p[1] - my) ** 2)));
      const r = sxy / (sx * sy);
      pl.dots(pts, 'rgba(31,78,121,.55)', 2.2);
      if (mode === 'linear') {
        const b = r * sy / sx, a = my - b * mx;
        pl.line([[pl.xr[0], a + b * pl.xr[0]], [pl.xr[1], a + b * pl.xr[1]]], pl.c.red, 2);
      }
      pl.vline(0, pl.c.ink3, [2, 4]); pl.hline(0, pl.c.ink3, [2, 4]);
      pl.label(pl.box.r - 6, pl.box.t + 12, 'r = ' + M.fmt(r, 4), r > .3 ? pl.c.red : r < -.3 ? pl.c.blue : pl.c.gold, 'right', 15);
      root.querySelector('#crr').innerHTML =
        `<div class="row"><span>样本相关系数 r</span><b>${M.fmt(r, 4)}</b></div>
         <div class="row"><span>样本协方差 Cov(X,Y)</span><b>${M.fmt(sxy, 3)}</b></div>
         <div class="row"><span>X / Y 标准差</span><b>${M.fmt(sx, 2)} / ${M.fmt(sy, 2)}</b></div>
         <div class="row"><span>结论</span><b>${Math.abs(r) < .1 ? '近似不相关' : r > 0 ? '正线性相关' : '负线性相关'}（线性意义下）</b></div>`;
    }
    root.querySelector('#crm').onchange = e => { mode = e.target.value; gen(); draw(); };
    root.querySelector('#crr2').oninput = e => {
      rho = +e.target.value; root.querySelector('#crr2v').textContent = rho.toFixed(2); gen(); draw();
    };
    root.querySelector('#crn').oninput = e => { n = +e.target.value; root.querySelector('#crnv').textContent = n; gen(); draw(); };
    root.querySelector('[data-b="crres"]').onclick = () => { gen(); draw(); };
    gen(); draw();
    LABS.onResize(LABS.debounce(draw, 140));
  };
})();
