/* ============================================================
   工程数学 · 第一部分 复变函数
   第一章 复数与复变函数
   课件：复变函数 第一章/1-1 ~ 1-4.pdf（王俊）
   ============================================================ */
KB.chapters.push({
  id: 'ch1', part: 'complex', num: '第一章', label: '第一章', title: '复数与复变函数',
  sub: '复数运算 → 复平面上的曲线与区域 → 复变函数与映射 → 极限与连续 → 复球面',
  desc: '把实数的运算扩张到复数域：先学会复数的四种表示与幂、方根，再把「点集」语言搬进复平面（区域、单连通），最后用 ε-δ 定义复变函数的极限与连续。这一章是全部复变函数的地基。',
  glyph: '壹',
  ppt: { f: '复变函数 第一章_1-1.pdf', pages: 34 },
  lede: '本章只做三件事：<b>算</b>（复数四则运算、乘幂开方）、<b>画</b>（把方程与不等式翻译成复平面上的点集）、<b>逼近</b>（极限与连续）。后面第二章的导数、第三章的积分，全部建立在「z 在复平面上可以沿任意方向逼近」这一点上——这正是复变函数与实变函数最根本的区别。',
  map: [
    { t: '复数及其运算', s: '1.1', p: 5, kids: ['代数式/三角式/指数式', '模与辐角主值', '乘除＝模乘除、角加减', '乘幂与棣莫弗公式', 'n 次方根：正 n 边形顶点'] },
    { t: '复平面上的曲线和区域', s: '1.2', p: 20, kids: ['F(x,y)=0 的复数写法', '简单曲线 · 光滑曲线', '内点/边界点/聚点', '区域＝连通开集', '单连通与多连通'] },
    { t: '复变函数与映射', s: '1.3', p: 60, kids: ['w=u+iv 的实虚部表示', '像与原像', 'w=z² 辐角加倍', 'w=z+1/z 把圆变椭圆'] },
    { t: '极限与连续', s: '1.4', p: 66, kids: ['复数列＝两个实数列', '极限与路径无关', 'Re z / z 极限不存在', '连续与 u、v 连续等价'] },
    { t: '复球面与无穷远点', s: '1.5', p: 31, kids: ['北极 N ↔ ∞', '扩充复平面', '∞ 的运算规定'] }
  ],
  sections: [
    /* ------------------------------------------------ §1.1 */
    {
      id: '1.1', title: '复数及其运算', ppt: [5, 30], pptFile: '复变函数 第一章_1-1.pdf',
      intro: '复数是复变函数的基本对象。这一节要做到：拿到一个复数，能立刻说出它的模、辐角主值，并在四种表示之间自由切换；反过来，看到几何条件能写出复数式。',
      goals: [
        '说出复数、实部、虚部、共轭复数的定义，掌握 i 的幂的周期性',
        '熟练计算模与辐角主值 arg z（四种象限情形），理解 Arg z 的多值性',
        '在代数式、几何式、三角式、指数式之间转换，并用「模乘除、角加减」做乘除法',
        '会用棣莫弗公式求乘幂，会用方根公式求 z 的 n 次方根并说明其几何分布',
        '掌握共轭与模的七条性质，特别是三角不等式'
      ],
      points: [
        {
          id: 'a', title: '复数的概念与四种表示法', level: 'core', stars: 5, role: '主要',
          tags: ['定义', '必考'], ppt: 5,
          body: `<p>设 <i>x</i>, <i>y</i> 为实数，称 <i>z</i> = <i>x</i> + i<i>y</i> 为<b>复数</b>，<i>x</i> = Re <i>z</i> 为实部，<i>y</i> = Im <i>z</i> 为虚部，i 为虚数单位（i<sup>2</sup> = −1）。当 <i>y</i> = 0 时为实数，当 <i>x</i> = 0 且 <i>y</i> ≠ 0 时为纯虚数。</p>
          ${fm('i<sup>4<i>n</i></sup> = 1，&nbsp; i<sup>4<i>n</i>+1</sup> = i，&nbsp; i<sup>4<i>n</i>+2</sup> = −1，&nbsp; i<sup>4<i>n</i>+3</sup> = −i')}
          <p>同一个复数有四种写法，考试中要按题目需要随时切换：</p>
          ${tbl({ head: ['表示法', '形式', '关键量', '最适合做什么'], rows: [
            ['代数式', '<i>z</i> = <i>x</i> + i<i>y</i>', '实部 x、虚部 y', '加减法、解方程、求实虚部'],
            ['几何式', '复平面上的点 (<i>x</i>, <i>y</i>) 或向量 <i>OP</i>', '位置、长度、方向', '判断点集、几何意义'],
            ['三角式', '<i>z</i> = <i>r</i>(cos <i>θ</i> + i sin <i>θ</i>)', '模 r、辐角 θ', '乘除、乘幂、开方'],
            ['指数式', '<i>z</i> = <i>r</i>e<sup>i<i>θ</i></sup>', '同上（欧拉公式）', '最省事的乘除与开方']
          ], caption: '表 1-1 复数的四种表示' })}
          ${box('tip', '为什么三角式最好用', '<p>设 <i>z</i><sub>1</sub> = <i>r</i><sub>1</sub>(cos <i>θ</i><sub>1</sub> + i sin <i>θ</i><sub>1</sub>)，<i>z</i><sub>2</sub> = <i>r</i><sub>2</sub>(cos <i>θ</i><sub>2</sub> + i sin <i>θ</i><sub>2</sub>)，则</p>'
            + '<p><i>z</i><sub>1</sub><i>z</i><sub>2</sub> = <i>r</i><sub>1</sub><i>r</i><sub>2</sub>[cos(<i>θ</i><sub>1</sub>+<i>θ</i><sub>2</sub>) + i sin(<i>θ</i><sub>1</sub>+<i>θ</i><sub>2</sub>)]，即 <b>模相乘、辐角相加</b>；除法则是<b>模相除、辐角相减</b>。用代数式做同样的乘法要展开半天，用指数式一行就完。</p>')}
          ${box('ex', '例 1-1　求模与辐角（课件 1-1 p.13）', '<p>求 <i>z</i><sub>1</sub> = (1 − i√3)/2 与 <i>z</i><sub>2</sub> = −1 的模和辐角。</p>'
            + '<p><b>思路</b>：先算 |<i>z</i>| = √(<i>x</i><sup>2</sup>+<i>y</i><sup>2</sup>)，再判断点在第几象限，用 arg 的分段公式。</p>'
            + '<p><b>解</b>：|<i>z</i><sub>1</sub>| = √(1/4 + 3/4) = 1；实部 1/2 &gt; 0，故 arg <i>z</i><sub>1</sub> = arctan(−√3) = −π/3。</p>'
            + '<p>|<i>z</i><sub>2</sub>| = 1；<i>z</i><sub>2</sub> = −1 在负实轴上，arg <i>z</i><sub>2</sub> = π。</p>'
            + '<p><b>答案</b>：|<i>z</i><sub>1</sub>| = 1，arg <i>z</i><sub>1</sub> = −π/3；|<i>z</i><sub>2</sub>| = 1，arg <i>z</i><sub>2</sub> = π（注意 Arg <i>z</i><sub>2</sub> = π + 2<i>k</i>π）。</p>'
            + '<p><b>易错</b>：负实轴的辐角取 π 而不是 0；arg 的值域是 (−π, π]，不是 [0, 2π)。</p>')}
          ${box('ex', '例 1-2　化三角式与指数式（课件 1-1 p.14）', '<p>把 <i>z</i><sub>1</sub> = 1 + i√3，<i>z</i><sub>2</sub> = −sin(π/3) − i cos(π/3) 化为三角式与指数式。</p>'
            + '<p><b>解</b>：|<i>z</i><sub>1</sub>| = 2，arg <i>z</i><sub>1</sub> = π/3，故 <i>z</i><sub>1</sub> = 2(cos π/3 + i sin π/3) = 2e<sup>iπ/3</sup>。</p>'
            + '<p><i>z</i><sub>2</sub> = −√3/2 − (1/2)i，|<i>z</i><sub>2</sub>| = 1；点在第三象限，arg <i>z</i><sub>2</sub> = arctan(1/√3) − π = −5π/6，故 <i>z</i><sub>2</sub> = cos(−5π/6) + i sin(−5π/6) = e<sup>−i5π/6</sup>。</p>'
            + '<p><b>方法</b>：先算模再定象限；<i>z</i><sub>2</sub> 这种「−sin − icos」的形式要先化成 <i>x</i> + i<i>y</i> 再判象限，不能直接读角。</p>')}`
        },
        {
          id: 'b', title: '模、辐角与辐角主值', level: 'core', stars: 5, role: '主要',
          tags: ['公式', '易错', '必考'], ppt: 9,
          body: `<p><b>模</b>：|<i>z</i>| = <i>r</i> = √(<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>)；<b>辐角</b>：以正实轴为始边、向量 <i>OP</i> 为终边的角，记为 Arg <i>z</i>，是多值的，Arg <i>z</i> = arg <i>z</i> + 2<i>k</i>π。主值 arg <i>z</i> ∈ (−π, π]：</p>
          ${fm('<i>arg</i> <i>z</i> = <span class="cases"><span class="brace">{</span><span class="rows">'
            + '<span class="row">arctan(<i>y</i>/<i>x</i>)，&nbsp; <i>x</i> &gt; 0</span>'
            + '<span class="row">π/2，&nbsp; <i>x</i> = 0，<i>y</i> &gt; 0</span>'
            + '<span class="row">−π/2，&nbsp; <i>x</i> = 0，<i>y</i> &lt; 0</span>'
            + '<span class="row">arctan(<i>y</i>/<i>x</i>) + π，&nbsp; <i>x</i> &lt; 0，<i>y</i> ≥ 0</span>'
            + '<span class="row">arctan(<i>y</i>/<i>x</i>) − π，&nbsp; <i>x</i> &lt; 0，<i>y</i> &lt; 0</span>'
            + '<span class="row">π，&nbsp; <i>x</i> &lt; 0，<i>y</i> = 0</span>'
            + '</span></span>')}
          <p>等价地，用反余弦统一表示（<i>z</i> ≠ 0）：</p>
          ${fm('arg <i>z</i> = arccos(<i>x</i>/|<i>z</i>|)（<i>y</i> ≥ 0）；&nbsp; arg <i>z</i> = −arccos(<i>x</i>/|<i>z</i>|)（<i>y</i> &lt; 0）')}
          ${box('warn', '四个最容易错的地方', '<ul><li><b>负实轴</b>：arg(−1) = π（不是 0，也不是 −π）。</li><li><b>虚轴</b>：arg(i) = π/2，arg(−i) = −π/2。</li><li><b>多值性</b>：arg(<i>z</i><sub>1</sub><i>z</i><sub>2</sub>) = arg <i>z</i><sub>1</sub> + arg <i>z</i><sub>2</sub> 只在模 2π 意义下成立，主值可能差 2π。</li><li>|<i>z</i>| 是实数，Arg 是角，两者不能混用。</li></ul>')}
          ${box('ex', '例 1-3　含参复数的模与辐角', '<p>设 <i>z</i> = 1 + i<i>a</i>（<i>a</i> 为实数），讨论其模与辐角。</p>'
            + '<p><b>解</b>：|<i>z</i>| = √(1 + <i>a</i><sup>2</sup>)。当 <i>a</i> &gt; 0 时 arg <i>z</i> = arctan <i>a</i> ∈ (0, π/2)；当 <i>a</i> = 0 时 arg <i>z</i> = 0；当 <i>a</i> &lt; 0 时 arg <i>z</i> = arctan <i>a</i> ∈ (−π/2, 0)。</p>'
            + '<p><b>要点</b>：这正是「<i>x</i> &gt; 0 时 arg <i>z</i> = arctan(<i>y</i>/<i>x</i>)」一条通吃的情形，不必分类。</p>')}`
        },
        {
          id: 'c', title: '四则运算与共轭的性质', level: 'key', stars: 4, role: '主要',
          tags: ['公式', '方法'], ppt: 17,
          body: `<p>设 <i>z</i><sub>1</sub> = <i>x</i><sub>1</sub> + i<i>y</i><sub>1</sub>，<i>z</i><sub>2</sub> = <i>x</i><sub>2</sub> + i<i>y</i><sub>2</sub>：</p>
          ${fm('<i>z</i><sub>1</sub> ± <i>z</i><sub>2</sub> = (<i>x</i><sub>1</sub> ± <i>x</i><sub>2</sub>) + i(<i>y</i><sub>1</sub> ± <i>y</i><sub>2</sub>)')}
          ${fm('<i>z</i><sub>1</sub><i>z</i><sub>2</sub> = (<i>x</i><sub>1</sub><i>x</i><sub>2</sub> − <i>y</i><sub>1</sub><i>y</i><sub>2</sub>) + i(<i>x</i><sub>1</sub><i>y</i><sub>2</sub> + <i>x</i><sub>2</sub><i>y</i><sub>1</sub>)')}
          ${fm('<span class="frac"><span class="num"><i>z</i><sub>1</sub></span><span class="den"><i>z</i><sub>2</sub></span></span> = <span class="frac"><span class="num"><i>x</i><sub>1</sub><i>x</i><sub>2</sub> + <i>y</i><sub>1</sub><i>y</i><sub>2</sub></span><span class="den"><i>x</i><sub>2</sub><sup>2</sup> + <i>y</i><sub>2</sub><sup>2</sup></span></span> + i<span class="frac"><span class="num"><i>x</i><sub>2</sub><i>y</i><sub>1</sub> − <i>x</i><sub>1</sub><i>y</i><sub>2</sub></span><span class="den"><i>x</i><sub>2</sub><sup>2</sup> + <i>y</i><sub>2</sub><sup>2</sup></span></span>')}
          <p>实际计算除法时<b>不要背上面这个式子</b>，直接「分子分母同乘分母的共轭」即可。</p>
          <p>共轭 <span class="ov"><i>z</i></span> = <i>x</i> − i<i>y</i> 的七条常用性质：</p>
          ${tbl({ head: ['编号', '性质', '用途'], rows: [
            ['(1)', '|<i>z</i>| = |<span class="ov"><i>z</i></span>|，<i>z</i><span class="ov"><i>z</i></span> = |<i>z</i>|<sup>2</sup>', '把模长转成乘法，最常用'],
            ['(2)', '<span class="ov"><i>z</i><sub>1</sub> ± <i>z</i><sub>2</sub></span> = <span class="ov"><i>z</i></span><sub>1</sub> ± <span class="ov"><i>z</i></span><sub>2</sub>', '共轭可拆加减'],
            ['(3)', '<span class="ov"><i>z</i><sub>1</sub><i>z</i><sub>2</sub></span> = <span class="ov"><i>z</i></span><sub>1</sub><span class="ov"><i>z</i></span><sub>2</sub>，<span class="ov">(<i>z</i><sub>1</sub>/<i>z</i><sub>2</sub>)</span> = <span class="ov"><i>z</i></span><sub>1</sub>/<span class="ov"><i>z</i></span><sub>2</sub>', '共轭可拆乘除'],
            ['(4)', '<i>z</i> + <span class="ov"><i>z</i></span> = 2Re <i>z</i>，<i>z</i> − <span class="ov"><i>z</i></span> = 2i Im <i>z</i>', '分离实虚部'],
            ['(5)', '|<i>z</i><sub>1</sub><i>z</i><sub>2</sub>| = |<i>z</i><sub>1</sub>||<i>z</i><sub>2</sub>|', '模可乘'],
            ['(6)', '|<i>z</i><sub>1</sub> + <i>z</i><sub>2</sub>| ≤ |<i>z</i><sub>1</sub>| + |<i>z</i><sub>2</sub>|；||<i>z</i><sub>1</sub>| − |<i>z</i><sub>2</sub>|| ≤ |<i>z</i><sub>1</sub> − <i>z</i><sub>2</sub>|', '三角不等式（几何：两边之和大于第三边）'],
            ['(7)', '|Re <i>z</i>| ≤ |<i>z</i>|，|Im <i>z</i>| ≤ |<i>z</i>|，|<i>z</i>| ≤ |<i>x</i>| + |<i>y</i>|', '放缩估计']
          ], caption: '表 1-2 共轭与模的性质' })}
          ${box('ex', '例 1-4　用共轭化简', '<p>设 <i>z</i> = <i>x</i> + i<i>y</i>，化简 <span class="frac"><span class="num"><i>z</i> − 1</span><span class="den"><i>z</i> + 1</span></span> 并求其实部。</p>'
            + '<p><b>解</b>：分子分母同乘 <span class="ov">(<i>z</i> + 1)</span>：</p>'
            + '<p><span class="frac"><span class="num"><i>z</i> − 1</span><span class="den"><i>z</i> + 1</span></span> = <span class="frac"><span class="num">(<i>z</i> − 1)(<span class="ov"><i>z</i></span> + 1)</span><span class="den">|<i>z</i> + 1|<sup>2</sup></span></span> = <span class="frac"><span class="num">|<i>z</i>|<sup>2</sup> − 1 + <i>z</i> − <span class="ov"><i>z</i></span></span><span class="den">(<i>x</i>+1)<sup>2</sup> + <i>y</i><sup>2</sup></span></span></p>'
            + '<p>由 <i>z</i> − <span class="ov"><i>z</i></span> = 2i<i>y</i>，得 Re <span class="frac"><span class="num"><i>z</i> − 1</span><span class="den"><i>z</i> + 1</span></span> = <span class="frac"><span class="num"><i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> − 1</span><span class="den">(<i>x</i>+1)<sup>2</sup> + <i>y</i><sup>2</sup></span></span>。</p>'
            + '<p><b>方法</b>：凡是出现 <i>z</i>、<span class="ov"><i>z</i></span> 混合的分式，第一步永远是「乘共轭、把分母变成实数」。</p>')}`
        },
        {
          id: 'd', title: '乘幂、棣莫弗公式与方根', level: 'core', stars: 5, role: '主要',
          tags: ['公式', '必考', '难点'], ppt: 19,
          body: `<p>设 <i>z</i> = <i>r</i>(cos <i>θ</i> + i sin <i>θ</i>)，<i>n</i> 为正整数，则</p>
          ${fm('<i>z</i><sup><i>n</i></sup> = <i>r</i><sup><i>n</i></sup>(cos <i>nθ</i> + i sin <i>nθ</i>) = <i>r</i><sup><i>n</i></sup>e<sup>i<i>nθ</i></sup>，&nbsp; |<i>z</i><sup><i>n</i></sup>| = |<i>z</i>|<sup><i>n</i></sup>，&nbsp; Arg <i>z</i><sup><i>n</i></sup> = <i>n</i> Arg <i>z</i>')}
          <p>特别地当 <i>r</i> = 1 时得到<b>棣莫弗公式</b>：</p>
          ${fm('(cos <i>θ</i> + i sin <i>θ</i>)<sup><i>n</i></sup> = cos <i>nθ</i> + i sin <i>nθ</i>')}
          <p>反过来，方程 <i>w</i><sup><i>n</i></sup> = <i>z</i>（<i>z</i> ≠ 0）恰有 <i>n</i> 个不同的根：</p>
          ${fm('<i>w<sub>k</sub></i> = <i>r</i><sup>1/<i>n</i></sup>[cos<span class="frac"><span class="num"><i>θ</i> + 2<i>k</i>π</span><span class="den"><i>n</i></span></span> + i sin<span class="frac"><span class="num"><i>θ</i> + 2<i>k</i>π</span><span class="den"><i>n</i></span></span>]，&nbsp; <i>k</i> = 0, 1, …, <i>n</i> − 1')}
          <p>几何上，这 <i>n</i> 个根是<b>以原点为中心、<i>r</i><sup>1/<i>n</i></sup> 为半径的圆的内接正 <i>n</i> 边形的顶点</b>，且辐角依次相差 2π/<i>n</i>。</p>
          ${box('tip', '口诀', '<p><b>乘方：模乘方、角乘 n；开方：模开 n 次、角分 n 份、绕圈 n 个。</b>开方时别忘了 <i>r</i> 也要开 <i>n</i> 次方（而且取正的实根），这是丢分最多的一步。</p>')}
          ${box('ex', '例 1-5　化简 (1+i)<sup>n</sup> + (1−i)<sup>n</sup>（课件 1-1 p.27）', '<p>化简 (<i>1</i>+i)<sup><i>n</i></sup> + (1−i)<sup><i>n</i></sup>。</p>'
            + '<p><b>思路</b>：1±i 的模都是 √2，辐角分别是 ±π/4，化成指数式后相加即可。</p>'
            + '<p><b>解</b>：1 + i = √2 e<sup>iπ/4</sup>，1 − i = √2 e<sup>−iπ/4</sup>，故</p>'
            + '<p>(1+i)<sup><i>n</i></sup> + (1−i)<sup><i>n</i></sup> = 2<sup><i>n</i>/2</sup>(e<sup>i<i>n</i>π/4</sup> + e<sup>−i<i>n</i>π/4</sup>) = 2<sup><i>n</i>/2</sup> · 2cos(<i>n</i>π/4) = 2<sup><i>n</i>/2+1</sup>cos(<i>n</i>π/4)。</p>'
            + '<p><b>答案</b>：2<sup><i>n</i>/2+1</sup> · cos(<i>n</i>π/4)。（<i>n</i> = 1 时得 √2·2cos(π/4) = 2 ✓，可用来检验。）</p>'
            + '<p><b>易错</b>：把 e<sup>i<i>n</i>π/4</sup> + e<sup>−i<i>n</i>π/4</sup> 写成 2sin 或漏掉 2 倍。</p>')}
          ${box('ex', '例 1-6　求 (1−i)<sup>1/3</sup>（课件 1-1 p.29）', '<p>计算 (1 − i)<sup>1/3</sup> 的全部值。</p>'
            + '<p><b>解</b>：1 − i = √2 e<sup>−iπ/4</sup>，模开三次方得 2<sup>1/6</sup>，辐角分三份：</p>'
            + '<p><i>w<sub>k</sub></i> = 2<sup>1/6</sup> e<sup>i(−π/4+2<i>k</i>π)/3</sup>，<i>k</i> = 0, 1, 2，即</p>'
            + '<p><i>w</i><sub>0</sub> = 2<sup>1/6</sup>(cos(−π/12) + i sin(−π/12))，<i>w</i><sub>1</sub> = 2<sup>1/6</sup>(cos(7π/12) + i sin(7π/12))，<i>w</i><sub>2</sub> = 2<sup>1/6</sup>(cos(5π/4) + i sin(5π/4))。</p>'
            + '<p><b>验算</b>：三者辐角 −π/12、7π/12、15π/12 = 5π/4，相邻差 2π/3，构成内接正三角形 ✓。</p>'
            + '<p><b>方法</b>：开 <i>n</i> 次方只取 <i>k</i> = 0, 1, …, <i>n</i>−1；<i>k</i> 取其他整数只是重复。</p>')}`
        },
        {
          id: 'e', title: '几何意义：旋转、伸缩与轨迹', level: 'key', stars: 4, role: '主要',
          tags: ['方法', '直观'], ppt: 4,
          body: `<p>把复数看成向量后，四则运算都有清晰的几何含义，这是解「点集」题的关键：</p>
          ${tbl({ head: ['运算', '几何意义'], firstLeft: false, rows: [
            ['<i>z</i> + <i>a</i>', '把 <i>z</i> 平移向量 <i>a</i>'],
            ['<i>z</i> − <i>z</i><sub>0</sub>', '从 <i>z</i><sub>0</sub> 指向 <i>z</i> 的向量；|<i>z</i> − <i>z</i><sub>0</sub>| 就是两点的距离'],
            ['e<sup>i<i>θ</i></sup><i>z</i>', '把 <i>z</i> 绕原点<b>旋转</b> <i>θ</i>（不改变长度）'],
            ['i<i>z</i>', '把 <i>z</i> 逆时针旋转 π/2'],
            ['<i>a</i><i>z</i>（<i>a</i> &gt; 0 实数）', '把 <i>z</i> 沿径向<b>伸缩</b> <i>a</i> 倍'],
            ['<i>c</i><i>z</i>（<i>c</i> ≠ 0 复数）', '旋转 arg <i>c</i> 再伸缩 |<i>c</i>| 倍（相似变换）']
          ], caption: '表 1-3 复数运算的几何意义' })}
          ${fm('|<i>z</i> − <i>z</i><sub>0</sub>| = <i>R</i> ⟺ 以 <i>z</i><sub>0</sub> 为心、<i>R</i> 为半径的圆')}
          ${fm('|<i>z</i> − <i>a</i>| = |<i>z</i> − <i>b</i>| ⟺ 线段 <i>ab</i> 的垂直平分线')}
          ${box('ex', '例 1-7　把几何条件写成复数方程（课件 1-2 p.6）', '<p>指出满足 |<i>z</i> − i| = |<i>z</i> + 1| 的点集。</p>'
            + '<p><b>解</b>：这是「到 i（点 (0,1)）与到 −1（点 (−1,0)）等距」的点的集合，即两点连线的中垂线。</p>'
            + '<p>代数验证：<i>x</i><sup>2</sup> + (<i>y</i>−1)<sup>2</sup> = (<i>x</i>+1)<sup>2</sup> + <i>y</i><sup>2</sup> ⟹ <i>x</i><sup>2</sup>+<i>y</i><sup>2</sup>−2<i>y</i>+1 = <i>x</i><sup>2</sup>+2<i>x</i>+1+<i>y</i><sup>2</sup> ⟹ <i>y</i> = −<i>x</i>。</p>'
            + '<p><b>答案</b>：直线 <i>y</i> = −<i>x</i>。</p>'
            + '<p><b>方法</b>：几何一眼看出答案，代数用来验证；两者都要会，考试写哪一种都算对。</p>')}`
        }
      ],
      summary: {
        must: ['四种表示：代数、几何、三角 r(cosθ+isinθ)、指数 re<sup>iθ</sup>', '|z|=√(x²+y²)；arg z ∈ (−π,π]，负实轴取 π', '乘除：模乘除、角加减', 'z<sup>n</sup> = r<sup>n</sup>(cos nθ + i sin nθ)；ⁿ√z 有 n 个根，正 n 边形', 'z·z̄=|z|²、|z₁+z₂|≤|z₁|+|z₂|'],
        pit: ['把负实轴的辐角写成 0 或 −π', '开方时只取一个根（少写 n−1 个）', '开方时忘记对模开 n 次方', '把 arg(z₁z₂)=arg z₁+arg z₂ 当成精确等式（差 2kπ）', '共轭只对实部取反（应实部不变、虚部变号）'],
        method: ['见到 z、z̄ 混合 → 乘共轭化实分母', '见到高次幂 → 化指数式', '见到「距离」「到两点等距」→ 几何翻译成轨迹', '见到 |z|=1 之类条件 → 设 z=e<sup>iθ</sup> 或 z=cosθ+isinθ'],
        link: ['下一节把「复数」升级成「复平面上的点集」，为定义区域（解析函数的前提）做准备。']
      }
    },

    /* ------------------------------------------------ §1.2 */
    {
      id: '1.2', title: '复平面上的曲线和区域', ppt: [20, 29], pptFile: '复变函数 第一章_1-2.pdf',
      intro: '复变函数要讨论「在某个区域内解析」，所以必须先会用复数语言描述点集。本节把中学的轨迹问题、点集拓扑概念一次讲清。',
      goals: [
        '把直角坐标方程 F(x,y)=0 改写成 z、z̄ 的方程，也能反向翻译',
        '说出连续曲线、简单曲线、简单闭曲线、光滑曲线的定义并会判断',
        '掌握邻域、内点、外点、边界点、聚点、孤立点的定义',
        '区分开集、闭集、有界集，理解「区域＝连通开集」',
        '判断单连通域与多连通域，会把不等式区域画出来并描述其有界性、连通性'
      ],
      points: [
        {
          id: 'a', title: '曲线方程的复数形式', level: 'key', stars: 4, role: '主要',
          tags: ['方法', '公式'], ppt: 4,
          body: `<p>由 <i>x</i> = (<i>z</i> + <span class="ov"><i>z</i></span>)/2，<i>y</i> = (<i>z</i> − <span class="ov"><i>z</i></span>)/(2i)，任何实方程 <i>F</i>(<i>x</i>, <i>y</i>) = 0 都可以写成</p>
          ${fm('<i>F</i>(<span class="frac"><span class="num"><i>z</i> + <span class="ov"><i>z</i></span></span><span class="den">2</span></span>, <span class="frac"><span class="num"><i>z</i> − <span class="ov"><i>z</i></span></span><span class="den">2i</span></span>) = 0')}
          <p>常见曲线的标准复数形式：</p>
          ${tbl({ head: ['几何对象', '复数方程', '备注'], rows: [
            ['圆（心 <i>z</i><sub>0</sub>，半径 <i>R</i>）', '|<i>z</i> − <i>z</i><sub>0</sub>| = <i>R</i>', '最常用'],
            ['圆内部 / 外部', '|<i>z</i> − <i>z</i><sub>0</sub>| &lt; <i>R</i> / &gt; <i>R</i>', '区域题必备'],
            ['垂直平分线', '|<i>z</i> − <i>a</i>| = |<i>z</i> − <i>b</i>|', '两点等距'],
            ['椭圆', '|<i>z</i> − <i>a</i>| + |<i>z</i> − <i>b</i>| = 2<i>a</i><sub>0</sub>', '到两焦点距离和为常数'],
            ['双曲线一支', '|<i>z</i> − <i>a</i>| − |<i>z</i> − <i>b</i>| = ±2<i>a</i><sub>0</sub>', '到两焦点距离差为常数'],
            ['射线', 'arg(<i>z</i> − <i>z</i><sub>0</sub>) = <i>θ</i><sub>0</sub>', '注意方向与端点'],
            ['角形域', '<i>θ</i><sub>1</sub> &lt; arg <i>z</i> &lt; <i>θ</i><sub>2</sub>', '两条射线夹出的区域']
          ], caption: '表 1-4 常见曲线与区域的复数表示' })}
          ${box('tip', '翻译技巧', '<p>看到 |<i>z</i> − <i>a</i>| 就想「<i>z</i> 到 <i>a</i> 的距离」；看到 Re、Im 就先设 <i>z</i> = <i>x</i> + i<i>y</i> 拆成实虚部；遇到 |<i>z</i>|<sup>2</sup> 立刻用 <i>z</i><span class="ov"><i>z</i></span> 替。</p>')}`
        },
        {
          id: 'b', title: '简单曲线与光滑曲线', level: 'basic', stars: 3, role: '主要',
          tags: ['定义'], ppt: 10,
          body: `<p>设曲线 <i>C</i> 由参数方程 <i>z</i> = <i>z</i>(<i>t</i>) = <i>x</i>(<i>t</i>) + i<i>y</i>(<i>t</i>)（<i>α</i> ≤ <i>t</i> ≤ <i>β</i>）给出。</p>
          ${tbl({ head: ['名称', '定义', '直观'], rows: [
            ['连续曲线', '<i>x</i>(<i>t</i>)、<i>y</i>(<i>t</i>) 在 [<i>α</i>,<i>β</i>] 上连续', '一笔画下来不断'],
            ['简单曲线', '<i>t</i><sub>1</sub> ≠ <i>t</i><sub>2</sub> ⟹ <i>z</i>(<i>t</i><sub>1</sub>) ≠ <i>z</i>(<i>t</i><sub>2</sub>)（端点除外）', '自身不相交'],
            ['简单闭曲线', '简单曲线且 <i>z</i>(<i>α</i>) = <i>z</i>(<i>β</i>)', '首尾相接的圈'],
            ['光滑曲线', '<i>z</i>′(<i>t</i>) 连续且 <i>z</i>′(<i>t</i>) ≠ 0', '有连续转动的切线'],
            ['逐段光滑', '由有限条光滑曲线首尾相接', '多边形边界']
          ], caption: '表 1-5 曲线的分类' })}
          ${box('warn', '注意', '<p>「简单」只排除<b>自交</b>，不排除「闭合」；「光滑」要求 <i>z</i>′(<i>t</i>) ≠ 0，所以尖点（如 <i>z</i> = <i>t</i><sup>2</sup> + i<i>t</i><sup>3</sup> 在原点）处不光滑。第三、五章讲柯西定理时，「逐段光滑的简单闭曲线」是最常见的积分路径。</p>')}`
        },
        {
          id: 'c', title: '点集拓扑：邻域、内点、边界点、聚点', level: 'key', stars: 4, role: '主要',
          tags: ['定义', '易错'], ppt: 12,
          body: `<p><b>邻域</b>：<i>N</i><sub><i>δ</i></sub>(<i>z</i><sub>0</sub>) = {<i>z</i> : |<i>z</i> − <i>z</i><sub>0</sub>| &lt; <i>δ</i>}；<b>去心邻域</b>：0 &lt; |<i>z</i> − <i>z</i><sub>0</sub>| &lt; <i>δ</i>。</p>
          <p>设 <i>E</i> 为点集，<i>z</i><sub>0</sub> 为平面上一点：</p>
          ${tbl({ head: ['概念', '定义', '一句话'], rows: [
            ['内点', '存在 <i>N</i><sub><i>δ</i></sub>(<i>z</i><sub>0</sub>) ⊂ <i>E</i>', '连同周围一圈都在 E 内'],
            ['外点', '存在 <i>N</i><sub><i>δ</i></sub>(<i>z</i><sub>0</sub>) ∩ <i>E</i> = ∅', '连同周围一圈都在 E 外'],
            ['边界点', '任一邻域内既有 E 的点、又有不属于 E 的点', '骑在边界上'],
            ['聚点', '任一去心邻域内都含 E 的点', '能被 E 中的点无限逼近'],
            ['孤立点', '<i>z</i><sub>0</sub> ∈ <i>E</i>，但某去心邻域与 E 无交', '孤零零地属于 E']
          ], caption: '表 1-6 点的分类' })}
          ${box('tip', '聚点定理（很爱考）', '<p><i>z</i><sub>0</sub> 是 <i>E</i> 的聚点 ⟺ 存在 <i>E</i> 中互异的点列 <i>z<sub>n</sub></i> → <i>z</i><sub>0</sub>。这就是为下一节「极限」铺路：极限存在与否，只看在<b>聚点</b>处。</p>')}
          ${box('warn', '易混', '<p>聚点不一定是内点（边界点也可以是聚点）；聚点不必属于 E（例如 E = {|<i>z</i>| &lt; 1} 的边界点 1 是聚点但不属于 E）。孤立点一定属于 E，但一定不是聚点。</p>')}`
        },
        {
          id: 'd', title: '区域：连通开集、单连通与多连通', level: 'core', stars: 5, role: '主要',
          tags: ['定义', '必考'], ppt: 15,
          body: `<p><b>开集</b>：所有点都是内点；<b>闭集</b>：所有聚点都属于该集；<b>有界集</b>：存在 <i>M</i> 使所有 |<i>z</i>| ≤ <i>M</i>。</p>
          ${box('def', '区域的定义', '<p><b>区域</b>（开区域）＝ 连通的开集；<b>闭区域</b>＝ 区域 ∪ 其边界。所谓连通，指区域内任意两点可用一条完全落在区域内的折线连接。</p>')}
          ${box('def', '单连通与多连通', '<p>区域 <i>B</i> 内任作一条简单闭曲线，若曲线<b>内部</b>总属于 <i>B</i>，称 <i>B</i> 为<b>单连通域</b>；否则称为<b>多连通域</b>。</p>'
            + '<p>直观判别：区域「没有洞」是单连通；「有洞」是多连通。圆盘 |<i>z</i>| &lt; 1 单连通；圆环 1 &lt; |<i>z</i>| &lt; 2 是多连通（二连通）；|<i>z</i>| &gt; 1 也是多连通（洞是单位圆盘）。</p>')}
          ${box('ex', '例 1-8　判断区域（课件 1-2 p.17）', '<p>指明下列不等式所确定区域的<b>有界性</b>与<b>连通性</b>：</p>'
            + '<p>(1) Re(<i>z</i><sup>2</sup>) ≤ 1；(2) arg <i>z</i> &lt; π/3；(3) 1/|<i>z</i>| &lt; 3；(4) |<i>z</i>−1| + |<i>z</i>+1| &lt; 4；(5) |<i>z</i>−1|·|<i>z</i>+1| &lt; 1。</p>'
            + '<p><b>解</b>：</p>'
            + '<p>(1) Re(<i>z</i><sup>2</sup>) = <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup>，故 <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup> ≤ 1 是双曲线 <i>x</i><sup>2</sup>−<i>y</i><sup>2</sup>=1 两支之间的区域，<b>无界、单连通</b>。</p>'
            + '<p>(2) −π &lt; arg <i>z</i> &lt; π/3 是张角为 4π/3 的角形域，<b>无界、单连通</b>。</p>'
            + '<p>(3) 1/|<i>z</i>| &lt; 3 ⟺ |<i>z</i>| &gt; 1/3，是圆外的部分，<b>无界、多连通</b>（中间挖掉了圆盘）。</p>'
            + '<p>(4) 到 ±1 距离之和小于 4，是椭圆内部（<i>a</i> = 2，<i>c</i> = 1，<i>b</i> = √3，即 <i>x</i><sup>2</sup>/4 + <i>y</i><sup>2</sup>/3 &lt; 1），<b>有界、单连通</b>。</p>'
            + '<p>(5) 令 <i>z</i> = <i>r</i>e<sup>i<i>θ</i></sup>，边界方程化简为 <i>r</i><sup>2</sup> = 2cos 2<i>θ</i>，是双纽线，其内部<b>有界、单连通</b>。</p>'
            + '<p><b>易错</b>：判断连通性时一定要想「区域里有没有洞」，而不是「图形是不是一块」；圆外 |<i>z</i>|&gt;1/3 看起来是一整块，但它在扩充复平面上围住了被挖掉的圆盘，故为多连通。</p>')}`
        }
      ],
      summary: {
        must: ['区域＝连通开集；闭区域＝区域∪边界', '|<i>z</i>−<i>z</i><sub>0</sub>|=R 圆；|z−a|=|z−b| 中垂线；|z−a|+|z−b|=2a 椭圆', '简单曲线不自交，简单闭曲线首尾相接', '单连通＝无洞，多连通＝有洞'],
        pit: ['把「圆外」当成单连通', '混淆内点与聚点、边界点与不属于集合的点', '把 arg z 的范围写成 [0,2π)', '忘记「区域必须是开集」——含边界的不是区域'],
        method: ['判断区域：先画边界（把不等式取等号），再取一个试点确定在哪一侧', '判断有界：看是否存在 M 使区域含于 |z|≤M', '判断连通：看区域内是否有简单闭曲线围住外部点'],
        link: ['第二章的「解析」要求函数在<b>区域</b>内每点可导，所以区域概念是解析函数定义的前提。']
      }
    },

    /* ------------------------------------------------ §1.3 */
    {
      id: '1.3', title: '复变函数与映射', ppt: [3, 9], pptFile: '复变函数 第一章_1-3.pdf',
      intro: '复变函数既可以看成「数到数」，也可以看成「平面到平面」的映射。后者是复变函数独有的视角，也是后面保角映射的基础。',
      goals: [
        '说出复变函数的定义、单值与多值、定义域与值域',
        '把 w=f(z) 写成 u(x,y)+iv(x,y) 的形式，判断其单值性',
        '理解映射、像、原像的概念，会由 z 平面图形求 w 平面图形',
        '掌握求「象」的三步法，并能处理 w=z²、w=z+1/z 等典型映射'
      ],
      points: [
        {
          id: 'a', title: '复变函数的定义与两种表示', level: 'core', stars: 5, role: '主要',
          tags: ['定义', '必考'], ppt: 4,
          body: `<p>设 <i>G</i> 是复数集。若对 <i>G</i> 中每个 <i>z</i>，按某法则有确定的 <i>w</i> 与之对应，称 <i>w</i> 是 <i>z</i> 的<b>复变函数</b>，记 <i>w</i> = <i>f</i>(<i>z</i>)，<i>G</i> 为定义域。</p>
          <p>两种等价写法（做题时按需要切换）：</p>
          ${fm('<i>w</i> = <i>f</i>(<i>z</i>) = <i>u</i>(<i>x</i>, <i>y</i>) + i<i>v</i>(<i>x</i>, <i>y</i>)，&nbsp; 或 &nbsp; <i>w</i> = <i>P</i>(<i>r</i>, <i>θ</i>) + i<i>Q</i>(<i>r</i>, <i>θ</i>)')}
          ${box('tip', '关键认识', '<p>一个复变函数 <b>等价于两个二元实函数</b> <i>u</i>(<i>x</i>,<i>y</i>)、<i>v</i>(<i>x</i>,<i>y</i>)。所以「复变函数的极限、连续、可导」最终都要落到 <i>u</i>、<i>v</i> 上讨论——第二章的柯西–黎曼方程正是这样来的。</p>')}
          ${box('ex', '例 1-9　求实部与虚部', '<p>设 <i>w</i> = <i>z</i><sup>2</sup> + 2i<span class="ov"><i>z</i></span>，写出 <i>u</i>、<i>v</i>。</p>'
            + '<p><b>解</b>：<i>z</i><sup>2</sup> = (<i>x</i><sup>2</sup> − <i>y</i><sup>2</sup>) + 2i<i>xy</i>，2i<span class="ov"><i>z</i></span> = 2i(<i>x</i> − i<i>y</i>) = 2<i>y</i> + 2i<i>x</i>，故</p>'
            + '<p><i>u</i> = <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup> + 2<i>y</i>，<i>v</i> = 2<i>xy</i> + 2<i>x</i>。</p>'
            + '<p><b>易错</b>：把 <span class="ov"><i>z</i></span> 只对 <i>y</i> 变号却忘了 i<i>y</i> 中的 i 也要参与乘法的符号变化。</p>')}`
        },
        {
          id: 'b', title: '映射：像、原像与三步法', level: 'key', stars: 4, role: '主要',
          tags: ['方法', '重点'], ppt: 6,
          body: `<p>把 <i>z</i> 平面上的点集 <i>G</i> 按 <i>w</i> = <i>f</i>(<i>z</i>) 变到 <i>w</i> 平面上的点集 <i>G</i>*，称 <i>G</i>* 为 <i>G</i> 的<b>像</b>，<i>G</i> 为 <i>G</i>* 的<b>原像</b>。</p>
          ${fm('<i>w</i> = <i>z</i><sup>2</sup>：|z| = <i>r</i>，arg <i>z</i> = <i>θ</i> ⟹ |<i>w</i>| = <i>r</i><sup>2</sup>，arg <i>w</i> = 2<i>θ</i>')}
          <p>所以 <i>w</i> = <i>z</i><sup>2</sup> 把角形域「放大」成两倍张角：张角为 <i>α</i> 的角形域映成张角 2<i>α</i> 的角形域。</p>
          ${box('tip', '求「象」的三步法（课件 1-3 p.9 总结）', '<ol><li>写出 <i>x</i> 与 <i>y</i> 满足的关系（原像的边界方程）；</li><li>借助映射写出 <i>u</i>、<i>v</i> 用 <i>x</i>、<i>y</i>（或 <i>r</i>、<i>θ</i>）表示的式子；</li><li>消去 <i>x</i>、<i>y</i>，得到 <i>u</i>、<i>v</i> 之间的关系，即象的方程。</li></ol>'
            + '<p>若原像是参数形式，最后一般化成参数形式的椭圆/圆/直线。</p>')}
          ${box('ex', '例 1-10　w = z + 1/z 把圆映成椭圆（课件 1-3 p.7）', '<p>求映射 <i>w</i> = <i>z</i> + 1/<i>z</i> 下圆周 |<i>z</i>| = 2 的象。</p>'
            + '<p><b>解</b>：令 <i>z</i> = 2e<sup>i<i>θ</i></sup>，则 1/<i>z</i> = (1/2)e<sup>−i<i>θ</i></sup>，于是</p>'
            + '<p><i>w</i> = 2e<sup>i<i>θ</i></sup> + (1/2)e<sup>−i<i>θ</i></sup> = (2 + 1/2)cos <i>θ</i> + i(2 − 1/2)sin <i>θ</i> = (5/2)cos <i>θ</i> + i(3/2)sin <i>θ</i>。</p>'
            + '<p>故 <i>u</i> = (5/2)cos <i>θ</i>，<i>v</i> = (3/2)sin <i>θ</i>，消去 <i>θ</i> 得</p>'
            + '<p><span class="frac"><span class="num"><i>u</i><sup>2</sup></span><span class="den">(5/2)<sup>2</sup></span></span> + <span class="frac"><span class="num"><i>v</i><sup>2</sup></span><span class="den">(3/2)<sup>2</sup></span></span> = 1，即长半轴 5/2、短半轴 3/2 的椭圆。</p>'
            + '<p><b>方法</b>：遇到 |<i>z</i>| = <i>R</i> 的圆周，一律设 <i>z</i> = <i>R</i>e<sup>i<i>θ</i></sup>；遇到 1/<i>z</i> 就用 1/<i>z</i> = (1/<i>R</i>)e<sup>−i<i>θ</i></sup>（共轭性质 |<i>z</i>|<sup>2</sup> = <i>z</i><span class="ov"><i>z</i></span>）。</p>'
            + '<p><b>易错</b>：直接用 <i>u</i> + i<i>v</i> = <i>x</i> + i<i>y</i> + (<i>x</i> − i<i>y</i>)/(<i>x</i><sup>2</sup>+<i>y</i><sup>2</sup>) 硬消元，会陷入高次方程；用指数式两行搞定。</p>')}`
        }
      ],
      summary: {
        must: ['w=f(z)=u(x,y)+iv(x,y)，复变函数＝两个二元实函数', '映射的像与原像；w=z² 使辐角加倍', '求象三步：原像边界 → u,v 表达式 → 消参'],
        pit: ['把多值函数当单值处理（如 w=√z、w=Ln z）', '求象时忘记「区域」也要取对应的侧（内部/外部）', '混淆 z 平面与 w 平面'],
        method: ['圆周 → 设 z=Re<sup>iθ</sup>；直线 → 设 z=x+iy 或 z=t 参数', '出现 1/z → 用 z̄/|z|² 或 r⁻¹e<sup>−iθ</sup>'],
        link: ['映射的「保角性」在第二章讲解析函数时给出：解析且导数非零处，映射局部是旋转+伸缩。']
      }
    },

    /* ------------------------------------------------ §1.4 */
    {
      id: '1.4', title: '复变函数的极限与连续', ppt: [3, 14], pptFile: '复变函数 第一章_1-4.pdf',
      intro: '复变函数的极限与实函数最大的不同：z 可以沿<b>任意路径</b>趋于 z₀。因此「沿某条路径有极限」不能说明极限存在，必须证明与路径无关。',
      goals: [
        '说出复数列收敛的定义，并会化为两个实数列判断',
        '叙述复变函数极限的 ε-δ 定义，说明「方式任意」的含义',
        '会用「沿不同路径得到不同极限」证明极限不存在',
        '掌握极限与连续的四则运算法则，理解连续与 u、v 连续的等价性'
      ],
      points: [
        {
          id: 'a', title: '复数列的极限', level: 'basic', stars: 3, role: '主要',
          tags: ['定义'], ppt: 3,
          body: `<p>复数列 <i>z<sub>n</sub></i> = <i>x<sub>n</sub></i> + i<i>y<sub>n</sub></i> 收敛于 <i>z</i><sub>0</sub> = <i>x</i><sub>0</sub> + i<i>y</i><sub>0</sub> 是指：对任意 <i>ε</i> &gt; 0，存在 <i>N</i>，当 <i>n</i> &gt; <i>N</i> 时 |<i>z<sub>n</sub></i> − <i>z</i><sub>0</sub>| &lt; <i>ε</i>。</p>
          ${box('thm', '收敛的等价条件', '<p>lim<sub><i>n</i>→∞</sub> <i>z<sub>n</sub></i> = <i>z</i><sub>0</sub> ⟺ lim <i>x<sub>n</sub></i> = <i>x</i><sub>0</sub> <b>且</b> lim <i>y<sub>n</sub></i> = <i>y</i><sub>0</sub>。</p>'
            + '<p>即：复数列收敛 ⟺ 实部、虚部两个实数列都收敛。于是实数列的所有结论（柯西准则、有界性等）都能搬过来。</p>')}`
        },
        {
          id: 'b', title: '函数极限与「路径无关」', level: 'core', stars: 5, role: '主要',
          tags: ['定义', '必考', '难点'], ppt: 4,
          body: `<p>设 <i>f</i> 在 <i>z</i><sub>0</sub> 的某去心邻域内有定义，<i>z</i><sub>0</sub> 是定义域的聚点。若存在常数 <i>A</i>，使对任意 <i>ε</i> &gt; 0 存在 <i>δ</i> &gt; 0，当 0 &lt; |<i>z</i> − <i>z</i><sub>0</sub>| &lt; <i>δ</i> 时 |<i>f</i>(<i>z</i>) − <i>A</i>| &lt; <i>ε</i>，则称 <i>A</i> 为极限，记 lim<sub><i>z</i>→<i>z</i><sub>0</sub></sub> <i>f</i>(<i>z</i>) = <i>A</i>。</p>
          ${box('warn', '两个「与实变不同」', '<p>① <i>z</i> → <i>z</i><sub>0</sub> 的<b>方式任意</b>（可以沿任何曲线、任何方向）；② <i>f</i> 在 <i>z</i><sub>0</sub> 处<b>有没有定义与极限无关</b>。</p>'
            + '<p>因此：<b>证明极限不存在</b>只需找到两条路径给出不同极限；<b>证明极限存在</b>则必须用 <i>ε</i>-<i>δ</i> 或化归为二重极限，不能只算几条路径。</p>')}
          ${box('thm', '化归为二元实函数', '<p>lim<sub><i>z</i>→<i>z</i><sub>0</sub></sub> <i>f</i>(<i>z</i>) = <i>A</i> = <i>u</i><sub>0</sub> + i<i>v</i><sub>0</sub> ⟺ lim<sub>(<i>x</i>,<i>y</i>)→(<i>x</i><sub>0</sub>,<i>y</i><sub>0</sub>)</sub> <i>u</i>(<i>x</i>,<i>y</i>) = <i>u</i><sub>0</sub> 且 lim <i>v</i>(<i>x</i>,<i>y</i>) = <i>v</i><sub>0</sub>。</p>')}
          ${box('ex', '例 1-11　证明 lim Re(z)/z 不存在（课件 1-4 p.7）', '<p>证明 <i>f</i>(<i>z</i>) = Re(<i>z</i>)/<i>z</i> 当 <i>z</i> → 0 时极限不存在。</p>'
            + '<p><b>思路</b>：沿过原点的直线 <i>y</i> = <i>kx</i> 逼近，看结果是否随 <i>k</i> 变。</p>'
            + '<p><b>证</b>：<i>f</i>(<i>z</i>) = <i>x</i>/(<i>x</i> + i<i>y</i>)，沿 <i>y</i> = <i>kx</i>：</p>'
            + '<p><i>u</i> = <span class="frac"><span class="num"><i>x</i><sup>2</sup></span><span class="den"><i>x</i><sup>2</sup> + <i>y</i><sup>2</sup></span></span> = <span class="frac"><span class="num">1</span><span class="den">1 + <i>k</i><sup>2</sup></span></span>，<i>v</i> = <span class="frac"><span class="num">−<i>xy</i></span><span class="den"><i>x</i><sup>2</sup> + <i>y</i><sup>2</sup></span></span> = <span class="frac"><span class="num">−<i>k</i></span><span class="den">1 + <i>k</i><sup>2</sup></span></span>。</p>'
            + '<p>两者都随 <i>k</i> 变化（<i>k</i> = 0 时为 1 与 0，<i>k</i> = 1 时为 1/2 与 −1/2），故极限不存在。</p>'
            + '<p><b>方法</b>：这是「路径法」的标准写法——只需两条路径不同即可否定存在性。</p>')}
          ${box('ex', '例 1-12　证明 z̄/z 的极限不存在（课件 1-4 p.9）', '<p>证明 <i>f</i>(<i>z</i>) = <span class="ov"><i>z</i></span>/<i>z</i>（<i>z</i> ≠ 0）当 <i>z</i> → 0 时极限不存在。</p>'
            + '<p><b>证</b>：<span class="ov"><i>z</i></span>/<i>z</i> = (<i>x</i> − i<i>y</i>)<sup>2</sup>/(<i>x</i><sup>2</sup>+<i>y</i><sup>2</sup>)，故 <i>v</i> = −2<i>xy</i>/(<i>x</i><sup>2</sup>+<i>y</i><sup>2</sup>)。沿 <i>y</i> = <i>kx</i> 得 <i>v</i> = −2<i>k</i>/(1 + <i>k</i><sup>2</sup>)，随 <i>k</i> 变，故极限不存在。</p>'
            + '<p><b>要点</b>：沿实轴（<i>k</i>=0）<i>f</i> = 1，沿虚轴（<i>x</i>=0，即 <i>k</i>=∞）<i>f</i> = −1，最直观的两条路径。</p>')}`
        },
        {
          id: 'c', title: '极限的运算法则与连续性', level: 'key', stars: 4, role: '主要',
          tags: ['公式', '方法'], ppt: 5,
          body: `<p>若 lim <i>f</i>(<i>z</i>) = <i>A</i>，lim <i>g</i>(<i>z</i>) = <i>B</i>，则和、差、积、商的极限等于极限的和、差、积、商（商要求 <i>B</i> ≠ 0），且 lim|<i>f</i>(<i>z</i>)| = |<i>A</i>|。与实函数完全一致。</p>
          ${box('def', '连续的定义', '<p><i>f</i> 在 <i>z</i><sub>0</sub> 连续 ⟺ lim<sub><i>z</i>→<i>z</i><sub>0</sub></sub> <i>f</i>(<i>z</i>) = <i>f</i>(<i>z</i><sub>0</sub>) ⟺ <i>u</i>、<i>v</i> 在 (<i>x</i><sub>0</sub>,<i>y</i><sub>0</sub>) 都连续。</p>')}
          ${tbl({ head: ['性质', '内容'], rows: [
            ['四则运算', '连续函数的和、差、积、商（分母不为零）仍连续'],
            ['复合', '<i>g</i> 在 <i>z</i><sub>0</sub> 连续、<i>f</i> 在 <i>g</i>(<i>z</i><sub>0</sub>) 连续 ⟹ <i>f</i>(<i>g</i>(<i>z</i>)) 在 <i>z</i><sub>0</sub> 连续'],
            ['有界闭域', '在有界闭域上连续 ⟹ 有界'],
            ['多项式', '<i>P</i>(<i>z</i>) 在全平面连续'],
            ['有理分式', '<i>P</i>(<i>z</i>)/<i>Q</i>(<i>z</i>) 在 <i>Q</i>(<i>z</i>) ≠ 0 处连续']
          ], caption: '表 1-7 连续函数的性质' })}
          ${box('ex', '例 1-13　分段函数的连续性', '<p>设 <i>f</i>(<i>z</i>) = |<i>z</i>|<sup>2</sup>（<i>z</i> ≠ 0），<i>f</i>(0) = 0，判断其在 <i>z</i> = 0 处是否连续。</p>'
            + '<p><b>解</b>：|<i>f</i>(<i>z</i>) − <i>f</i>(0)| = |<i>z</i>|<sup>2</sup> → 0（<i>z</i> → 0），故连续。</p>'
            + '<p><b>对比</b>：<i>z̄</i>/<i>z</i> 在 0 处无论怎么补充定义都不连续，因为极限本身不存在。判断连续的第一步永远是「极限是否存在」。</p>')}`
        }
      ],
      summary: {
        must: ['lim z<sub>n</sub> 存在 ⟺ 实部、虚部极限都存在', 'f 的极限 ⟺ u、v 的二重极限；z→z₀ 方式任意', '连续 ⟺ lim f(z) = f(z₀) ⟺ u、v 连续'],
        pit: ['用「沿某条路径的极限」断言极限存在', '只算沿 x 轴、y 轴的极限就下结论（需两条不同路径给出不同值才能否定）', '忘记检查 z₀ 是否为定义域的聚点'],
        method: ['否定极限：取 y=kx 或 y=kx²，让结果含 k', '证明极限：ε-δ，或化归为 u、v 的连续函数', '判断连续：先算极限再与函数值比较'],
        link: ['把「极限」换成「差商的极限」就是第二章的导数；复变函数要求差商极限与方向无关，条件比实变强得多。']
      }
    },

    /* ------------------------------------------------ §1.5 */
    {
      id: '1.5', title: '复球面与扩充复平面', ppt: [31, 34], pptFile: '复变函数 第一章_1-1.pdf',
      intro: '把复平面加上一个无穷远点，就得到紧致的扩充复平面。第五章讨论「无穷远点处的奇点」时会用到它。',
      goals: [
        '说出复球面的构造（南极、北极）与一一对应关系',
        '理解扩充复平面、无穷远点 ∞ 的含义',
        '记住 ∞ 的四则运算规定，知道哪些式子无意义'
      ],
      points: [
        {
          id: 'a', title: '复球面与无穷远点', level: 'basic', stars: 2, role: '了解',
          tags: ['理解', '拓展'], ppt: 31,
          body: `<p>取一个与复平面切于原点 <i>z</i> = 0 的球面，与原点重合的点记为南极 <i>S</i>，过 <i>S</i> 垂直于复平面的直线与球面的另一交点记为北极 <i>N</i>。用球极投影可建立「球面上除 <i>N</i> 外的点」与「复平面上点」的一一对应。</p>
          <p>规定唯一的「无穷大」与复平面上的无穷远点对应，记作 ∞；北极 <i>N</i> 就是 ∞ 的几何表示。这样得到的球面称为<b>复球面</b>。</p>
          <p>包括 ∞ 在内的复平面称为<b>扩充复平面</b>；不包括 ∞ 的称为有限复平面（简称复平面）。</p>
          ${box('warn', '∞ 的运算规定（只记这几条）', '<p>设 <i>α</i> ≠ ∞：<i>α</i> + ∞ = ∞；<i>α</i> · ∞ = ∞（<i>α</i> ≠ 0）；<i>α</i>/∞ = 0；∞/<i>α</i> = ∞（<i>α</i> ≠ 0）。</p>'
            + '<p>而 ∞ ± ∞、0 · ∞、0/0、∞/∞ 均<b>无意义</b>。∞ 没有实部、虚部、辐角，只规定 |∞| = +∞。</p>')}
          ${box('tip', '为什么需要它', '<p>有了 ∞，第五章就能像讨论普通奇点一样讨论「<b>无穷远点</b>处的奇点」：把 <i>f</i>(<i>z</i>) 在 ∞ 处的性态转化为 <i>f</i>(1/<i>t</i>) 在 <i>t</i> = 0 处的性态。整个复平面上的留数定理也要靠它才能写成「所有奇点（含 ∞）留数之和为零」。</p>')}`
        }
      ],
      summary: {
        must: ['复球面：球极投影，北极 N ↔ ∞', '扩充复平面＝复平面 ∪ {∞}', 'α+∞=∞，α·∞=∞(α≠0)，α/∞=0，∞/α=∞', '∞±∞、0·∞、0/0、∞/∞ 无意义'],
        pit: ['把 ∞ 当成普通复数参与四则运算', '认为 ∞ 有辐角或实部'],
        method: ['研究 ∞ 处性态：令 t = 1/z，转化为 t→0'],
        link: ['第五章「孤立奇点」分有限点与无穷远点两类，用的就是这里的观点。']
      }
    }
  ],

  quiz: [
    { id: 'Q01', sec: '1.1', type: 'fill', diff: 1, src: '课件 1-1 例1改编', ppt: 13, pptFile: '复变函数 第一章_1-1.pdf',
      q: '复数 <i>z</i> = −√3 + 3i 的模 |<i>z</i>| = ______，辐角主值 arg <i>z</i> = ______。',
      ans: '|<i>z</i>| = 2√3，arg <i>z</i> = 2π/3',
      sol: '<p>|<i>z</i>| = √(3 + 9) = √12 = 2√3。</p><p>点在第二象限（<i>x</i> &lt; 0，<i>y</i> &gt; 0），故 arg <i>z</i> = arctan(3/(−√3)) + π = arctan(−√3) + π = −π/3 + π = 2π/3。</p><p>验算：2√3(cos 2π/3 + i sin 2π/3) = 2√3(−1/2 + i√3/2) = −√3 + 3i ✓。</p>' },
    { id: 'Q02', sec: '1.1', type: 'choice', diff: 2, src: '自编·辐角主值', ppt: 9, pptFile: '复变函数 第一章_1-1.pdf',
      q: '下列各式中，arg <i>z</i> 计算<b>错误</b>的是（　）。',
      opts: ['arg(−1) = π', 'arg(−i) = −π/2', 'arg(1 − i) = −π/4', 'arg(−1 + i) = −3π/4'],
      ans: 'D',
      sol: '<p>−1 + i 在第二象限（<i>x</i>&lt;0，<i>y</i>&gt;0），arg = arctan(−1) + π = −π/4 + π = 3π/4，而不是 −3π/4。其余三项均正确。</p>' },
    { id: 'Q03', sec: '1.1', type: 'calc', diff: 2, src: '课件 1-1 例3', ppt: 27, pptFile: '复变函数 第一章_1-1.pdf',
      q: '计算 (1 + i)<sup>6</sup> + (1 − i)<sup>6</sup>。',
      ans: '0',
      sol: '<p><b>法一（指数式）</b>：1 + i = √2e<sup>iπ/4</sup>，1 − i = √2e<sup>−iπ/4</sup>，故原式 = 2<sup>3</sup>(e<sup>i6π/4</sup> + e<sup>−i6π/4</sup>) = 8·2cos(3π/2) = 0。</p>'
        + '<p><b>法二（直接算）</b>：(1+i)<sup>2</sup> = 2i，故 (1+i)<sup>6</sup> = (2i)<sup>3</sup> = −8i；(1−i)<sup>2</sup> = −2i，故 (1−i)<sup>6</sup> = (−2i)<sup>3</sup> = 8i。相加得 0。</p>'
        + '<p><b>要点</b>：两种方法互相验算，这是处理高次幂最稳妥的做法。</p>' },
    { id: 'Q04', sec: '1.1', type: 'calc', diff: 3, src: '课件 1-1 例4改编', ppt: 29, pptFile: '复变函数 第一章_1-1.pdf',
      q: '求方程 <i>z</i><sup>4</sup> + 16 = 0 的全部根。',
      ans: '2e<sup>iπ/4</sup>, 2e<sup>i3π/4</sup>, 2e<sup>i5π/4</sup>, 2e<sup>i7π/4</sup>，即 √2(1+i), √2(−1+i), √2(−1−i), √2(1−i)',
      sol: '<p><i>z</i><sup>4</sup> = −16 = 16e<sup>iπ</sup>，故 <i>z<sub>k</sub></i> = 2e<sup>i(π+2kπ)/4</sup>，<i>k</i> = 0,1,2,3，辐角依次 π/4、3π/4、5π/4、7π/4，模都是 2。</p>'
        + '<p>即 √2(1+i)、√2(−1+i)、√2(−1−i)、√2(1−i)，四点是半径 2 的圆的内接正方形顶点。</p>'
        + '<p><b>验算</b>：(√2(1+i))<sup>4</sup> = (√2)<sup>4</sup>(1+i)<sup>4</sup> = 4·(2i)<sup>2</sup> = 4·(−4) = −16 ✓。</p>' },
    { id: 'Q05', sec: '1.1', type: 'judge', diff: 2, src: '自编·模的性质', ppt: 25, pptFile: '复变函数 第一章_1-1.pdf',
      q: '判断：对任意复数 <i>z</i><sub>1</sub>、<i>z</i><sub>2</sub>，都有 |<i>z</i><sub>1</sub> + <i>z</i><sub>2</sub>| = |<i>z</i><sub>1</sub>| + |<i>z</i><sub>2</sub>|。',
      ans: '错误',
      sol: '<p>正确的是三角不等式 |<i>z</i><sub>1</sub>+<i>z</i><sub>2</sub>| ≤ |<i>z</i><sub>1</sub>| + |<i>z</i><sub>2</sub>|。等号成立当且仅当 <i>z</i><sub>1</sub>、<i>z</i><sub>2</sub> 的辐角相同（同向）。反例：<i>z</i><sub>1</sub> = 1，<i>z</i><sub>2</sub> = −1，左边 0，右边 2。</p>' },
    { id: 'Q06', sec: '1.2', type: 'calc', diff: 2, src: '课件 1-2 例1', ppt: 7, pptFile: '复变函数 第一章_1-2.pdf',
      q: '指出满足 |<i>z</i>| = 2|<i>z</i> + 1| 的点集。',
      ans: '圆 (x + 4/3)<sup>2</sup> + y<sup>2</sup> = 4/9（圆心 −4/3，半径 2/3）',
      sol: '<p>两边平方：<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 4[(<i>x</i>+1)<sup>2</sup> + <i>y</i><sup>2</sup>]。</p>'
        + '<p>整理得 3<i>x</i><sup>2</sup> + 3<i>y</i><sup>2</sup> + 8<i>x</i> + 4 = 0，即 (<i>x</i> + 4/3)<sup>2</sup> + <i>y</i><sup>2</sup> = 4/9。</p>'
        + '<p>这是阿波罗尼斯圆：到定点 0 与 −1 的距离之比为 2 的点集。</p>'
        + '<p><b>勘误提示</b>：课件此处若写成 <i>x</i><sup>2</sup>+<i>y</i><sup>2</sup>+4<i>x</i>+2=0，则对应的是 |<i>z</i>| = √2|<i>z</i>+1|（平方时把 2 的平方漏成了 2），按题面 |<i>z</i>| = 2|<i>z</i>+1| 应为上式。</p>' },
    { id: 'Q07', sec: '1.2', type: 'choice', diff: 2, src: '自编·区域', ppt: 17, pptFile: '复变函数 第一章_1-2.pdf',
      q: '区域 1 &lt; |<i>z</i>| &lt; 2 是（　）。',
      opts: ['有界单连通域', '有界多连通域', '无界单连通域', '无界多连通域'],
      ans: 'B',
      sol: '<p>圆环有界（|z| &lt; 2）；中间挖去单位圆盘，取环内一条绕原点的简单闭曲线，其内部含原点，不属于该区域，故为多连通。答案 B。</p>' },
    { id: 'Q08', sec: '1.2', type: 'judge', diff: 2, src: '自编·点集', ppt: 12, pptFile: '复变函数 第一章_1-2.pdf',
      q: '判断：若 <i>z</i><sub>0</sub> 是点集 <i>E</i> 的聚点，则 <i>z</i><sub>0</sub> 必属于 <i>E</i>。',
      ans: '错误',
      sol: '<p>聚点只要求「任一去心邻域内含 E 的点」，不要求自身属于 E。例如 E = {|<i>z</i>| &lt; 1}，<i>z</i><sub>0</sub> = 1 是聚点但不属于 E。</p>' },
    { id: 'Q09', sec: '1.2', type: 'calc', diff: 3, src: '课件 1-2 例1(4)', ppt: 7, pptFile: '复变函数 第一章_1-2.pdf',
      q: '指出 |<i>z</i> − 1|·|<i>z</i> + 1| = 1 所表示的曲线。',
      ans: '双纽线 r<sup>2</sup> = 2cos 2θ',
      sol: '<p>令 <i>z</i> = <i>r</i>e<sup>i<i>θ</i></sup>，则 |<i>z</i>−1|<sup>2</sup> = <i>r</i><sup>2</sup> − 2<i>r</i>cos<i>θ</i> + 1，|<i>z</i>+1|<sup>2</sup> = <i>r</i><sup>2</sup> + 2<i>r</i>cos<i>θ</i> + 1。</p>'
        + '<p>两者相乘 = (<i>r</i><sup>2</sup>+1)<sup>2</sup> − 4<i>r</i><sup>2</sup>cos<sup>2</sup><i>θ</i> = 1，化简得 <i>r</i><sup>2</sup>(<i>r</i><sup>2</sup> + 2 − 4cos<sup>2</sup><i>θ</i>) = 0，即 <i>r</i><sup>2</sup> = 2cos 2<i>θ</i>（双纽线，也称双叶玫瑰线）。</p>' },
    { id: 'Q10', sec: '1.3', type: 'calc', diff: 3, src: '课件 1-3 例1', ppt: 7, pptFile: '复变函数 第一章_1-3.pdf',
      q: '映射 <i>w</i> = <i>z</i> + 1/<i>z</i> 把圆周 |<i>z</i>| = 1 映成什么？',
      ans: '线段 [−2, 2]（实轴上的线段，按二重覆盖）',
      sol: '<p>令 <i>z</i> = e<sup>i<i>θ</i></sup>，则 1/<i>z</i> = e<sup>−i<i>θ</i></sup>，<i>w</i> = e<sup>i<i>θ</i></sup> + e<sup>−i<i>θ</i></sup> = 2cos <i>θ</i>，是实数且取值 [−2, 2]。</p>'
        + '<p>故象是实轴上的线段 [−2, 2]；<i>θ</i> 与 −<i>θ</i> 给出同一个点，所以是二对一的映射。</p>'
        + '<p>（对比 |<i>z</i>| = 2 时得到椭圆，因为此时 1/<i>z</i> 的模不再是 1。）</p>' },
    { id: 'Q11', sec: '1.3', type: 'calc', diff: 3, src: '自编·映射', ppt: 6, pptFile: '复变函数 第一章_1-3.pdf',
      q: '映射 <i>w</i> = <i>z</i><sup>2</sup> 把角形域 0 &lt; arg <i>z</i> &lt; π/4 映成什么区域？',
      ans: '0 &lt; arg <i>w</i> &lt; π/2（张角为 π/2 的角形域）',
      sol: '<p>设 <i>z</i> = <i>r</i>e<sup>i<i>θ</i></sup>，0 &lt; <i>θ</i> &lt; π/4，则 <i>w</i> = <i>r</i><sup>2</sup>e<sup>i2<i>θ</i></sup>，故 arg <i>w</i> = 2<i>θ</i> ∈ (0, π/2)，且 |<i>w</i>| = <i>r</i><sup>2</sup> 取遍 (0, +∞)。</p>'
        + '<p>即张角加倍，答案 0 &lt; arg <i>w</i> &lt; π/2。</p>' },
    { id: 'Q12', sec: '1.4', type: 'choice', diff: 2, src: '课件 1-4 例1', ppt: 7, pptFile: '复变函数 第一章_1-4.pdf',
      q: 'lim<sub><i>z</i>→0</sub> Re(<i>z</i>)/<i>z</i>（　）。',
      opts: ['等于 1', '等于 0', '不存在', '等于 ∞'],
      ans: 'C',
      sol: '<p>沿 <i>y</i> = <i>kx</i> 趋于 0 时，实部极限为 1/(1+<i>k</i><sup>2</sup>)，随 <i>k</i> 变化，故极限不存在。</p>' },
    { id: 'Q13', sec: '1.4', type: 'judge', diff: 2, src: '自编·极限', ppt: 4, pptFile: '复变函数 第一章_1-4.pdf',
      q: '判断：若 <i>f</i>(<i>z</i>) 沿任意直线的方向趋于 <i>z</i><sub>0</sub> 时极限都等于 <i>A</i>，则 lim<sub><i>z</i>→<i>z</i><sub>0</sub></sub> <i>f</i>(<i>z</i>) = <i>A</i>。',
      ans: '错误',
      sol: '<p>直线只是路径的一部分。经典反例：<i>f</i>(<i>z</i>) = <i>x</i><sup>2</sup><i>y</i>/(<i>x</i><sup>4</sup>+<i>y</i><sup>2</sup>) 沿任何直线 <i>y</i> = <i>kx</i> 趋于 0 都为 0，但沿抛物线 <i>y</i> = <i>x</i><sup>2</sup> 趋于 1/2，故极限不存在。</p>'
        + '<p>复变函数要求「沿任意路径」，比「沿任意直线」强得多。</p>' },
    { id: 'Q14', sec: '1.4', type: 'calc', diff: 3, src: '课件 1-4 练习', ppt: 9, pptFile: '复变函数 第一章_1-4.pdf',
      q: '证明 lim<sub><i>z</i>→0</sub> <span class="ov">z</span>/<i>z</i> 不存在。',
      ans: '沿实轴得 1，沿虚轴得 −1，故不存在',
      sol: '<p>沿实轴（<i>y</i> = 0，<i>x</i> → 0）：<span class="ov">z</span>/<i>z</i> = <i>x</i>/<i>x</i> = 1。</p>'
        + '<p>沿虚轴（<i>x</i> = 0，<i>z</i> = i<i>y</i>）：<span class="ov">z</span>/<i>z</i> = (−i<i>y</i>)/(i<i>y</i>) = −1。</p>'
        + '<p>两条路径极限不同，故极限不存在。</p>' },
    { id: 'Q15', sec: '1.5', type: 'choice', diff: 1, src: '自编·扩充复平面', ppt: 34, pptFile: '复变函数 第一章_1-1.pdf',
      q: '下列运算中<b>有定义</b>的是（　）。',
      opts: ['∞ − ∞', '0 · ∞', '∞/0', '1/∞'],
      ans: 'D',
      sol: '<p>1/∞ = 0 有定义；∞−∞、0·∞ 均无意义；∞/0 也无意义（分母不能为 0）。</p>' }
  ]
});
