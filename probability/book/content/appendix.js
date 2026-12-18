/* ============================================================
   附录：公式速查 / 页码索引 / 高频考点 / 使用说明 / 拓展
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- 章末原图集 ---------------- */
  KB.gallery = {
    ch1: [
      { img: 'ppt1-45.png', ppt: 45, cap: '概率的公理化定义（三条公理）' },
      { img: 'ppt1-54.png', ppt: 54, cap: '古典概率的计算：P(A)=r/n' },
      { img: 'book-p6.jpg', book: 6, cap: '教材 §3 原文：公理化定义与性质' }
    ],
    ch2: [
      { img: 'ppt2-62.png', ppt: 62, cap: '概率密度的性质（判定充要条件）' },
      { img: 'ppt2-83.png', ppt: 83, cap: '正态分布：μ 定位置、σ 定陡峭' },
      { img: 'book-p43.jpg', book: 43, cap: '教材 §4 原文：连续型随机变量与例 1' }
    ],
    ch3: [
      { img: 'ppt3-34.png', ppt: 34, cap: '二维均匀分布的定义' },
      { img: 'ppt3-115.png', ppt: 115, cap: 'Z=X+Y：分布函数法的积分区域' },
      { img: 'book-p62.jpg', book: 62, cap: '教材 §1 原文：联合分布函数的性质' }
    ],
    ch4: [
      { img: 'ppt4-67.png', ppt: 67, cap: '常用分布的期望与方差一览' },
      { img: 'ppt4-92.png', ppt: 92, cap: '|ρ|=1 ⟺ 以概率 1 存在线性关系' },
      { img: 'book-p105.jpg', book: 105, cap: '教材 §2 原文：方差性质与例题' }
    ],
    ch5: [
      { img: 'ppt5-27.png', ppt: 27, cap: '高尔顿钉板：随机位移之和' },
      { img: 'ppt5-38.png', ppt: 38, cap: '林德贝格—列维（独立同分布）定理' },
      { img: 'book-p124.jpg', book: 124, cap: '教材 §2 原文：中心极限定理的证明思路' }
    ],
    ch6: [
      { img: 'ppt6-29.png', ppt: 29, cap: '箱线图：五数概括与异常值' },
      { img: 'ppt6-48.png', ppt: 48, cap: 'χ² 分布的定义与密度' },
      { img: 'book-p140.jpg', book: 140, cap: '教材 §3 原文：统计量与经验分布函数' }
    ],
    ch7: [
      { img: 'ppt7-71.png', ppt: 71, cap: '单正态总体未知参数的置信区间总表' },
      { img: 'ppt7-25.png', ppt: 25, cap: '最大似然估计的求解步骤' },
      { img: 'book-p167.jpg', book: 167, cap: '教材例 1：糖果袋重量的置信区间' }
    ],
    ch8: [
      { img: 'ppt8-15.png', ppt: 15, cap: '两类错误：弃真 α 与取伪 β 的决策表' },
      { img: 'ppt8-33.png', ppt: 33, cap: 'σ 已知时均值检验的三种拒绝域' },
      { img: 'book-p186.jpg', book: 186, cap: '教材 §2 原文：均值检验的 Z 检验与 t 检验' }
    ]
  };

  /* ---------------- 附录 1：公式速查 ---------------- */
  const distTable = tbl({
    head: ['分布', '分布律 / 概率密度', 'E(X)', 'D(X)', '教材页'],
    rows: [
      ['0-1 分布 <i>b</i>(1,<i>p</i>)', '<i>P</i>{<i>X</i>=<i>k</i>} = <i>p<sup>k</sup></i>(1−<i>p</i>)<sup>1−<i>k</i></sup>，<i>k</i>=0,1', '<i>p</i>', '<i>p</i>(1−<i>p</i>)', '34'],
      ['二项分布 <i>b</i>(<i>n</i>,<i>p</i>)', '<i>C<sub>n</sub><sup>k</sup></i><i>p<sup>k</sup></i>(1−<i>p</i>)<sup><i>n</i>−<i>k</i></sup>', '<i>np</i>', '<i>np</i>(1−<i>p</i>)', '35'],
      ['泊松分布 π(λ)', 'λ<sup><i>k</i></sup><i>e</i><sup>−λ</sup>/<i>k</i>!', 'λ', 'λ', '40'],
      ['几何分布 <i>Ge</i>(<i>p</i>)', '(1−<i>p</i>)<sup><i>k</i>−1</sup><i>p</i>，<i>k</i>=1,2,…', '1/<i>p</i>', '(1−<i>p</i>)/<i>p</i><sup>2</sup>', '56'],
      ['超几何分布 <i>H</i>(<i>N</i>,<i>M</i>,<i>n</i>)', '<i>C<sub>M</sub><sup>k</sup></i><i>C</i><sub><i>N</i>−<i>M</i></sub><sup><i>n</i>−<i>k</i></sup> / <i>C<sub>N</sub><sup>n</sup></i>', '<i>nM</i>/<i>N</i>', '见教材 §2', '58'],
      ['均匀分布 <i>U</i>(<i>a</i>,<i>b</i>)', '1/(<i>b</i>−<i>a</i>)，<i>a</i>&lt;<i>x</i>&lt;<i>b</i>', '(<i>a</i>+<i>b</i>)/2', '(<i>b</i>−<i>a</i>)<sup>2</sup>/12', '69'],
      ['指数分布 <i>Exp</i>(θ)', '<i>e</i><sup>−<i>x</i>/θ</sup>/θ，<i>x</i>&gt;0', 'θ', 'θ<sup>2</sup>', '76'],
      ['正态分布 <i>N</i>(μ,σ<sup>2</sup>)', '标准密度见 §2.4', 'μ', 'σ<sup>2</sup>', '82']
    ],
    caption: '表 A-1 常见分布的分布律 / 密度与数字特征（页列为教材印刷页）'
  });

  const probTable = tbl({
    head: ['名称', '公式', '适用条件 / 备注'],
    rows: [
      ['对立事件', '<i>P</i>(<span class="ov">A</span>) = 1 − <i>P</i>(<i>A</i>)', '「至少」类问题首选'],
      ['减法', '<i>P</i>(<i>A</i>−<i>B</i>) = <i>P</i>(<i>A</i>) − <i>P</i>(<i>AB</i>)', '<i>AB</i> ⊂ <i>A</i>'],
      ['加法（一般）', '<i>P</i>(<i>A</i>∪<i>B</i>) = <i>P</i>(<i>A</i>)+<i>P</i>(<i>B</i>)−<i>P</i>(<i>AB</i>)', '无条件'],
      ['加法（互斥）', '<i>P</i>(<i>A</i>∪<i>B</i>) = <i>P</i>(<i>A</i>)+<i>P</i>(<i>B</i>)', '<i>AB</i>=∅'],
      ['三事件容斥', 'Σ<i>P</i> − Σ<i>P</i>(两两积) + <i>P</i>(<i>ABC</i>)', ''],
      ['条件概率', '<i>P</i>(<i>A</i>|<i>B</i>) = <i>P</i>(<i>AB</i>)/<i>P</i>(<i>B</i>)', '<i>P</i>(<i>B</i>)&gt;0'],
      ['乘法公式', '<i>P</i>(<i>AB</i>) = <i>P</i>(<i>A</i>)<i>P</i>(<i>B</i>|<i>A</i>)', '可推广到 <i>n</i> 个'],
      ['全概率公式', '<i>P</i>(<i>A</i>) = Σ<i>P</i>(<i>B<sub>i</sub></i>)<i>P</i>(<i>A</i>|<i>B<sub>i</sub></i>)', 'B<sub>i</sub> 为划分'],
      ['贝叶斯公式', '<i>P</i>(<i>B<sub>i</sub></i>|<i>A</i>) = <i>P</i>(<i>B<sub>i</sub></i>)<i>P</i>(<i>A</i>|<i>B<sub>i</sub></i>)/<i>P</i>(<i>A</i>)', '由果溯因'],
      ['独立性', '<i>P</i>(<i>AB</i>) = <i>P</i>(<i>A</i>)<i>P</i>(<i>B</i>)', '等价于 <i>P</i>(<i>A</i>|<i>B</i>)=<i>P</i>(<i>A</i>)'],
      ['伯努利概型', '<i>P<sub>n</sub></i>(<i>k</i>) = <i>C<sub>n</sub><sup>k</sup></i><i>p<sup>k</sup></i>(1−<i>p</i>)<sup><i>n</i>−<i>k</i></sup>', '独立重复 <i>n</i> 次'],
      ['切比雪夫', '<i>P</i>{|<i>X</i>−μ|≥ε} ≤ σ<sup>2</sup>/ε<sup>2</sup>', '分布未知也可用']
    ],
    caption: '表 A-2 概率计算常用公式'
  });

  const ciTable = tbl({
    head: ['待估参数', '条件', '枢轴量', '分布', '置信区间（置信度 1−α）'],
    rows: [
      ['μ', 'σ<sup>2</sup> 已知', '(<i>X̄</i>−μ)/(σ/√<i>n</i>)', '<i>N</i>(0,1)', '<i>X̄</i> ± <i>z</i><sub>α/2</sub>·σ/√<i>n</i>'],
      ['μ', 'σ<sup>2</sup> 未知', '(<i>X̄</i>−μ)/(<i>S</i>/√<i>n</i>)', '<i>t</i>(<i>n</i>−1)', '<i>X̄</i> ± <i>t</i><sub>α/2</sub>(<i>n</i>−1)·<i>S</i>/√<i>n</i>'],
      ['σ<sup>2</sup>', 'μ 未知', '(<i>n</i>−1)<i>S</i><sup>2</sup>/σ<sup>2</sup>', 'χ<sup>2</sup>(<i>n</i>−1)', '((<i>n</i>−1)<i>S</i><sup>2</sup>/χ<sup>2</sup><sub>α/2</sub>, (<i>n</i>−1)<i>S</i><sup>2</sup>/χ<sup>2</sup><sub>1−α/2</sub>)'],
      ['σ<sup>2</sup>', 'μ 已知', 'Σ(<i>X<sub>i</sub></i>−μ)<sup>2</sup>/σ<sup>2</sup>', 'χ<sup>2</sup>(<i>n</i>)', '(Σ(<i>X<sub>i</sub></i>−μ)<sup>2</sup>/χ<sup>2</sup><sub>α/2</sub>, Σ/χ<sup>2</sup><sub>1−α/2</sub>)'],
      ['μ<sub>1</sub>−μ<sub>2</sub>', '方差已知', '(<i>X̄</i>−<i>Ȳ</i>−(μ<sub>1</sub>−μ<sub>2</sub>))/√(σ<sub>1</sub><sup>2</sup>/<i>m</i>+σ<sub>2</sub><sup>2</sup>/<i>n</i>)', '<i>N</i>(0,1)', '(<i>X̄</i>−<i>Ȳ</i>) ± <i>z</i><sub>α/2</sub>√(σ<sub>1</sub><sup>2</sup>/<i>m</i>+σ<sub>2</sub><sup>2</sup>/<i>n</i>)'],
      ['μ<sub>1</sub>−μ<sub>2</sub>', '方差未知但相等', '(<i>X̄</i>−<i>Ȳ</i>−(μ<sub>1</sub>−μ<sub>2</sub>))/(<i>S<sub>w</sub></i>√(1/<i>m</i>+1/<i>n</i>))', '<i>t</i>(<i>m</i>+<i>n</i>−2)', '(<i>X̄</i>−<i>Ȳ</i>) ± <i>t</i><sub>α/2</sub>(<i>m</i>+<i>n</i>−2)<i>S<sub>w</sub></i>√(1/<i>m</i>+1/<i>n</i>)'],
      ['σ<sub>1</sub><sup>2</sup>/σ<sub>2</sub><sup>2</sup>', 'μ<sub>1</sub>, μ<sub>2</sub> 未知', '(<i>S</i><sub>1</sub><sup>2</sup>/σ<sub>1</sub><sup>2</sup>)/(<i>S</i><sub>2</sub><sup>2</sup>/σ<sub>2</sub><sup>2</sup>)', '<i>F</i>(<i>m</i>−1,<i>n</i>−1)', '(<i>S</i><sub>1</sub><sup>2</sup>/<i>S</i><sub>2</sub><sup>2</sup>)·(1/<i>F</i><sub>α/2</sub>, 1/<i>F</i><sub>1−α/2</sub>)']
    ],
    caption: '表 A-3 正态总体参数的区间估计（双侧）'
  });

  const htTable = tbl({
    head: ['检验对象', '条件', '检验统计量', 'H₀ 为真时分布', '拒绝域（水平 α）'],
    rows: [
      ['μ（单总体）', 'σ² 已知', 'Z = (X̄−μ₀)/(σ/√n)', 'N(0,1)', '双侧 |z| ≥ z<sub>α/2</sub>；右侧 z ≥ z<sub>α</sub>；左侧 z ≤ −z<sub>α</sub>'],
      ['μ（单总体）', 'σ² 未知', 't = (X̄−μ₀)/(S/√n)', 't(n−1)', '双侧 |t| ≥ t<sub>α/2</sub>(n−1)；单侧见教材表'],
      ['μ₁−μ₂', 'σ₁²=σ₂² 未知', 't = (X̄−Ȳ−(μ₁−μ₂))/(S<sub>w</sub>√(1/n₁+1/n₂))', 't(n₁+n₂−2)', '双侧 |t| ≥ t<sub>α/2</sub>(n₁+n₂−2)'],
      ['配对差 μ<sub>d</sub>', '成对数据', 't = d̄/(S<sub>d</sub>/√n)', 't(n−1)', '同上，对 d 做单总体 t 检验'],
      ['σ²（单总体）', 'μ 未知', 'χ² = (n−1)S²/σ₀²', 'χ²(n−1)', '双侧 χ² ≥ χ²<sub>α/2</sub> 或 χ² ≤ χ²<sub>1−α/2</sub>'],
      ['σ²（单总体）', 'μ 已知', 'χ² = Σ(X<sub>i</sub>−μ)²/σ₀²', 'χ²(n)', '同上，自由度 n'],
      ['σ₁²/σ₂²', 'μ₁, μ₂ 未知', 'F = S₁²/S₂²', 'F(n₁−1,n₂−1)', '双侧 F ≥ F<sub>α/2</sub> 或 F ≤ F<sub>1−α/2</sub>']
    ],
    caption: '表 A-4 假设检验统计量与拒绝域速查（单侧检验按教材相应表）'
  });

  KB.appendices.push({
    id: 'formula', no: 1, title: '公式速查表',
    sub: '常见分布、概率公式、区间估计、假设检验与分位点关系，考前最后一遍就看这里',
    body: `
      <p style="color:var(--ink2)">本表把八章里「必须背下来」的公式集中在一页。每一行都标了教材印刷页，点击右上角的页码按钮可回到原文。</p>
      ${distTable}
      ${probTable}
      ${ciTable}
      ${htTable}
      ${box('tip', '分位点关系（每年都会用到）', `<p><i>z</i><sub>1−α</sub> = −<i>z</i><sub>α</sub>；<i>t</i><sub>1−α</sub>(<i>n</i>) = −<i>t</i><sub>α</sub>(<i>n</i>)；<i>F</i><sub>1−α</sub>(<i>d</i><sub>1</sub>,<i>d</i><sub>2</sub>) = 1/<i>F</i><sub>α</sub>(<i>d</i><sub>2</sub>,<i>d</i><sub>1</sub>)。χ² 分布不对称，<i>χ</i><sup>2</sup><sub>1−α</sub>(<i>n</i>) 不能由 <i>χ</i><sup>2</sup><sub>α</sub>(<i>n</i>) 直接变号得到，需查表。</p>`)}
      ${box('warn', '两个最常写错的符号', '<p><i>S</i><sup>2</sup> 的分母是 <i>n</i>−1（无偏）；区间估计里用 <i>S</i>/√<i>n</i>，而枢轴量 (n−1)S²/σ² 的自由度也是 <i>n</i>−1。</p>')}
    `
  });

  /* ---------------- 附录 2：页码索引（自动生成） ---------------- */
  const QUIZ_PAGE = { ch1: 25, ch2: 55, ch3: 86, ch4: 115, ch5: 128, ch6: 149, ch7: 176, ch8: 215 };
  let idxRows = '';
  KB.chapters.forEach(c => {
    c.sections.forEach(s => {
      const ppt = s.ppt && s.ppt.length ? `p.${s.ppt[0]}${s.ppt[1] && s.ppt[1] !== s.ppt[0] ? '–' + s.ppt[1] : ''}` : '—';
      idxRows += `<tr>
        <td class="l"><a href="#/${c.id}/s${s.id}">${c.num} §${s.id} ${s.title}</a></td>
        <td>${s.book}</td>
        <td>${ppt}</td>
        <td>${(s.points || []).length}</td>
        <td>${(c.quiz || []).filter(q => q.sec === s.id).length}</td>
      </tr>`;
    });
    idxRows += `<tr style="background:var(--paper2)"><td class="l"><b>${c.num} 习题</b></td><td>${QUIZ_PAGE[c.id] || c.bookEnd}</td><td>—</td><td>—</td><td>${(c.quiz || []).length}</td></tr>`;
  });

  KB.appendices.push({
    id: 'index', no: 2, title: '页码索引', sub: '每节对应的教材印刷页、课件页码，一键跳回原文',
    body: `
      <p style="color:var(--ink2)">教材为《概率论与数理统计》第五版（高教社），下表「教材页」为<b>印刷页码</b>；点击节标题可直接跳到本册对应小节，节标题右侧的「教材 p.xx」按钮会打开 PDF 并定位到该页（PDF 页码 = 印刷页 + 15）。</p>
      <div class="tblwrap"><table class="tbl">
        <thead><tr><th class="l">章节</th><th>教材印刷页</th><th>课件页</th><th>知识点</th><th>习题</th></tr></thead>
        <tbody>${idxRows}</tbody>
      </table></div>
      ${box('tip', '怎么用这张表', '<p>复习时先看「教材页」回忆原文，再做本册习题；若某节的「习题」数偏少，说明该节以概念为主，重点回到知识卡和小结。</p>')}
    `
  });

  /* ---------------- 附录 3：高频考点与易错清单 ---------------- */
  const hot = [
    ['古典概型计数（取球 / 放球 / 分组）', '§1.4', 'ch1', '样本空间有序/无序要统一，分子分母同一口径'],
    ['全概率 + 贝叶斯（两阶段问题）', '§1.5', 'ch1', '先找完备事件组，画树状图；别把 P(A|B) 和 P(B|A) 弄反'],
    ['独立与互斥的区分', '§1.6', 'ch1', 'P(A)>0,P(B)>0 时二者不能同时成立'],
    ['分布函数求概率（四个公式）', '§2.3', 'ch2', 'P{X=a} = F(a) − F(a−0)，端点开闭别弄错'],
    ['密度求常数、求概率、求分布函数', '§2.4', 'ch2', '先由 ∫f=1 定常数；P 用积分，F 用变上限积分'],
    ['正态标准化与查表', '§2.4', 'ch2', 'Z=(X−μ)/σ；Φ(−x)=1−Φ(x)'],
    ['随机变量函数的分布（公式法）', '§2.5', 'ch2', '先看 g 是否单调；非单调用分布函数法，注意分段'],
    ['边缘分布与独立性判定', '§3.2 / §3.4', 'ch3', '连续型：f=f_X f_Y；离散型：p_ij = p_i·p_·j 对所有 i,j'],
    ['卷积公式 Z=X+Y', '§3.5', 'ch3', '被积函数非零区域决定积分限，画图最稳'],
    ['max / min 的分布', '§3.5', 'ch3', 'F_max = ΠF，F_min = 1−Π(1−F)'],
    ['E[g(X)] 直接算（不必求分布）', '§4.1', 'ch4', '离散 Σg(x)p，连续 ∫g(x)f dx'],
    ['方差公式 D(X)=E(X²)−[E(X)]²', '§4.2', 'ch4', '先算 E(X²) 再减，别忘平方'],
    ['协方差与相关系数', '§4.3', 'ch4', 'Cov=E(XY)−E(X)E(Y)；ρ 无量纲，|ρ|≤1'],
    ['不相关 ≠ 独立', '§4.3', 'ch4', 'ρ=0 只说明无线性关系；正态情形下二者等价'],
    ['切比雪夫不等式估计概率', '§4.2', 'ch4', 'P{|X−μ|≥ε} ≤ σ²/ε²，方向别反'],
    ['中心极限定理近似计算', '§5.2', 'ch5', '标准化后用 Φ；二项分布注意连续性修正'],
    ['统计量的数字特征 E(X̄), D(X̄), E(S²)', '§6.1', 'ch6', 'D(X̄)=σ²/n；E(S²)=σ²'],
    ['三大抽样分布与分位点', '§6.3', 'ch6', 't 对称、F 倒数关系、χ² 不对称'],
    ['矩估计与极大似然估计', '§7.1', 'ch7', 'MLE 先写似然再取对数求导；边界情形单独讨论'],
    ['无偏性 / 有效性 / 相合性', '§7.3', 'ch7', '无偏看期望，有效看方差，相合看依概率收敛'],
    ['正态总体均值与方差的区间估计', '§7.5', 'ch7', 'σ 已知用 z，未知用 t；方差用 χ²'],
    ['单侧置信区间', '§7.7', 'ch7', '把 α/2 换成 α，注意下限/上限方向'],
    ['假设检验的两类错误与显著性水平', '§8.1', 'ch8', 'α 弃真、β 取伪；n 固定时不能同时减小；控制 α'],
    ['单个总体均值的 Z / t 检验', '§8.2', 'ch8', 'σ 已知用 Z，σ 未知用 t(n−1)；单双侧拒绝域别写反'],
    ['两个总体均值差与配对 t 检验', '§8.2', 'ch8', '方差相等用合并方差 Sw；成对数据转化为差值 d 做单总体 t'],
    ['单个总体方差 χ² 检验与 F 检验', '§8.3', 'ch8', 'μ 未知用 χ²(n−1)、μ 已知用 χ²(n)；方差比用 F(n₁−1,n₂−1)'],
    ['p 值与第一类错误的关系', '§8.7', 'ch8', 'p 值 = 能拒绝 H0 的最小显著性水平；p ≤ α 拒绝 H0']
  ];
  const pitfalls = [
    ['P(A)=0 ⇏ A=∅', '连续型取单点概率为 0，但不是不可能事件', 'ch2'],
    ['互斥 ⇏ 独立', '互斥是集合关系，独立是概率关系', 'ch1'],
    ['P(A∪B)=P(A)+P(B) 只在互斥时成立', '一般要用加法公式减 P(AB)', 'ch1'],
    ['独立才可乘：E(XY)=E(X)E(Y) 需独立', '反之不成立（不相关未必独立）', 'ch4'],
    ['D(X−Y)=D(X)+D(Y) 需独立', '一般 D(X−Y)=D(X)+D(Y)−2Cov(X,Y)', 'ch4'],
    ['样本方差分母是 n−1', '除以 n 是有偏的', 'ch6'],
    ['S² 与 X̄ 独立只在正态总体下成立', '这是抽样分布定理的前提', 'ch6'],
    ['区间估计的置信度是对「方法」而言', '不是「这一个区间含 μ」的概率', 'ch7'],
    ['t 分布自由度是 n−1', '不是 n', 'ch7'],
    ['泊松定理要求 n 大 p 小，λ=np 适中', '一般 n≥20, p≤0.05 时近似较好', 'ch2'],
    ['接受 H₀ ≠ 证明 H₀ 为真', '只说明样本没有提供足够证据拒绝它', 'ch8'],
    ['α 与 β 在 n 固定时此消彼长', '要同时减小两类错误只能增大样本容量 n', 'ch8'],
    ['双侧检验用 z<sub>α</sub> 当临界值', '双侧应取 z<sub>α/2</sub>，单侧才用 z<sub>α</sub>', 'ch8'],
    ['p 值不是「H₀ 为真的概率」', 'p 值 = 在 H₀ 成立下出现当前或更极端样本的概率', 'ch8']
  ];

  KB.appendices.push({
    id: 'hot', no: 3, title: '高频考点 · 易错清单',
    sub: '覆盖八章的高频考点 + 易错点，冲刺复习用',
    body: `
      <h3 style="margin-top:8px">一、高频考点（按章节顺序）</h3>
      <p style="color:var(--ink2)">「重要程度」用星级表示：★★★★★ 为必考且高频。点击考点名可跳转到对应小节。</p>
      <div class="tblwrap"><table class="tbl">
        <thead><tr><th class="l">考点</th><th>位置</th><th class="l">关键提醒</th></tr></thead>
        <tbody>${hot.map(h => `<tr><td class="l"><a href="#/${h[2]}/s${h[1].replace('§', '').split(' ')[0]}">${h[0]}</a></td><td>${h[1]}</td><td class="l">${h[3]}</td></tr>`).join('')}</tbody>
      </table></div>
      <h3 style="margin-top:34px">二、易错清单</h3>
      <div class="tblwrap"><table class="tbl">
        <thead><tr><th class="l">易错点</th><th class="l">说明</th></tr></thead>
        <tbody>${pitfalls.map(p => `<tr><td class="l"><b>${p[0]}</b></td><td class="l">${p[1]}</td></tr>`).join('')}</tbody>
      </table></div>
      ${box('tip', '复习顺序建议', '<p>概念线：事件运算 → 条件概率/独立性 → 随机变量与分布 → 多维 → 数字特征 → 极限定理 → 统计推断。<br>计算线：古典/几何概型 → 分布律/密度/分布函数 → 卷积 → 期望方差 → 区间估计。<br>先按「概念线」过一遍知识卡，再按「计算线」刷习题，最后用附录 1 的公式表查漏。</p>')}
    `
  });

  /* ---------------- 附录 4：使用说明 ---------------- */
  KB.appendices.push({
    id: 'guide', no: 4, title: '使用说明', sub: '定位、标注、实验室、打印与数据保存',
    body: `
      <div class="box def"><span class="bt">一、定位到教材 / 课件</span>
        <p>每个知识点卡片右上角都有「教材 p.xx」「PPT p.xx」按钮，点击会在新标签页打开对应 PDF 并跳到该页；节标题右侧、章末原图集、附录页码索引里也有同样的链接。思维导图的每个节点也可点击——节点右侧的 p.xx 是该节在教材中的起始页。</p>
      </div>
      <div class="box def"><span class="bt">二、标注与笔记</span>
        <p>用鼠标选中任意正文文字，会弹出荧光笔工具条：选颜色即完成高亮；点「+ 笔记」可附一条文字说明。右下角「标注」按钮打开笔记抽屉，可跳转、删除、导出为 Markdown。标注保存在浏览器 localStorage 中，换浏览器或清缓存会丢失，重要笔记请及时导出。</p>
      </div>
      <div class="box def"><span class="bt">三、交互实验室</span>
        <p>标有「交互实验室」的卡片是可以用手操作的小程序（拖动滑块、点击按钮、自动模拟）。建议在电脑端使用；实验里的「观察要点」是结论，先动手再对结论，效果最好。所有图都是实时计算的，不是截图。</p>
      </div>
      <div class="box def"><span class="bt">四、习题与自测</span>
        <p>习题在每章末尾，按节分组，默认隐藏答案解析。点「显示答案与解析」查看；做过之后点右上角「✓ 掌握」，左侧章节计数会更新。可以「只看未掌握」进行二轮复习。</p>
      </div>
      <div class="box def"><span class="bt">五、打印 / 导出 PDF</span>
        <p>顶栏「打印 / PDF」会隐藏侧边栏、导航与按钮，展开全部答案与实验室图形，按 A4 排版输出。建议在打印对话框中选「另存为 PDF」，并勾选「背景图形」以保留底色。</p>
      </div>
      <div class="box warn"><span class="bt">六、注意</span>
        <p>本册是学习辅助材料，例题与定理均以教材、课件为准；页码按第五版（高教社）标注，若使用其他版本，请以章节标题为准。公式与结论如有疑问，欢迎以教材原文核对。</p>
      </div>
      <div class="box tip"><span class="bt">七、键盘快捷键</span>
        <p><span class="kbd">Ctrl</span> + <span class="kbd">K</span> 打开搜索；<span class="kbd">Esc</span> 关闭搜索/抽屉；浏览器 <span class="kbd">Ctrl</span> + <span class="kbd">P</span> 打印。</p>
      </div>
    `
  });

  /* ---------------- 附录 5：拓展 · 序贯贝叶斯 ---------------- */
  KB.appendices.push({
    id: 'bayes2', no: 5, title: '拓展 · 序贯贝叶斯',
    sub: '把「一次贝叶斯」变成「不断更新」：先验 → 证据 → 后验 → 新先验',
    body: `
      <p style="color:var(--ink2)">第一章的贝叶斯公式只处理「一次观测」。若证据是一条一条到来的——比如连续多次检测、逐个用户点击、逐帧传感器读数——就可以把<b>上一次的后验当作下一次的先验</b>，这就是序贯贝叶斯（sequential Bayesian updating）。它是贝叶斯统计、卡尔曼滤波、在线学习与 Thompson 采样的共同内核。</p>
      ${flow([
        { t: '先验 P(B)', sub: '上一次的后验' , cls: 'blue' },
        { t: '新证据 A<sub>k</sub>', sub: '本次观测结果' },
        { t: '贝叶斯更新', sub: 'P(B|A_k) ∝ P(A_k|B)·P(B)', cls: 'accent' },
        { t: '后验 P(B|A<sub>1</sub>…A<sub>k</sub>)', sub: '作为下一次的先验', cls: 'green' }
      ])}
      <p>与「一次算完」相比，序贯更新有两个好处：<b>①</b> 每来一条证据只需一次乘除，计算量恒定；<b>②</b> 先验很弱时，后验会被数据迅速「拉」到真值附近——这正是课堂上「阳性后患病概率从 0.018% 一路修正」那张图想说明的事。</p>
      <div class="box thm"><span class="bt">与本章的关系</span>
        <p>把 §1.5 的贝叶斯公式反复套用即可：P(B|A<sub>1</sub>A<sub>2</sub>) = P(B)P(A<sub>1</sub>|B)P(A<sub>2</sub>|B) / Σ<sub>j</sub>P(B<sub>j</sub>)P(A<sub>1</sub>|B<sub>j</sub>)P(A<sub>2</sub>|B<sub>j</sub>)，前提是「给定原因 B 时各次证据条件独立」。</p>
      </div>
      <div class="box ex"><span class="bt">配套材料（同目录）</span>
        <p>① 交互实验室：<a href="../概率论拓展2——序贯贝叶斯/序贯贝叶斯_交互实验室_v9_深色横版_高对比度.html" target="_blank" rel="noopener">序贯贝叶斯 · 证据流实验室</a>（深色横版，可逐步添加证据、观察后验曲线移动）。<br>
        ② 讲义：<code>序贯贝叶斯_讲例题强化版_v5.pptx</code>；<br>
        ③ 视频讲解：<code>序贯贝叶斯讲解.mp4</code>。</p>
      </div>
      <div class="box tip"><span class="bt">一句话总结</span>
        <p>贝叶斯公式是「一次信念修正」，序贯贝叶斯是「持续信念修正」——先验不是一成不变的，它会被每一条新证据改写。</p>
      </div>
    `
  });
})();
