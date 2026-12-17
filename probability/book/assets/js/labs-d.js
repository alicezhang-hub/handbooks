/* ============================================================
   交互实验室 · D 组（第八章 假设检验）
   htest：Z 检验的两类错误、拒绝域、功效与 p 值
   ============================================================ */
(function () {
  'use strict';
  const LABS = window.LABS, M = window.M, UI = LABS.UI, Plot = LABS.Plot;

  LABS.htest = function (root, cfg) {
    let side = 'two', delta = 0.5, sigma = 1, n = 25, alpha = 0.05;
    let sZ = null, sP = null;

    root.innerHTML = `<div class="lab-grid">
      <div><canvas id="htc"></canvas>
        <div class="readout" id="htr"></div>
        <div class="note">观察要点：蓝色曲线是 H<sub>0</sub> 为真时 Z 的分布，红色虚线是真实偏移 δ ≠ 0 时的分布。紫线为临界值。蓝色曲线尾部落在拒绝域内的面积是 α（图中红色）；红色虚线落在接受域内的面积是 β（图中蓝色）。固定 α 时增大 n，β 会明显下降、功效 1−β 上升；而 α 与 β 在 n 固定时此消彼长。点「抽一次样」可看到样本的 z 值与 p 值如何决定结论。</div>
      </div>
      <div class="ctrls" id="htctrl"></div></div>`;

    const box = root.querySelector('#htctrl');
    box.innerHTML =
      UI.select('htside', '备择假设 H₁', [['two', '双侧 μ ≠ μ0'], ['right', '右侧 μ > μ0'], ['left', '左侧 μ < μ0']], 'two') +
      UI.slider('htdelta', '真实偏移 δ = μ − μ0', -1.5, 1.5, 0.5, 0.05) +
      UI.slider('htsig', '总体标准差 σ', 0.5, 2, 1, 0.05) +
      UI.slider('htn', '样本容量 n', 5, 60, 25, 1) +
      UI.slider('htalpha', '显著性水平 α', 0.01, 0.2, 0.05, 0.01) +
      UI.buttons([{ id: 'htdraw', t: '抽一次样', cls: 'pri' }, { id: 'htclear', t: '清除样本' }]);

    box.querySelector('#htside').onchange = e => { side = e.target.value; sZ = null; sP = null; draw(); };
    ['htdelta', 'htsig', 'htn', 'htalpha'].forEach(id => {
      const el = box.querySelector('#' + id);
      el.oninput = () => {
        const v = +el.value;
        if (id === 'htdelta') delta = v; if (id === 'htsig') sigma = v; if (id === 'htn') n = v; if (id === 'htalpha') alpha = v;
        const out = box.querySelector('#' + id + 'v');
        if (out) out.textContent = id === 'htalpha' ? v.toFixed(2) : (id === 'htdelta' ? v.toFixed(2) : (id === 'htsig' ? v.toFixed(2) : v));
        sZ = null; sP = null; draw();
      };
    });
    box.querySelector('[data-b="htdraw"]').onclick = () => {
      let sum = 0;
      for (let i = 0; i < n; i++) sum += delta + sigma * M.rnorm();   // 抽样真实均值 = δ
      sZ = (sum / n) / (sigma / Math.sqrt(n));                        // (X̄−μ0)/(σ/√n), μ0=0
      sP = side === 'two' ? 2 * (1 - M.normalCdf(Math.abs(sZ)))
        : side === 'right' ? 1 - M.normalCdf(sZ) : M.normalCdf(sZ);
      draw();
    };
    box.querySelector('[data-b="htclear"]').onclick = () => { sZ = null; sP = null; draw(); };

    function crit() {
      return side === 'two' ? M.normalInv(1 - alpha / 2)
        : side === 'right' ? M.normalInv(1 - alpha) : -M.normalInv(1 - alpha);
    }
    function beta(side, c, lam) {
      if (side === 'two') return M.normalCdf(c - lam) - M.normalCdf(-c - lam);
      if (side === 'right') return M.normalCdf(c - lam);
      return 1 - M.normalCdf(c - lam);
    }
    function draw() {
      const canvas = root.querySelector('#htc');
      const c = crit();
      const lam = delta * Math.sqrt(n) / sigma;
      const b = beta(side, c, lam);
      const xmin = Math.min(-4.2, lam - 4.2), xmax = Math.max(4.2, lam + 4.2);
      const pl = new Plot(canvas, { h: 300, xr: [xmin, xmax], yr: [0, .45], xlabel: '检验统计量 Z = (X̄ − μ0) / (σ/√n)', ylabel: '密度' });
      pl.axes({ nx: 7, ny: 4 });

      const f0 = x => M.normalPdf(x, 0, 1);
      const f1 = x => M.normalPdf(x, lam, 1);

      // α 区域（H0 为真时落入拒绝域）
      if (side === 'two') {
        pl.area(f0, xmin, -c, 'rgba(176,57,44,.30)');
        pl.area(f0, c, xmax, 'rgba(176,57,44,.30)');
      } else if (side === 'right') {
        pl.area(f0, c, xmax, 'rgba(176,57,44,.30)');
      } else {
        pl.area(f0, xmin, c, 'rgba(176,57,44,.30)');
      }
      // β 区域（真实分布落入接受域）
      if (side === 'two') pl.area(f1, -c, c, 'rgba(31,78,121,.20)');
      else if (side === 'right') pl.area(f1, xmin, c, 'rgba(31,78,121,.20)');
      else pl.area(f1, c, xmax, 'rgba(31,78,121,.20)');

      pl.fn(f0, pl.c.blue, 2.2);
      pl.fn(f1, pl.c.red, 2.2, 360, [5, 3]);

      // 临界值线
      if (side === 'two') { pl.vline(-c, pl.c.purple, [4, 4]); pl.vline(c, pl.c.purple, [4, 4], '±' + M.fmt(c, 3)); }
      else { pl.vline(c, pl.c.purple, [4, 4], M.fmt(c, 3)); }

      const items = [['H₀ 为真：N(0,1)', pl.c.blue], ['真实分布：N(λ,1)，λ=' + M.fmt(lam, 2), pl.c.red]];
      if (sZ !== null) {
        pl.vline(sZ, pl.c.ink3, [2, 3]);
        pl.dots([[sZ, f0(sZ)]], pl.c.ink, 3.2);
        items.push(['本次样本 z=' + M.fmt(sZ, 3), pl.c.ink]);
      }
      pl.legend(items);

      const reject = sZ === null ? null
        : side === 'two' ? Math.abs(sZ) >= c : side === 'right' ? sZ >= c : sZ <= c;
      const regionText = side === 'two' ? '|Z| ≥ ' + M.fmt(c, 3) : side === 'right' ? 'Z ≥ ' + M.fmt(c, 3) : 'Z ≤ ' + M.fmt(c, 3);

      root.querySelector('#htr').innerHTML =
        `<div class="row"><span>拒绝域（α = ${alpha.toFixed(2)}）</span><b>${regionText}</b></div>
         <div class="row"><span>第一类错误 α（弃真）</span><b>${(alpha * 100).toFixed(1)}%</b></div>
         <div class="row"><span>第二类错误 β（取伪，真实 δ=${delta.toFixed(2)}）</span><b>${(b * 100).toFixed(1)}%</b></div>
         <div class="row"><span>功效 1 − β</span><b>${((1 - b) * 100).toFixed(1)}%</b></div>
         ${sZ === null ? `<div class="row"><span>样本</span><b>点「抽一次样」试试</b></div>`
          : `<div class="row"><span>样本 z 值</span><b>${M.fmt(sZ, 3)}</b></div>
         <div class="row"><span>p 值</span><b>${M.fmt(sP, 4)}</b></div>
         <div class="row"><span>结论（p ${sP <= alpha ? '≤' : '>'} α）</span><b style="color:${reject ? 'var(--red)' : 'var(--green)'}">${reject ? '拒绝 H₀' : '不拒绝 H₀'}</b></div>`}`;
    }
    draw();
    LABS.onResize(LABS.debounce(draw, 120));
  };
})();
