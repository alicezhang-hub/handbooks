/* ============================================================
   交互实验室 · A 组
   freq 频率稳定性 / monty 三门问题 / bayes 贝叶斯诊断
   birthday 生日问题 / dist 分布实验室
   ============================================================ */
(function () {
  'use strict';
  const LABS = window.LABS, M = window.M, UI = LABS.UI, Plot = LABS.Plot;

  /* =========================================================
     1. 频率稳定性（蒲丰投币 / 掷骰子 / 抽签）
     ========================================================= */
  LABS.freq = function (root, cfg) {
    const KINDS = {
      coin: { name: '抛硬币：正面朝上', p: .5, label: '正面', ymax: .75 },
      dice: { name: '掷骰子：出现 6 点', p: 1 / 6, label: '6点', ymax: .5 },
      lot: { name: '抽签：命中率 0.3', p: .3, label: '命中', ymax: .7 }
    };
    let kind = 'coin', MAXN = 12000;
    let n = 0, hits = 0, series = [[0, 0]], running = false, raf = null, speed = 40;

    root.innerHTML = `<div class="lab-grid">
      <div><canvas id="freqc"></canvas>
        <div class="readout" id="freqr"></div>
        <div class="note">观察要点：单次试验结果不可预测，但频率 f<sub>n</sub>(A) 随 n 增大稳定到概率 p 附近，且摆动幅度越来越小——这正是「频率稳定性」，也是概率的统计定义与伯努利大数定律的直观来源。</div>
      </div>
      <div class="ctrls">
        ${UI.select('fkind', '试验', [['coin', '抛硬币'], ['dice', '掷骰子'], ['lot', '抽签(0.3)']], 'coin')}
        ${UI.slider('fspeed', '每帧试验次数', 1, 300, 40, 1)}
        ${UI.buttons([{ id: 'start', t: '开始', cls: 'pri' }, { id: 'step', t: '+1000 次' }, { id: 'reset', t: '重置' }])}
      </div></div>`;

    const canvas = root.querySelector('#freqc'), out = root.querySelector('#freqr');
    const K = () => KINDS[kind];
    function reset() {
      n = 0; hits = 0; series = [[0, K().p]]; running = false; draw(); renderBtn();
    }
    function draw() {
      const p = K().p;
      const pl = new Plot(canvas, { h: 280, xr: [0, MAXN], yr: [0, K().ymax], xlabel: '试验次数 n', ylabel: '频率' });
      pl.axes();
      // ±0.02 容差带
      pl.area(() => p + .02, 0, MAXN, 'rgba(63,107,79,.10)', p - .02);
      pl.area(() => p, 0, MAXN, 'rgba(63,107,79,.10)', p - .02);
      pl.line([[0, p], [MAXN, p]], pl.c.green, 1.4, [6, 4]);
      // 频率折线（降采样）
      const step = Math.max(1, Math.floor(series.length / 700));
      const pts = [];
      for (let i = 0; i < series.length; i += step) pts.push(series[i]);
      pts.push(series[series.length - 1]);
      pl.line(pts, pl.c.red, 1.8);
      const last = series[series.length - 1];
      pl.dots([last], pl.c.red, 3);
      pl.label(pl.box.r - 4, pl.box.t + 10, '理论概率 p = ' + M.fmt(p, 3), pl.c.green, 'right');
      if (n === 0) pl.textCenter('点击「开始」，让试验跑起来', pl.c.ink3);
      out.innerHTML = `<div class="row"><span>试验次数 n</span><b>${n}</b></div>
        <div class="row"><span>${K().label}出现次数</span><b>${hits}</b></div>
        <div class="row"><span>频率 f<sub>n</sub> = m/n</span><b>${n ? M.fmt(hits / n, 4) : '—'}</b></div>
        <div class="row"><span>与概率的偏差 |f−p|</span><b>${n ? M.fmt(Math.abs(hits / n - p), 4) : '—'}</b></div>`;
    }
    function tick() {
      if (!running) return;
      const p = K().p;
      for (let i = 0; i < speed && n < MAXN; i++) {
        n++; if (Math.random() < p) hits++;
      }
      series.push([n, n ? hits / n : p]);
      if (series.length > 4000) series = series.filter((_, i) => i % 2 === 0);
      draw();
      if (n >= MAXN) { running = false; renderBtn(); return; }
      raf = requestAnimationFrame(tick);
    }
    function renderBtn() {
      const b = root.querySelector('[data-b="start"]');
      b.textContent = running ? '暂停' : '开始';
      b.classList.toggle('pri', !running);
    }
    root.querySelector('[data-b="start"]').onclick = () => {
      running = !running; renderBtn();
      if (running) { if (n >= MAXN) reset(); running = true; renderBtn(); tick(); }
      else cancelAnimationFrame(raf);
    };
    root.querySelector('[data-b="step"]').onclick = () => {
      const p = K().p;
      for (let i = 0; i < 1000 && n < MAXN; i++) { n++; if (Math.random() < p) hits++; }
      series.push([n, hits / n]); draw();
    };
    root.querySelector('[data-b="reset"]').onclick = () => { cancelAnimationFrame(raf); reset(); };
    root.querySelector('#fkind').onchange = e => { kind = e.target.value; cancelAnimationFrame(raf); reset(); };
    root.querySelector('#fspeed').oninput = e => { speed = +e.target.value; root.querySelector('#fspeedv').textContent = e.target.value; };
    reset();
    LABS.onResize(LABS.debounce(draw, 120));
  };

  /* =========================================================
     2. 三门问题 Monty Hall
     ========================================================= */
  LABS.monty = function (root, cfg) {
    let car, pick, opened, phase, stay = 0, stayN = 0, sw = 0, swN = 0, autoLog = [];
    root.innerHTML = `<div class="lab-head" style="display:none"></div>
      <div class="lab-grid wide">
        <div>
          <div class="doors" id="mdoors"></div>
          <div id="mmsg" style="text-align:center;font-size:13.5px;color:var(--ink2);min-height:22px;font-family:var(--font-sans)"></div>
          <div class="btns" id="mbtns" style="justify-content:center;margin-top:10px"></div>
          <div class="readout" id="mstat" style="margin-top:14px"></div>
          <canvas id="mc" style="margin-top:10px"></canvas>
          <div class="note">观察要点：主持人在你选门后打开一只山羊的门，这一步「不是随机的」——他永远避开汽车。因此换门的中奖概率是 2/3，而坚持只有 1/3。信息没有消失，只是被主持人转移到了剩下的那扇门上。</div>
        </div>
      </div>`;
    // wide 模式下手动铺控件
    root.querySelector('.lab-grid').insertAdjacentHTML('afterend',
      `<div class="ctrls" style="flex-direction:row;flex-wrap:wrap;gap:12px;margin-top:6px">
        <button class="tbtn" data-m="auto">自动模拟 1000 局</button>
        <button class="tbtn" data-m="reset">清零统计</button>
        <span class="mini" id="mrate" style="align-self:center"></span>
      </div>`);
    const doorsEl = root.querySelector('#mdoors'), msg = root.querySelector('#mmsg'), btns = root.querySelector('#mbtns');

    function init() {
      car = Math.floor(Math.random() * 3);
      pick = null; opened = null; phase = 'pick';
      render();
    }
    function render() {
      doorsEl.innerHTML = [0, 1, 2].map(i => {
        let icon = '?', cap = '门 ' + (i + 1), cls = '';
        if (opened === i && phase !== 'done') { icon = '羊'; cap = '山羊'; cls = 'opened'; }
        if (phase === 'done') {
          if (i === car) { icon = '车'; cap = '汽车'; cls = i === pick ? 'picked' : ''; }
          else { icon = '羊'; cap = '山羊'; cls = i === pick ? 'picked' : 'opened'; }
        } else if (pick === i) { cls = 'picked'; cap = '你的选择'; }
        return `<div class="door ${cls}" data-d="${i}">${icon}<small>${cap}</small></div>`;
      }).join('');
      doorsEl.querySelectorAll('.door').forEach(d => d.onclick = () => {
        if (phase !== 'pick') return;
        pick = +d.dataset.d;
        const goats = [0, 1, 2].filter(i => i !== pick && i !== car);
        opened = goats[Math.floor(Math.random() * goats.length)];
        phase = 'decide';
        msg.textContent = `主持人打开了 ${opened + 1} 号门，后面是山羊。现在：换到 ${3 - pick - opened + 1} 号门，还是坚持 ${pick + 1} 号门？`;
        render();
        showDecide();
      });
      if (phase === 'pick') msg.textContent = '请选择一扇门（汽车等可能地在某一扇门后）。';
    }
    function showDecide() {
      if (phase !== 'decide') return;
      const other = 3 - pick - opened;
      btns.innerHTML = `<button class="tbtn prem" data-m="switch" style="border-color:var(--red);color:var(--red)">换到 ${other + 1} 号门</button>
        <button class="tbtn" data-m="stay">坚持 ${pick + 1} 号门</button>`;
      bindDecide();
    }
    function bindDecide() {
      const sw2 = btns.querySelector('[data-m="switch"]'), st2 = btns.querySelector('[data-m="stay"]');
      if (sw2) sw2.onclick = () => decide(true);
      if (st2) st2.onclick = () => decide(false);
    }
    function decide(change) {
      const final = change ? 3 - pick - opened : pick;
      if (change) { swN++; if (final === car) sw++; } else { stayN++; if (final === car) stay++; }
      pick = final; phase = 'done'; render();
      msg.innerHTML = final === car ? '🎉 你赢了！汽车就在这扇门后。' : '😅 很遗憾，这是一只山羊。';
      btns.innerHTML = `<button class="tbtn" data-m="next" style="border-color:var(--red);color:var(--red)">再来一局</button>`;
      btns.querySelector('[data-m="next"]').onclick = init;
      drawStat();
    }
    function drawStat() {
      root.querySelector('#mstat').innerHTML =
        `<div class="row"><span>换门</span><b>${sw}/${swN} = ${swN ? M.fmt(sw / swN * 100, 1) + '%' : '—'}</b></div>
         <div class="row"><span>坚持</span><b>${stay}/${stayN} = ${stayN ? M.fmt(stay / stayN * 100, 1) + '%' : '—'}</b></div>`;
      const canvas = root.querySelector('#mc');
      const pl = new Plot(canvas, { h: 150, xr: [0, 3], yr: [0, 1], ylabel: '胜率' });
      pl.axes({ ny: 3, noX: true });
      pl.bars([0.75, 2.25], 0.7, [swN ? sw / swN : 0, stayN ? stay / stayN : 0], 'rgba(31,78,121,.55)', 'rgba(31,78,121,.9)');
      pl.hline(2 / 3, pl.c.red, [5, 4]);
      pl.label(pl.X(0.75), pl.Y(swN ? sw / swN : 0) - 10, swN ? M.fmt(sw / swN, 2) : '0', pl.c.ink, 'center', 11);
      pl.label(pl.X(2.25), pl.Y(stayN ? stay / stayN : 0) - 10, stayN ? M.fmt(stay / stayN, 2) : '0', pl.c.ink, 'center', 11);
      pl.label(pl.X(0.75), pl.box.b + 18, '换门', pl.c.ink2, 'center');
      pl.label(pl.X(2.25), pl.box.b + 18, '坚持', pl.c.ink2, 'center');
      pl.label(pl.box.r - 2, pl.Y(2 / 3) - 8, '理论值 2/3', pl.c.red, 'right');
      root.querySelector('#mrate').textContent = `总场次 ${swN + stayN}`;
    }
    root.querySelector('[data-m="auto"]').onclick = () => {
      for (let i = 0; i < 1000; i++) {
        const car2 = Math.floor(Math.random() * 3), pick2 = Math.floor(Math.random() * 3);
        const goats = [0, 1, 2].filter(x => x !== pick2 && x !== car2);
        const open2 = goats[Math.floor(Math.random() * goats.length)];
        const sw3 = 3 - pick2 - open2;
        swN++; if (sw3 === car2) sw++;
        stayN++; if (pick2 === car2) stay++;
      }
      drawStat(); msg.textContent = '已自动模拟 1000 局（每局都先随机选门，再换门），观察胜率。';
    };
    root.querySelector('[data-m="reset"]').onclick = () => { sw = swN = stay = stayN = 0; drawStat(); };
    init(); drawStat();
    LABS.onResize(LABS.debounce(drawStat, 120));
  };

  /* =========================================================
     3. 贝叶斯诊断（全概率 + 贝叶斯公式）
     ========================================================= */
  LABS.bayes = function (root, cfg) {
    let prior = 1, sens = 95, spec = 90;
    root.innerHTML = `<div class="lab-grid">
      <div><canvas id="bc"></canvas><div class="readout" id="br"></div>
      <div class="note">观察要点：当患病率很低时，阳性结果中假阳性可能远多于真阳性——后验概率可能只有百分之几。这正是贝叶斯公式「先验 × 似然 / 全概率」的实际含义，也是「筛查阳性≠确诊」的原因。</div></div>
      <div class="ctrls">
        ${UI.slider('bprior', '先验患病率 P(B)', 0.1, 20, 1, 0.1, '%')}
        ${UI.slider('bsens', '灵敏度 P(A|B)', 50, 100, 95, 1, '%')}
        ${UI.slider('bspec', '特异度 P(Ā|B̄)', 50, 100, 90, 1, '%')}
      </div></div>`;
    function calc() {
      const p = prior / 100, s = sens / 100, sp = spec / 100;
      const tp = p * s, fp = (1 - p) * (1 - sp), pos = tp + fp;
      return { p, s, sp, tp, fp, pos, post: pos ? tp / pos : 0 };
    }
    function draw() {
      const c = calc();
      const N = 100000;
      const TP = c.tp * N, FP = c.fp * N, FN = c.p * (1 - c.s) * N, TN = (1 - c.p) * c.sp * N;
      const canvas = root.querySelector('#bc');
      const pl = new Plot(canvas, { h: 250, xr: [0, 1], yr: [0, 1], l: 10, r: 10, b: 10, t: 10 });
      const ctx = pl.ctx, box = pl.box, W = box.r - box.l, H = box.b - box.t;
      const cx = v => box.l + v * W, cy = v => box.b - v * H;

      // ---------- 上：10 万人检测结果堆叠条 ----------
      const barY = cy(0.86), barH = H * 0.10;
      let x = box.l;
      [[TP, pl.c.red, '真阳性'], [FP, pl.c.gold, '假阳性'], [FN + TN, '#e8e2d6', '其余']].forEach(s => {
        const w = s[0] / N * W;
        ctx.fillStyle = s[1]; ctx.fillRect(x, barY, Math.max(w, 0), barH);
        x += w;
      });
      ctx.strokeStyle = pl.c.axis; ctx.lineWidth = 1; ctx.strokeRect(box.l, barY, W, barH);
      ctx.font = '12px "Microsoft YaHei"'; ctx.textBaseline = 'bottom'; ctx.fillStyle = pl.c.ink;
      ctx.textAlign = 'left';
      ctx.fillText(`10 万人检测：真阳性 ${Math.round(TP)} 人（红）· 假阳性 ${Math.round(FP)} 人（黄）`, box.l, barY - 7);

      // ---------- 下：先验 / 灵敏度 / 后验 ----------
      const vals = [c.p, c.s, c.post], names = ['先验 P(B)', '灵敏度 P(A|B)', '后验 P(B|A)'];
      const cols = [pl.c.ink3, pl.c.blue, pl.c.red];
      const baseY = cy(0.10), maxH = H * 0.46;
      vals.forEach((v, i) => {
        const bx = box.l + W * (0.14 + i * 0.30), bw = W * 0.16;
        const bh = Math.max(2, v * maxH);
        ctx.fillStyle = cols[i]; ctx.globalAlpha = .8;
        ctx.fillRect(bx, baseY - bh, bw, bh); ctx.globalAlpha = 1;
        ctx.strokeStyle = cols[i]; ctx.strokeRect(bx, baseY - bh, bw, bh);
        ctx.fillStyle = pl.c.ink; ctx.font = 'bold 12.5px "Microsoft YaHei"'; ctx.textAlign = 'center';
        ctx.fillText((v * 100).toFixed(1) + '%', bx + bw / 2, baseY - bh - 8);
        ctx.fillStyle = pl.c.ink2; ctx.font = '11.5px "Microsoft YaHei"';
        ctx.fillText(names[i], bx + bw / 2, baseY + 16);
      });
      ctx.strokeStyle = pl.c.axis; ctx.beginPath();
      ctx.moveTo(box.l, baseY); ctx.lineTo(box.r, baseY); ctx.stroke();
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

      const r = root.querySelector('#br');
      r.innerHTML = `<div class="row"><span>阳性总人数 / 10万</span><b>${Math.round(TP + FP)}</b></div>
        <div class="row"><span>真阳性 : 假阳性</span><b>${Math.round(TP)} : ${Math.round(FP)}</b></div>
        <div class="row"><span>阳性后患病概率 P(B|A)</span><b>${(c.post * 100).toFixed(2)}%</b></div>
        <div class="row"><span>阴性后未患病 P(B̄|Ā)</span><b>${(100 * (1 - (c.p * (1 - c.s)) / (1 - c.pos))).toFixed(2)}%</b></div>`;
    }
    LABS.bind(root, ['bprior', 'bsens', 'bspec'], () => {
      prior = +root.querySelector('#bprior').value;
      sens = +root.querySelector('#bsens').value;
      spec = +root.querySelector('#bspec').value;
      draw();
    });
    draw();
    LABS.onResize(LABS.debounce(draw, 120));
  };

  /* =========================================================
     4. 生日问题（古典概型 / 乘法公式）
     ========================================================= */
  LABS.birthday = function (root, cfg) {
    let n = 23, days = 365;
    root.innerHTML = `<div class="lab-grid">
      <div><canvas id="bc2"></canvas><div class="readout" id="b2r"></div>
      <div class="note">观察要点：P(A) = 1 − 365×364×…×(365−n+1) / 365<sup>n</sup>。23 人时概率已过半（≈50.7%），60 人时超过 99%——概率的增长远比直觉快。</div></div>
      <div class="ctrls">
        ${UI.slider('bn', '人数 n', 2, 80, 23, 1)}
        ${UI.slider('bdays', '一年天数', 100, 365, 365, 5)}
      </div></div>`;
    function P(nn, d) {
      if (nn > d) return 1;
      let q = 1;
      for (let i = 0; i < nn; i++) q *= (d - i) / d;
      return 1 - q;
    }
    function draw() {
      const canvas = root.querySelector('#bc2');
      const pl = new Plot(canvas, { h: 270, xr: [0, 80], yr: [0, 1.05], xlabel: '人数 n', ylabel: 'P(至少两人生日相同)' });
      pl.axes();
      pl.fn(x => P(Math.round(x), days), pl.c.red, 2);
      const p = P(n, days);
      pl.vline(n, pl.c.ink3);
      pl.dots([[n, p]], pl.c.red, 3.6);
      pl.label(pl.X(n) + 6, pl.Y(p) - 10, 'n=' + n + ' → ' + (p * 100).toFixed(1) + '%', pl.c.ink, 'left');
      pl.hline(0.5, pl.c.gold, [4, 4]);
      pl.label(pl.box.r - 2, pl.Y(0.5) - 9, '50%', pl.c.gold, 'right');
      pl.textCenter('', pl.c.ink3);
      root.querySelector('#b2r').innerHTML =
        `<div class="row"><span>n 人至少两人生日相同</span><b>${(p * 100).toFixed(2)}%</b></div>
         <div class="row"><span>所有人不同（对立事件）</span><b>${((1 - p) * 100).toFixed(2)}%</b></div>
         <div class="row"><span>n = 23 / 41 / 60</span><b>${(P(23, days) * 100).toFixed(1)}% / ${(P(41, days) * 100).toFixed(1)}% / ${(P(60, days) * 100).toFixed(1)}%</b></div>`;
    }
    LABS.bind(root, ['bn', 'bdays'], () => {
      n = +root.querySelector('#bn').value; days = +root.querySelector('#bdays').value; draw();
    });
    draw();
    LABS.onResize(LABS.debounce(draw, 120));
  };

  /* =========================================================
     5. 分布实验室（离散/连续、PDF/PMF + CDF + 数字特征）
     ========================================================= */
  const DISTS = {
    bern: {
      name: '0-1 分布 b(1,p)', disc: true,
      params: [['p', '参数 p', .05, .95, .01, .3]],
      calc: q => ({ mu: q.p, va: q.p * (1 - q.p), sup: [0, 1] }),
      pmf: (k, q) => k === 0 ? 1 - q.p : k === 1 ? q.p : 0,
      cdf: (x, q) => x < 0 ? 0 : x < 1 ? 1 - q.p : 1
    },
    binom: {
      name: '二项分布 b(n,p)', disc: true,
      params: [['n', '试验次数 n', 1, 40, 1, 10], ['p', '成功概率 p', .05, .95, .01, .4]],
      calc: q => ({ mu: q.n * q.p, va: q.n * q.p * (1 - q.p), sup: [0, q.n] }),
      pmf: (k, q) => (k >= 0 && k <= q.n) ? M.binomPmf(k, q.n, q.p) : 0,
      cdf: (x, q) => x < 0 ? 0 : M.binomCdf(Math.floor(Math.min(x, q.n)), q.n, q.p)
    },
    pois: {
      name: '泊松分布 π(λ)', disc: true,
      params: [['lam', '参数 λ', .2, 15, .1, 3]],
      calc: q => {
        const sup = Math.max(8, Math.ceil(q.lam + 4 * Math.sqrt(q.lam)));
        return { mu: q.lam, va: q.lam, sup: [0, sup] };
      },
      pmf: (k, q) => k >= 0 ? M.poissonPmf(k, q.lam) : 0,
      cdf: (x, q) => x < 0 ? 0 : M.poissonCdf(Math.floor(x), q.lam)
    },
    geom: {
      name: '几何分布 Ge(p)', disc: true,
      params: [['p', '成功概率 p', .05, .9, .01, .3]],
      calc: q => ({ mu: 1 / q.p, va: (1 - q.p) / (q.p * q.p), sup: [1, Math.max(10, Math.ceil(4 / q.p))] }),
      pmf: (k, q) => (k >= 1) ? M.geomPmf(k, q.p) : 0,
      cdf: (x, q) => x < 1 ? 0 : 1 - Math.pow(1 - q.p, Math.floor(x))
    },
    unif: {
      name: '均匀分布 U(a,b)', disc: false,
      params: [['a', '左端点 a', -3, 3, .1, 0], ['b', '右端点 b', -2, 6, .1, 1]],
      calc: q => ({ mu: (q.a + q.b) / 2, va: Math.pow(q.b - q.a, 2) / 12, sup: [q.a, q.b] }),
      pdf: (x, q) => M.unifPdf(x, q.a, q.b),
      cdf: (x, q) => M.unifCdf(x, q.a, q.b)
    },
    exp: {
      name: '指数分布 Exp(θ)', disc: false,
      params: [['th', '参数 θ', .2, 5, .05, 1]],
      calc: q => ({ mu: q.th, va: q.th * q.th, sup: [0, q.th * 6] }),
      pdf: (x, q) => M.expPdf(x, q.th),
      cdf: (x, q) => M.expCdf(x, q.th)
    },
    norm: {
      name: '正态分布 N(μ,σ²)', disc: false,
      params: [['mu', '均值 μ', -3, 3, .1, 0], ['sd', '标准差 σ', .2, 3, .05, 1]],
      calc: q => ({ mu: q.mu, va: q.sd * q.sd, sup: [q.mu - 4 * q.sd, q.mu + 4 * q.sd] }),
      pdf: (x, q) => M.normalPdf(x, q.mu, q.sd),
      cdf: (x, q) => M.normalCdf(x, q.mu, q.sd)
    }
  };

  LABS.dist = function (root, cfg) {
    const PFX = 'd' + Math.random().toString(36).slice(2, 7);
    let kind = cfg.kind || 'binom';
    let q = {};
    (DISTS[kind].params || []).forEach(p => q[p[0]] = p[5]);
    if (cfg.params) Object.assign(q, cfg.params);
    root.innerHTML = `<div class="lab-grid">
      <div>
        <canvas id="${PFX}c1"></canvas>
        <canvas id="${PFX}c2" style="margin-top:6px"></canvas>
        <div class="note">观察要点：离散型看「分布律」p<sub>k</sub> = P{X = x<sub>k</sub>}，连续型看「概率密度」f(x)；下面一幅是分布函数 F(x)，它是密度曲线下的面积（累加）。改变参数，注意 μ 如何移动中心、σ 如何改变形状。</div>
      </div>
      <div class="ctrls" id="${PFX}ctrls"></div></div>`;
    function buildCtrls() {
      const D = DISTS[kind];
      let h = UI.select(PFX + 'dk', '分布类型', Object.keys(DISTS).map(k => [k, DISTS[k].name]), kind);
      D.params.forEach(p => {
        h += `<div class="ctrl"><label>${p[1]}<b id="${PFX}p_${p[0]}v">${q[p[0]]}</b></label>
          <input type="range" id="${PFX}p_${p[0]}" min="${p[2]}" max="${p[3]}" step="${p[4]}" value="${q[p[0]]}"></div>`;
      });
      h += `<div class="mini" id="${PFX}info" style="line-height:1.9"></div>`;
      const box = root.querySelector('#' + PFX + 'ctrls');
      box.innerHTML = h;
      box.querySelector('#' + PFX + 'dk').onchange = e => {
        kind = e.target.value;
        (DISTS[kind].params || []).forEach(p => q[p[0]] = p[5]);
        if (cfg.params) Object.assign(q, cfg.params);
        buildCtrls(); draw();
      };
      D.params.forEach(p => {
        const el = box.querySelector('#' + PFX + 'p_' + p[0]);
        el.oninput = () => {
          q[p[0]] = +el.value;
          if (p[0] === 'b' && q.b <= q.a) { q.b = q.a + 0.5; }
          if (p[0] === 'a' && q.a >= q.b) { q.a = q.b - 0.5; }
          box.querySelector('#' + PFX + 'p_' + p[0] + 'v').textContent = q[p[0]];
          draw();
        };
      });
    }
    function draw() {
      const D = DISTS[kind], st = D.calc(q);
      const sup = st.sup;
      const pad = st.mu ? Math.abs(sup[1] - sup[0]) * 0.12 : 1;
      const xmin = sup[0] - pad, xmax = sup[1] + pad;

      // ---- 上：概率函数 / 密度 ----
      let c1 = root.querySelector('#' + PFX + 'c1');
      let pl = new Plot(c1, { h: 250, xr: [xmin, xmax], yr: [0, 1], xlabel: 'x', ylabel: D.disc ? 'p_k' : 'f(x)' });
      let pts = [], ymax = 0;
      if (D.disc) {
        for (let k = Math.ceil(sup[0]); k <= Math.floor(sup[1]); k++) {
          const p = D.pmf(k, q); pts.push([k, p]); ymax = Math.max(ymax, p);
        }
      } else {
        const N = 300;
        for (let i = 0; i <= N; i++) {
          const x = xmin + (xmax - xmin) * i / N;
          const y = D.pdf(x, q);
          if (isFinite(y) && y < 1e6) { pts.push([x, y]); ymax = Math.max(ymax, y); }
        }
      }
      pl.yr = [0, ymax * 1.25 || 1];
      pl.axes({ nx: 7, ny: 4 });
      if (D.disc) {
        const w = 0.62 * (pts.length > 1 ? (pts[1][0] - pts[0][0]) : 1);
        pts.forEach(p => {
          const x = pl.X(p[0]), half = Math.abs(pl.X(p[0] + w / 2) - pl.X(p[0]));
          pl.ctx.fillStyle = 'rgba(31,78,121,.6)'; pl.ctx.strokeStyle = 'rgba(31,78,121,.9)';
          pl.ctx.fillRect(x - half, pl.Y(p[1]), half * 2, pl.Y(0) - pl.Y(p[1]));
          pl.ctx.strokeRect(x - half, pl.Y(p[1]), half * 2, pl.Y(0) - pl.Y(p[1]));
        });
      } else {
        pl.area(D.pdf ? (x => D.pdf(x, q)) : (() => 0), xmin, xmax, 'rgba(176,57,44,.14)');
        pl.fn(x => D.pdf(x, q), pl.c.red, 2.2);
        if (kind === 'norm') {
          pl.vline(q.mu, pl.c.blue, [5, 4], 'μ=' + M.fmt(q.mu, 2));
          pl.vline(q.mu - q.sd, pl.c.ink3, [3, 3]); pl.vline(q.mu + q.sd, pl.c.ink3, [3, 3]);
        }
      }
      pl.legend([[D.name, D.disc ? 'rgba(31,78,121,.7)' : pl.c.red]]);

      // ---- 下：分布函数 ----
      const c2 = root.querySelector('#' + PFX + 'c2');
      const pl2 = new Plot(c2, { h: 170, xr: [xmin, xmax], yr: [0, 1.05], xlabel: 'x', ylabel: 'F(x)', t: 10 });
      pl2.axes({ nx: 7, ny: 4 });
      if (D.disc) {
        const step = [];
        let prev = 0;
        step.push([xmin, 0]);
        for (let k = Math.ceil(sup[0]); k <= Math.floor(sup[1]); k++) {
          const F = D.cdf(k, q);
          step.push([k, prev]); step.push([k, F]); prev = F;
        }
        step.push([xmax, prev]);
        pl2.line(step, pl2.c.blue, 2);
      } else {
        pl2.fn(x => D.cdf(x, q), pl2.c.blue, 2);
      }
      // 标注分位：P(X ≤ μ)
      if (!D.disc) {
        const Fm = D.cdf(st.mu, q);
        pl2.dots([[st.mu, Fm]], pl2.c.red, 3);
        pl2.vline(st.mu, pl2.c.ink3, [4, 4]);
        pl2.hline(Fm, pl2.c.ink3, [4, 4]);
        pl2.label(pl2.box.l + 4, pl2.Y(Fm) - 9, 'F(μ)=' + M.fmt(Fm, 3), pl2.c.ink2, 'left');
      }
      root.querySelector('#' + PFX + 'info').innerHTML =
        `E(X) = <b>${M.fmt(st.mu, 3)}</b>　D(X) = <b>${M.fmt(st.va, 3)}</b>　σ = <b>${M.fmt(Math.sqrt(st.va), 3)}</b>`;
    }
    buildCtrls(); draw();
    LABS.onResize(LABS.debounce(draw, 120));
  };
  LABS.DISTS = DISTS;
})();
