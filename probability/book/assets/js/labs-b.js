/* ============================================================
   交互实验室 · B 组
   clt 中心极限定理 / lln 大数定律 / bivar 二维正态
   conv 卷积 / transform 随机变量函数的分布
   ============================================================ */
(function () {
  'use strict';
  const LABS = window.LABS, M = window.M, UI = LABS.UI, Plot = LABS.Plot;

  /* =========================================================
     1. 中心极限定理
     ========================================================= */
  LABS.clt = function (root, cfg) {
    const POPS = {
      unif: { name: 'U(0,1) 均匀', mu: .5, sd: 1 / Math.sqrt(12), gen: () => Math.random(), brief: '均匀分布（平顶）' },
      exp: { name: 'Exp(1) 指数', mu: 1, sd: 1, gen: () => -Math.log(1 - Math.random()), brief: '指数分布（严重右偏）' },
      binom: { name: 'b(10,0.3) 二项', mu: 3, sd: Math.sqrt(10 * .3 * .7), gen: () => M.rbinom(10, .3), brief: '二项分布（离散）' },
      pois: { name: 'π(2) 泊松', mu: 2, sd: Math.sqrt(2), gen: () => { let k = 0, L = Math.exp(-2), p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; }, brief: '泊松分布（离散）' },
      bimodal: { name: '双峰混合', mu: 0, sd: Math.sqrt(1 + 4), gen: () => (Math.random() < .5 ? -2 : 2) + M.rnorm() * .6, brief: '双峰混合（非单峰）' }
    };
    let pop = 'exp', n = 10, Mnum = 2000, zs = [];

    root.innerHTML = `<div class="lab-grid">
      <div><canvas id="cltc"></canvas><div class="readout" id="cltr"></div>
      <div class="note">观察要点：无论总体是什么形状（均匀、指数、离散、甚至双峰），只要 n 足够大，标准化后的样本均值 (X̄−μ)/(σ/√n) 的分布都趋近 N(0,1)。注意 n 从 1 增大时，直方图如何一步步「变钟形」。</div></div>
      <div class="ctrls">
        ${UI.select('cpop', '总体分布', Object.keys(POPS).map(k => [k, POPS[k].name]), 'exp')}
        ${UI.slider('cn', '样本容量 n', 1, 60, 10, 1)}
        ${UI.select('cm', '每次抽样个数', [['500', '500 次'], ['2000', '2000 次'], ['5000', '5000 次']], '2000')}
        ${UI.buttons([{ id: 'resample', t: '重新抽样', cls: 'pri' }])}
      </div></div>`;
    function sample() {
      const P = POPS[pop]; zs = [];
      for (let i = 0; i < Mnum; i++) {
        let s = 0;
        for (let j = 0; j < n; j++) s += P.gen();
        const mean = s / n;
        zs.push((mean - P.mu) / (P.sd / Math.sqrt(n)));
      }
    }
    function draw() {
      const P = POPS[pop];
      const canvas = root.querySelector('#cltc');
      const pl = new Plot(canvas, { h: 300, xr: [-4, 4], yr: [0, .5], xlabel: 'z = (X̄−μ)/(σ/√n)', ylabel: '密度' });
      pl.axes();
      const B = 45, h = M.hist(zs, B, -4, 4);
      const bw = h.w;
      const heights = h.counts.map(c => c / (zs.length * bw));
      let ymax = 0;
      heights.forEach(v => ymax = Math.max(ymax, v));
      pl.yr = [0, Math.max(ymax * 1.22, .45)];
      pl.axes();
      pl.bars(heights.map((_, i) => -4 + bw * (i + .5)), bw * .96, heights, 'rgba(31,78,121,.5)', 'rgba(31,78,121,.75)');
      pl.fn(x => M.normalPdf(x), pl.c.red, 2.2);
      pl.legend([['样本均值的分布（直方图）', 'rgba(31,78,121,.6)'], ['标准正态 N(0,1)', pl.c.red]]);
      const mean = M.mean(zs), sd = Math.sqrt(M.mean(zs.map(z => z * z)));
      root.querySelector('#cltr').innerHTML =
        `<div class="row"><span>总体：${P.brief}，μ=${M.fmt(P.mu, 2)}，σ=${M.fmt(P.sd, 2)}</span><b>n = ${n}</b></div>
        <div class="row"><span>标准化均值的平均值</span><b>${M.fmt(mean, 3)}（理论 0）</b></div>
        <div class="row"><span>标准化均值的标准差</span><b>${M.fmt(sd, 3)}（理论 1）</b></div>
        <div class="row"><span>实际 X̄ 的标准差</span><b>${M.fmt(P.sd / Math.sqrt(n), 3)} = σ/√n</b></div>
        <div class="row"><span>落在 [−1.96,1.96] 的比例</span><b>${(zs.filter(z => Math.abs(z) <= 1.96).length / zs.length * 100).toFixed(1)}%（理论 95%）</b></div>`;
    }
    root.querySelector('#cpop').onchange = e => { pop = e.target.value; sample(); draw(); };
    root.querySelector('#cn').oninput = e => {
      n = +e.target.value; root.querySelector('#cnv').textContent = n; sample(); draw();
    };
    root.querySelector('#cm').onchange = e => { Mnum = +e.target.value; sample(); draw(); };
    root.querySelector('[data-b="resample"]').onclick = () => { sample(); draw(); };
    sample(); draw();
    LABS.onResize(LABS.debounce(draw, 120));
  };

  /* =========================================================
     2. 大数定律（切比雪夫 / 辛钦）
     ========================================================= */
  LABS.lln = function (root, cfg) {
    const POPS = {
      unif: { name: 'U(0,1)', mu: .5, gen: () => Math.random() },
      exp: { name: 'Exp(1) 右偏', mu: 1, gen: () => -Math.log(1 - Math.random()) },
      binom: { name: 'b(10,0.3)', mu: 3, gen: () => M.rbinom(10, .3) },
      pois: { name: 'π(2)', mu: 2, gen: () => { let k = 0, L = Math.exp(-2), p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; } }
    };
    let pop = 'exp', eps = .15, NMAX = 3000, xs = [], means = [];

    root.innerHTML = `<div class="lab-grid">
      <div><canvas id="llnc"></canvas><div class="readout" id="llnr"></div>
      <div class="note">观察要点：随着 n 增大，样本均值 X̄<sub>n</sub> 被「压」向 μ，且偏离超过 ε 的概率趋于 0。绿色带是 μ±ε；切比雪夫不等式给出的上界 σ²/(nε²) 通常很宽松，但胜在不需要知道分布。</div></div>
      <div class="ctrls">
        ${UI.select('lpop', '总体分布', Object.keys(POPS).map(k => [k, POPS[k].name]), 'exp')}
        ${UI.slider('leps', '允许偏差 ε', .02, .5, .15, .01)}
        ${UI.buttons([{ id: 'lres', t: '重新抽样', cls: 'pri' }])}
      </div></div>`;
    function sample() {
      xs = []; let s = 0;
      for (let i = 1; i <= NMAX; i++) { const v = POPS[pop].gen(); s += v; xs.push(v); means.push(s / i); }
      means = []; s = 0;
      for (let i = 1; i <= NMAX; i++) { s += xs[i - 1]; means.push(s / i); }
    }
    function draw() {
      const P = POPS[pop], mu = P.mu;
      const canvas = root.querySelector('#llnc');
      const sdAll = Math.sqrt(M.mean(xs.map(v => (v - mu) * (v - mu))));
      const half = Math.max(3 * eps, 2.2 * sdAll);
      const ymax = mu + half, ymin = mu - half;
      const pl = new Plot(canvas, { h: 290, xr: [1, NMAX], yr: [ymin, ymax], xlabel: 'n', ylabel: 'X̄ n' });
      pl.axes({ nx: 6, ny: 4 });
      // ε 带
      const ctx = pl.ctx;
      ctx.fillStyle = 'rgba(63,107,79,.13)';
      ctx.fillRect(pl.box.l, pl.Y(mu + eps), pl.box.r - pl.box.l, pl.Y(mu - eps) - pl.Y(mu + eps));
      pl.hline(mu, pl.c.green, [6, 4]);
      pl.label(pl.box.r - 4, pl.Y(mu) - 9, 'μ = ' + mu, pl.c.green, 'right');
      const step = Math.max(1, Math.floor(means.length / 900));
      const pts = [];
      for (let i = 0; i < means.length; i += step) pts.push([i + 1, means[i]]);
      pl.line(pts, pl.c.red, 1.5);
      const tail = means.slice(-200);
      const outside = tail.filter(v => Math.abs(v - mu) >= eps).length / tail.length;
      const last = means[means.length - 1];
      const cheb = Math.min(1, (sdAll * sdAll) / (NMAX * eps * eps));
      root.querySelector('#llnr').innerHTML =
        `<div class="row"><span>最后一个样本均值</span><b>${M.fmt(last, 4)}</b></div>
        <div class="row"><span>偏差 |X̄ − μ|</span><b>${M.fmt(Math.abs(last - mu), 4)}</b></div>
        <div class="row"><span>后 200 个中落在带外的比例</span><b>${(outside * 100).toFixed(1)}%</b></div>
        <div class="row"><span>切比雪夫上界（n=3000, ε=${eps}）</span><b>≤ ${(cheb * 100).toFixed(2)}%</b></div>`;
    }
    root.querySelector('#lpop').onchange = e => { pop = e.target.value; sample(); draw(); };
    root.querySelector('#leps').oninput = e => { eps = +e.target.value; root.querySelector('#lepsv').textContent = eps; draw(); };
    root.querySelector('[data-b="lres"]').onclick = () => { sample(); draw(); };
    sample(); draw();
    LABS.onResize(LABS.debounce(draw, 120));
  };

  /* =========================================================
     3. 二维正态：ρ 改变形状，但边缘分布不变
     ========================================================= */
  LABS.bivar = function (root, cfg) {
    let rho = .6, pts = [];
    root.innerHTML = `<div class="lab-grid">
      <div><canvas id="bvc"></canvas><div class="readout" id="bvr"></div>
      <div class="note">观察要点：拖动 ρ，联合密度的「山丘」被压扁、倾斜，但下方 / 右方的两条边缘密度曲线始终是 N(0,1)——边缘分布无法确定联合分布。当 ρ=0 时椭圆变成正圆，此时 X 与 Y 独立。</div></div>
      <div class="ctrls">
        ${UI.slider('brho', '相关系数 ρ', -.95, .95, .6, .05)}
        ${UI.buttons([{ id: 'bres', t: '重新抽样', cls: 'pri' }, { id: 'bpts', t: '样本点' }])}
        <div class="mini" id="bvinfo"></div>
      </div></div>`;
    let showPts = true;
    function samplePts() {
      pts = [];
      for (let i = 0; i < 400; i++) {
        const z1 = M.rnorm(), z2 = M.rnorm();
        pts.push([z1, rho * z1 + Math.sqrt(1 - rho * rho) * z2]);
      }
    }
    function draw() {
      const canvas = root.querySelector('#bvc');
      const W = Math.max(300, canvas.parentElement.clientWidth);
      const H = 380;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const c = LABS.theme();
      ctx.clearRect(0, 0, W, H);
      const padL = 44, padR = 26, padT = 16, padB = 40;
      const strip = 54;
      const main = { x: padL, y: padT, w: W - padL - padR - strip, h: H - padT - padB - strip };
      const R = 3.4;
      const sx = v => main.x + (v + R) / (2 * R) * main.w;
      const sy = v => main.y + (R - v) / (2 * R) * main.h;

      // 热图
      const cells = 90, off = document.createElement('canvas');
      off.width = cells; off.height = cells;
      const octx = off.getContext('2d');
      const img = octx.createImageData(cells, cells);
      const dark = document.documentElement.dataset.theme === 'dark';
      const lo = dark ? [33, 32, 38] : [255, 253, 248];
      const hi = dark ? [224, 112, 95] : [176, 57, 44];
      let fmax = 0;
      const fv = [];
      const det = 1 - rho * rho;
      for (let j = 0; j < cells; j++) {
        for (let i = 0; i < cells; i++) {
          const x = -R + 2 * R * i / (cells - 1), y = -R + 2 * R * (cells - 1 - j) / (cells - 1);
          const f = Math.exp(-(x * x - 2 * rho * x * y + y * y) / (2 * det)) / (2 * Math.PI * Math.sqrt(det));
          fv.push(f); fmax = Math.max(fmax, f);
        }
      }
      for (let k = 0; k < fv.length; k++) {
        const t = Math.pow(fv[k] / fmax, .55);
        img.data[k * 4] = lo[0] + (hi[0] - lo[0]) * t;
        img.data[k * 4 + 1] = lo[1] + (hi[1] - lo[1]) * t;
        img.data[k * 4 + 2] = lo[2] + (hi[2] - lo[2]) * t;
        img.data[k * 4 + 3] = 255;
      }
      octx.putImageData(img, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(off, main.x, main.y, main.w, main.h);

      // 椭圆等高线
      const ang = Math.PI / 4;
      const a1 = Math.sqrt(1 + rho), a2 = Math.sqrt(1 - rho);
      [1, 2].forEach(k => {
        ctx.save(); ctx.translate(main.x + main.w / 2, main.y + main.h / 2);
        ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, a1 * k * main.w / (2 * R), a2 * k * main.h / (2 * R), Math.PI / 4, 0, 7);
        ctx.stroke(); ctx.restore();
      });

      // 样本点
      if (showPts) {
        ctx.save(); ctx.fillStyle = dark ? 'rgba(255,255,255,.72)' : 'rgba(30,30,30,.55)';
        pts.forEach(p => { if (Math.abs(p[0]) < R && Math.abs(p[1]) < R) { ctx.beginPath(); ctx.arc(sx(p[0]), sy(p[1]), 1.5, 0, 7); ctx.fill(); } });
        ctx.restore();
      }

      // 坐标框
      ctx.strokeStyle = c.axis; ctx.lineWidth = 1; ctx.strokeRect(main.x, main.y, main.w, main.h);
      ctx.fillStyle = c.ink3; ctx.font = '11px "Microsoft YaHei"'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      [-3, -2, -1, 0, 1, 2, 3].forEach(v => ctx.fillText(v, sx(v), main.y + main.h + 4));
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      [-3, -2, -1, 0, 1, 2, 3].forEach(v => ctx.fillText(v, main.x - 5, sy(v)));
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText('x', main.x + main.w / 2, main.y + main.h + 20);

      // 下方边缘 f_X
      const bx = main.x, by = main.y + main.h + 26, bw = main.w, bh = strip - 8;
      const fx = x => M.normalPdf(x);
      const fmax2 = M.normalPdf(0);
      ctx.strokeStyle = c.blue; ctx.lineWidth = 1.6; ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const x = -R + 2 * R * i / 120;
        const px = bx + i / 120 * bw, py = by + bh - (fx(x) / fmax2) * (bh - 4);
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.stroke();
      ctx.fillStyle = c.ink3; ctx.font = '10.5px "Microsoft YaHei"'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText('f_X(x) ~ N(0,1)（与 ρ 无关）', bx + 2, by + bh + 2);

      // 右侧边缘 f_Y
      const rx = main.x + main.w + 12, ry = main.y, rw = strip - 20, rh = main.h;
      ctx.strokeStyle = c.green; ctx.lineWidth = 1.6; ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const y = R - 2 * R * i / 120;
        const px = rx + (M.normalPdf(y) / fmax2) * (rw - 4);
        const py = ry + i / 120 * rh;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.stroke();
      ctx.save(); ctx.translate(rx + rw + 2, ry + 10); ctx.rotate(Math.PI / 2);
      ctx.fillStyle = c.ink3; ctx.font = '10.5px "Microsoft YaHei"'; ctx.textAlign = 'left';
      ctx.fillText('f_Y(y)', 0, 0); ctx.restore();

      root.querySelector('#bvinfo').innerHTML = `ρ = <b>${rho.toFixed(2)}</b>　椭圆偏心率随 |ρ| 增大`;
      root.querySelector('#bvr').innerHTML =
        `<div class="row"><span>Cov(X,Y) = ρσ₁σ₂</span><b>${rho.toFixed(2)}</b></div>
         <div class="row"><span>X 边缘</span><b>N(0,1)</b></div>
         <div class="row"><span>Y 边缘</span><b>N(0,1)</b></div>
         <div class="row"><span>ρ=0 时</span><b>X 与 Y 独立</b></div>`;
    }
    root.querySelector('#brho').oninput = e => {
      rho = +e.target.value; root.querySelector('#brhov').textContent = rho.toFixed(2);
      samplePts(); draw();
    };
    root.querySelector('[data-b="bres"]').onclick = () => { samplePts(); draw(); };
    root.querySelector('[data-b="bpts"]').onclick = e => { showPts = !showPts; e.target.classList.toggle('on', showPts); draw(); };
    samplePts(); draw();
    LABS.onResize(LABS.debounce(draw, 150));
  };

  /* =========================================================
     4. 卷积：Z = X + Y
     ========================================================= */
  LABS.conv = function (root, cfg) {
    let model = 'uu', z0 = 1;
    const MODELS = {
      uu: {
        name: 'U(0,1) + U(0,1)', a: 0, b: 1, zr: [0, 2],
        fx: x => (x >= 0 && x <= 1 ? 1 : 0),
        fy: y => (y >= 0 && y <= 1 ? 1 : 0),
        fz: z => z < 0 || z > 2 ? 0 : (z < 1 ? z : 2 - z),
        fzName: 'f_Z(z)=z (0≤z≤1); 2−z (1≤z≤2)'
      },
      uu2: {
        name: 'U(0,1) + U(0,2)', a: 0, b: 2, zr: [0, 3],
        fx: x => (x >= 0 && x <= 1 ? 1 : 0),
        fy: y => (y >= 0 && y <= 2 ? .5 : 0),
        fz: z => {
          if (z < 0 || z > 3) return 0;
          if (z < 1) return z / 2;
          if (z < 2) return .5;
          return (3 - z) / 2;
        }
      },
      ex: {
        name: 'Exp(1) + Exp(1)', a: 0, b: 6, zr: [0, 6],
        fx: x => x >= 0 ? Math.exp(-x) : 0,
        fy: y => y >= 0 ? Math.exp(-y) : 0,
        fz: z => z >= 0 ? z * Math.exp(-z) : 0
      },
      dice: {
        name: '骰子 + 骰子', a: 1, b: 6, zr: [1, 13],
        fx: x => (x >= 1 && x <= 6 ? 1 / 6 : 0),
        fy: y => (y >= 1 && y <= 6 ? 1 / 6 : 0),
        fz: z => (z >= 2 && z <= 12) ? (6 - Math.abs(z - 7)) / 36 : 0
      }
    };
    root.innerHTML = `<div class="lab-grid wide">
      <div>
        <canvas id="cva" style="margin-bottom:8px"></canvas>
        <canvas id="cvb"></canvas>
        <div class="readout" id="cvr" style="margin-top:10px"></div>
        <div class="note">观察要点：f<sub>Z</sub>(z) = ∫ f<sub>X</sub>(x)·f<sub>Y</sub>(z−x) dx 的几何意义是「把 f<sub>Y</sub> 翻卷、平移 z，与 f<sub>X</sub> 相乘后求面积」。上半部分的阴影面积就是下半部分曲线在 z 处的高度。</div>
      </div></div>
      <div class="ctrls" style="flex-direction:row;flex-wrap:wrap;gap:14px;margin-top:10px" id="cvctrl"></div>`;
    const ctrl = root.querySelector('#cvctrl');
    ctrl.innerHTML = UI.select('cm2', '模型', Object.keys(MODELS).map(k => [k, MODELS[k].name]), 'uu') +
      `<div class="ctrl" style="min-width:260px"><label>平移量 z<b id="czv">1.00</b></label>
       <input type="range" id="cz" min="0" max="2" value="1" step="0.01"></div>`;
    function setupZ() {
      const Mo = MODELS[model];
      const zEl = root.querySelector('#cz');
      zEl.min = Mo.zr[0]; zEl.max = Mo.zr[1]; zEl.step = (Mo.zr[1] - Mo.zr[0]) / 200;
      z0 = (Mo.zr[0] + Mo.zr[1]) / 2; zEl.value = z0;
      root.querySelector('#cz').oninput = e => { z0 = +e.target.value; root.querySelector('#czv').textContent = z0.toFixed(2); draw(); };
      root.querySelector('#czv').textContent = z0.toFixed(2);
    }
    function draw() {
      const Mo = MODELS[model];
      // 上图：重叠面积
      const ca = root.querySelector('#cva');
      const pa = new Plot(ca, { h: 210, xr: [Math.min(Mo.a, 0) - .5, Mo.b + .5], yr: [0, 1.15], xlabel: 'x', ylabel: '密度' });
      let ymax = 0;
      for (let i = 0; i <= 200; i++) {
        const x = pa.xr[0] + (pa.xr[1] - pa.xr[0]) * i / 200;
        ymax = Math.max(ymax, Mo.fx(x), Mo.fy(z0 - x));
      }
      pa.yr = [0, ymax * 1.2 || 1];
      pa.axes({ nx: 6, ny: 4 });
      pa.fn(x => Mo.fx(x), pa.c.blue, 2);
      pa.fn(x => Mo.fy(z0 - x), pa.c.gold, 2, 320, [5, 4]);
      pa.area(x => Mo.fx(x) * Mo.fy(z0 - x), pa.xr[0], pa.xr[1], 'rgba(176,57,44,.25)');
      pa.legend([['f_X(x)', pa.c.blue], ['f_Y(z−x)（翻卷平移）', pa.c.gold], ['乘积（面积=f_Z(z)）', 'rgba(176,57,44,.5)']]);
      const areaV = M.integrate(x => Mo.fx(x) * Mo.fy(z0 - x), pa.xr[0], pa.xr[1], 500);

      // 下图：f_Z
      const cb = root.querySelector('#cvb');
      const pb = new Plot(cb, { h: 210, xr: Mo.zr, yr: [0, 1], xlabel: 'z = x + y', ylabel: 'f_Z(z)' });
      let zmax = 0;
      for (let i = 0; i <= 300; i++) { const z = Mo.zr[0] + (Mo.zr[1] - Mo.zr[0]) * i / 300; zmax = Math.max(zmax, Mo.fz(z)); }
      pb.yr = [0, zmax * 1.3 || 1];
      pb.axes({ nx: 6, ny: 4 });
      if (model === 'dice') {
        const bars = [];
        for (let z = 2; z <= 12; z++) bars.push(z);
        pb.bars(bars, .55, bars.map(z => Mo.fz(z)), 'rgba(31,78,121,.55)', 'rgba(31,78,121,.9)');
      } else {
        pb.area(z => Mo.fz(z), Mo.zr[0], Mo.zr[1], 'rgba(31,78,121,.16)');
        pb.fn(z => Mo.fz(z), pb.c.blue, 2.2);
      }
      if (model !== 'dice') { pb.vline(z0, pb.c.red, [4, 4]); }
      pb.dots([[z0, Mo.fz(z0)]], pb.c.red, 3.4);
      pb.label(pb.X(z0) + 6, pb.Y(Mo.fz(z0)) - 10, 'f_Z(' + M.fmt(z0, 2) + ')=' + M.fmt(Mo.fz(z0), 3), pb.c.ink, 'left');
      if (model === 'dice') pb.label(pb.box.r - 2, pb.box.t + 8, '离散卷积：P{Z=n}=Σ P{X=k}P{Y=n−k}', pb.c.ink3, 'right');

      root.querySelector('#cvr').innerHTML =
        `<div class="row"><span>模型</span><b>${Mo.name}</b></div>
         <div class="row"><span>z = ${M.fmt(z0, 2)} 处的重叠面积 ∫f_X(x)f_Y(z−x)dx</span><b>${M.fmt(areaV, 4)}</b></div>
         <div class="row"><span>与卷积公式 f_Z(z) 比较</span><b>${M.fmt(Mo.fz(z0), 4)}</b></div>`;
    }
    root.querySelector('#cm2').onchange = e => { model = e.target.value; setupZ(); draw(); };
    setupZ(); draw();
    LABS.onResize(LABS.debounce(draw, 150));
  };

  /* =========================================================
     5. 随机变量函数的分布（公式法 / 分布函数法）
     ========================================================= */
  LABS.transform = function (root, cfg) {
    let xdist = 'u', gname = 'lin';
    const XD = {
      u: { name: 'X ~ U(0,1)', pdf: x => (x >= 0 && x <= 1 ? 1 : 0), gen: () => Math.random(), supp: [0, 1] },
      e: { name: 'X ~ Exp(1)', pdf: x => x >= 0 ? Math.exp(-x) : 0, gen: () => -Math.log(1 - Math.random()), supp: [0, 6] }
    };
    const GS = {
      lin: {
        name: 'Y = 2X+1', g: x => 2 * x + 1, inv: y => (y - 1) / 2, dabs: () => .5,
        fy: (y, D) => D.pdf((y - 1) / 2) * .5,
        range: [1, 3]
      },
      sq: {
        name: 'Y = X²', g: x => x * x, inv: y => Math.sqrt(y), dabs: y => 1 / (2 * Math.sqrt(y)),
        fy: (y, D) => y > 0 ? D.pdf(Math.sqrt(y)) / (2 * Math.sqrt(y)) : 0,
        range: [0, 1]
      },
      ex: {
        name: 'Y = e^X', g: x => Math.exp(x), inv: y => Math.log(y), dabs: y => 1 / y,
        fy: (y, D) => y > 0 ? D.pdf(Math.log(y)) / y : 0,
        range: [1, 3]
      },
      neg: {
        name: 'Y = 1−X', g: x => 1 - x, inv: y => 1 - y, dabs: () => 1,
        fy: (y, D) => D.pdf(1 - y), range: [0, 1]
      }
    };
    root.innerHTML = `<div class="lab-grid wide"><div>
      <canvas id="tfa" style="margin-bottom:10px"></canvas>
      <canvas id="tfb"></canvas>
      <div class="readout" id="tfr" style="margin-top:10px"></div>
      <div class="note">观察要点：单调可导情形用公式 f<sub>Y</sub>(y) = f<sub>X</sub>(h(y))·|h′(y)|；非单调（如 Y = X²）要先求 F<sub>Y</sub>(y) = P{g(X) ≤ y} 再求导。直方图是「模拟」，红线是「理论」——两者吻合说明公式写对了。</div>
    </div></div>
    <div class="ctrls" style="flex-direction:row;flex-wrap:wrap;gap:14px;margin-top:10px" id="tfctrl"></div>`;
    const ctrl = root.querySelector('#tfctrl');
    ctrl.innerHTML = UI.select('tfx', 'X 的分布', Object.keys(XD).map(k => [k, XD[k].name]), 'u') +
      UI.select('tfg', '函数 Y = g(X)', Object.keys(GS).map(k => [k, GS[k].name]), 'lin') +
      `<button class="tbtn" data-b="tfres" style="align-self:flex-end">重新模拟</button>`;
    let ys = [];
    function sim() {
      const D = XD[xdist], G = GS[gname];
      ys = [];
      for (let i = 0; i < 5000; i++) ys.push(G.g(D.gen()));
    }
    function draw() {
      const D = XD[xdist], G = GS[gname];
      // 上：X 的密度与映射
      const pa = new Plot(root.querySelector('#tfa'), { h: 150, xr: D.supp, yr: [0, 1], xlabel: 'x', ylabel: 'f_X(x)' });
      let m = 0;
      for (let i = 0; i <= 200; i++) m = Math.max(m, D.pdf(D.supp[0] + (D.supp[1] - D.supp[0]) * i / 200));
      pa.yr = [0, m * 1.25 || 1]; pa.axes({ nx: 6, ny: 3 });
      pa.area(x => D.pdf(x), D.supp[0], D.supp[1], 'rgba(31,78,121,.16)');
      pa.fn(x => D.pdf(x), pa.c.blue, 2);

      // 下：Y 的直方图 + 理论密度
      const ymin = Math.min.apply(null, ys), ymax = Math.max.apply(null, ys);
      const pb = new Plot(root.querySelector('#tfb'), { h: 250, xr: [ymin, ymax], yr: [0, 1], xlabel: 'y', ylabel: 'f_Y(y)' });
      const B = 40, H = M.hist(ys, B, ymin, ymax);
      const dens = H.counts.map(c => c / (ys.length * H.w));
      let dm = 0; dens.forEach(d => dm = Math.max(dm, d));
      let th = 0;
      for (let i = 0; i <= 200; i++) { const y = ymin + (ymax - ymin) * i / 200; const v = G.fy(y, D); if (isFinite(v)) th = Math.max(th, v); }
      pb.yr = [0, Math.max(dm, th) * 1.22 || 1];
      pb.axes({ nx: 6, ny: 4 });
      pb.bars(dens.map((_, i) => ymin + H.w * (i + .5)), H.w * .95, dens, 'rgba(63,107,79,.35)', 'rgba(63,107,79,.6)');
      const pts = [];
      for (let i = 0; i <= 400; i++) {
        const y = ymin + (ymax - ymin) * i / 400;
        const v = G.fy(y, D);
        if (isFinite(v)) pts.push([y, v]);
      }
      pb.line(pts, pb.c.red, 2.2);
      pb.legend([['模拟直方图', 'rgba(63,107,79,.6)'], ['理论密度 f_Y', pb.c.red]]);
      root.querySelector('#tfr').innerHTML =
        `<div class="row"><span>X 的分布</span><b>${D.name}</b></div>
         <div class="row"><span>变换</span><b>${G.name}</b></div>
         <div class="row"><span>模拟均值 / 标准差</span><b>${M.fmt(M.mean(ys), 3)} / ${M.fmt(M.sd(ys), 3)}</b></div>
         <div class="row"><span>公式提示</span><b>${gname === 'sq' ? '非单调，需分布函数法' : "f_Y(y)=f_X(h(y))|h'(y)|"}</b></div>`;
    }
    root.querySelector('#tfx').onchange = e => { xdist = e.target.value; sim(); draw(); };
    root.querySelector('#tfg').onchange = e => {
      gname = e.target.value;
      const D = XD[xdist];
      if (gname === 'neg' && xdist === 'e') { gname = 'lin'; root.querySelector('#tfg').value = 'lin'; }
      sim(); draw();
    };
    root.querySelector('[data-b="tfres"]').onclick = () => { sim(); draw(); };
    sim(); draw();
    LABS.onResize(LABS.debounce(draw, 140));
  };
})();
