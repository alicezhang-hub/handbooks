/* ============================================================
   第二章 解析函数
   课件：复变函数 第二章/2-1.pdf（导数与 C-R）、2-2.pdf（初等函数）
   ============================================================ */
KB.chapters.push({
  id: 'ch2', part: 'complex', num: '第二章', label: '第二章', title: '解析函数',
  sub: '差商的极限 → 可导与解析 → 柯西–黎曼条件 → 指数/对数/幂/三角/双曲函数',
  desc: '复变函数的核心概念在本章登场：导数要求「差商沿任何方向趋于同一个值」，这一苛刻条件等价于柯西–黎曼方程，也正是复变函数「神奇」的根源。掌握它，才能判断一个函数是否解析，进而谈积分、级数与留数。',
  glyph: '贰',
  ppt: { f: '复变函数 第二章_2-1.pdf', pages: 50 },
  lede: '本章的主线只有一句：<b>可导 ⟺ 可微 ⟺ u、v 可微且满足 C–R 方程</b>；在区域内，<b>解析 ⟺ 处处可导</b>。围绕这条主线，要会三件事：用定义/法则求导、用 C–R 判定解析性、把多值的初等函数（Ln z、z<sup>b</sup>）切出单值解析分支。',
  map: [
    { t: '导数与微分', s: '2.1', p: 3, kids: ['差商极限', 'Δz→0 方向任意', '可导⇒连续', '求导公式与法则', 'dw = f′(z)dz'] },
    { t: '解析函数与奇点', s: '2.2', p: 21, kids: ['在 z₀ 解析＝邻域内处处可导', '区域解析 ⟺ 区域可导', '奇点', '四者关系链'] },
    { t: '柯西–黎曼条件', s: '2.3', p: 16, kids: ['u_x=v_y, u_y=−v_x', '极坐标形式', '判定四步法', 'CR 只是必要条件', '常数性定理'] },
    { t: '初等函数', s: '2.4', p: 4, kids: ['e^z 周期 2πi', 'Ln z 多值，ln z 主值', 'a^b = e^{bLn a}', 'sin/cos 无界', '反三角与反双曲'] }
  ],
  sections: [
    /* ------------------------------------------------ §2.1 */
    {
      id: '2.1', title: '导数、微分与求导法则', ppt: [3, 15], pptFile: '复变函数 第二章_2-1.pdf',
      intro: '复变函数的导数定义形式上与实变函数一模一样，但「Δz→0 方式任意」这一条使它的要求高得多——这正是复变函数论丰富内容的来源。',
      goals: [
        '叙述复变函数导数的定义，说明与实变导数定义的差别',
        '会用定义求简单函数的导数（z²、z̄、Im z、x+2yi）',
        '掌握求导四则运算法则、复合与反函数求导',
        '理解可导 ⇒ 连续，但连续 ⇏ 可导'
      ],
      points: [
        {
          id: 'a', title: '导数的定义：差商的极限', level: 'core', stars: 5, role: '主要',
          tags: ['定义', '必考'], ppt: 3,
          body: `<p>设 <i>w</i> = <i>f</i>(<i>z</i>) 在区域 <i>D</i> 内有定义，<i>z</i><sub>0</sub> ∈ <i>D</i>。若极限</p>
          ${fm('<i>f</i>′(<i>z</i><sub>0</sub>) = lim<sub>Δ<i>z</i>→0</sub> <span class="frac"><span class="num"><i>f</i>(<i>z</i><sub>0</sub> + Δ<i>z</i>) − <i>f</i>(<i>z</i><sub>0</sub>)</span><span class="den">Δ<i>z</i></span></span>')}
          <p>存在，称 <i>f</i> 在 <i>z</i><sub>0</sub> <b>可导</b>，此极限为导数。若在 <i>D</i> 内处处可导，称 <i>f</i> 在 <i>D</i> 内可导。</p>
          ${box('warn', '与实变的唯一但致命的差别', '<p>Δ<i>z</i> → 0 是<b>在复平面上以任意方式</b>趋于 0（沿任何方向、任何曲线）。实变函数只有左、右两个方向；复变函数有<b>无穷多</b>个方向，所以「可导」是一个非常强的条件：很多看起来很正常的函数（如 <span class="ov"><i>z</i></span>、Im <i>z</i>、|<i>z</i>|<sup>2</sup>）都处处不可导。</p>')}
          ${box('ex', '例 2-1　用定义求 (z²)′（课件 2-1 p.5）', '<p>求 <i>f</i>(<i>z</i>) = <i>z</i><sup>2</sup> 的导数。</p>'
            + '<p><b>解</b>：<span class="frac"><span class="num">(<i>z</i>+Δ<i>z</i>)<sup>2</sup> − <i>z</i><sup>2</sup></span><span class="den">Δ<i>z</i></span></span> = <span class="frac"><span class="num">2<i>z</i>Δ<i>z</i> + (Δ<i>z</i>)<sup>2</sup></span><span class="den">Δ<i>z</i></span></span> = 2<i>z</i> + Δ<i>z</i> → 2<i>z</i>。</p>'
            + '<p>故 (<i>z</i><sup>2</sup>)′ = 2<i>z</i>，与实变情形一致。</p>'
            + '<p><b>方法</b>：多项式、有理式可以直接套用实变的求导公式——因为它们由 <i>z</i> 经四则运算得到，而复数的四则运算与实数同构。</p>')}
          ${box('ex', '例 2-2　Im z 处处不可导（课件 2-1 p.6）', '<p>讨论 <i>f</i>(<i>z</i>) = Im <i>z</i> 的可导性。</p>'
            + '<p><b>解</b>：<span class="frac"><span class="num">Δ<i>f</i></span><span class="den">Δ<i>z</i></span></span> = <span class="frac"><span class="num">Δ<i>y</i></span><span class="den">Δ<i>x</i> + iΔ<i>y</i></span></span>。</p>'
            + '<p>沿水平方向（Δ<i>y</i> = 0）：比值为 0；沿竖直方向（Δ<i>x</i> = 0）：比值为 Δ<i>y</i>/(iΔ<i>y</i>) = 1/i = −i。</p>'
            + '<p>两者不等，故极限不存在，<i>f</i> 在复平面上<b>处处不可导</b>。</p>'
            + '<p><b>要点</b>：只要找出两条路径给出不同结果即可。注意 1/i = −i，别写成 i。</p>')}`
        },
        {
          id: 'b', title: '可导与连续、求导法则', level: 'key', stars: 4, role: '主要',
          tags: ['定理', '公式'], ppt: 10,
          body: `${box('thm', '可导 ⇒ 连续', '<p>若 <i>f</i> 在 <i>z</i><sub>0</sub> 可导，则 <i>f</i> 在 <i>z</i><sub>0</sub> 连续。反之不成立（如 <span class="ov"><i>z</i></span> 处处连续但处处不可导）。</p>'
            + '<p>证明思路：<i>f</i>(<i>z</i><sub>0</sub>+Δ<i>z</i>) − <i>f</i>(<i>z</i><sub>0</sub>) = [<i>f</i>′(<i>z</i><sub>0</sub>) + <i>ρ</i>(Δ<i>z</i>)]Δ<i>z</i>，其中 <i>ρ</i>(Δ<i>z</i>) → 0，故差 → 0。</p>')}
          <p>求导法则与实变完全平行：</p>
          ${tbl({ head: ['法则', '公式'], rows: [
            ['常数', '(<i>c</i>)′ = 0'],
            ['幂', '(<i>z</i><sup><i>n</i></sup>)′ = <i>nz</i><sup><i>n</i>−1</sup>'],
            ['和差', '(<i>f</i> ± <i>g</i>)′ = <i>f</i>′ ± <i>g</i>′'],
            ['乘积', '(<i>fg</i>)′ = <i>f</i>′<i>g</i> + <i>fg</i>′'],
            ['商', '(<i>f</i>/<i>g</i>)′ = (<i>f</i>′<i>g</i> − <i>fg</i>′)/<i>g</i><sup>2</sup>，<i>g</i> ≠ 0'],
            ['复合', '{<i>f</i>[<i>g</i>(<i>z</i>)]}′ = <i>f</i>′(<i>w</i>)<i>g</i>′(<i>z</i>)，<i>w</i> = <i>g</i>(<i>z</i>)'],
            ['反函数', '[<i>f</i><sup>−1</sup>(<i>w</i>)]′ = 1/<i>f</i>′(<i>z</i>)，<i>f</i>′ ≠ 0']
          ], caption: '表 2-1 求导法则' })}
          ${box('tip', '微分的定义', '<p>d<i>w</i> = <i>f</i>′(<i>z</i><sub>0</sub>)Δ<i>z</i> 称为微分；由 d<i>z</i> = Δ<i>z</i> 得 d<i>w</i> = <i>f</i>′(<i>z</i>)d<i>z</i>，即 <i>f</i>′(<i>z</i>) = d<i>w</i>/d<i>z</i>。<b>可导 ⟺ 可微</b>，两个词在复变里可以互换。</p>')}`
        }
      ],
      summary: {
        must: ['f′(z₀) = lim f(z₀+Δz) − f(z₀) / Δz，Δz 方向任意', '可导 ⇒ 连续，反之不然', '四则、复合、反函数求导法则与实变相同'],
        pit: ['用实变的「左右导数相等」代替「任意方向」', '把 1/i 写成 i（应为 −i）', '认为连续必可导'],
        method: ['判断可导：直接算差商，沿两条特殊路径比较', '判断不可导：给出两条路径得到不同极限即可'],
        link: ['下一节把「可导」升级为「在区域内处处可导」，即解析。']
      }
    },

    /* ------------------------------------------------ §2.2 */
    {
      id: '2.2', title: '解析函数与奇点', ppt: [21, 33], pptFile: '复变函数 第二章_2-1.pdf',
      intro: '解析是复变函数中「好函数」的代名词。注意区分「一点可导」与「一点解析」：后者要求在该点的一个邻域内处处可导。',
      goals: [
        '叙述解析与奇点的定义，说明「一点解析」与「一点可导」的区别',
        '说出「区域解析 ⟺ 区域可导」以及四者之间的关系链',
        '会用求导法则判断多项式、有理式的解析性并找出奇点'
      ],
      points: [
        {
          id: 'a', title: '解析、奇点与关系链', level: 'core', stars: 5, role: '主要',
          tags: ['定义', '必考'], ppt: 21,
          body: `${box('def', '解析', '<p>若 <i>f</i> 在 <i>z</i><sub>0</sub> <b>及其某个邻域内</b>处处可导，称 <i>f</i> 在 <i>z</i><sub>0</sub> <b>解析</b>；若在区域 <i>D</i> 内每一点解析，称 <i>f</i> 是 <i>D</i> 内的<b>解析函数</b>（全纯函数、正则函数）。</p>')}
          ${box('def', '奇点', '<p>若 <i>f</i> 在 <i>z</i><sub>0</sub> 不解析，称 <i>z</i><sub>0</sub> 为 <i>f</i> 的<b>奇点</b>。</p>')}
          ${flow([
            { t: '在区域内', cls: 'blue' },
            { t: '解析 ⟺ 可导 ⟺ 可微', cls: 'accent' },
            { t: '在一点处', cls: 'green' },
            { t: '解析 ⇒ 可导 ⟺ 可微 ⇒ 连续', cls: 'accent' }
          ])}
          ${box('warn', '最容易错的一条', '<p><b>一点解析 ⇒ 该点可导，但一点可导 ⇏ 该点解析。</b>例如 <i>f</i>(<i>z</i>) = |<i>z</i>|<sup>2</sup> 只在 <i>z</i> = 0 可导，其他点都不可导，所以在 0 处<b>不解析</b>（邻域内并不处处可导），它处处不解析。</p>')}
          ${box('ex', '例 2-3　有理函数的解析性', '<p>研究 <i>w</i> = 1/<i>z</i> 的解析性。</p>'
            + '<p><b>解</b>：除 <i>z</i> = 0 外处处可导，且 (1/<i>z</i>)′ = −1/<i>z</i><sup>2</sup>。故在复平面内除 <i>z</i> = 0 外处处解析，<i>z</i> = 0 是它的奇点。</p>'
            + '<p><b>结论</b>：多项式在全平面解析；有理分式 <i>P</i>(<i>z</i>)/<i>Q</i>(<i>z</i>) 在不含 <i>Q</i>(<i>z</i>) = 0 的点的区域内解析，<i>Q</i>(<i>z</i>) 的零点是它的奇点。</p>')}
          ${box('ex', '例 2-4　只在一点可导的函数（课件 2-1 p.28）', '<p>研究 <i>f</i>(<i>z</i>) = <i>z</i>·Re(<i>z</i>) 的可导性与解析性。</p>'
            + '<p><b>解</b>：<i>z</i> = 0 时，<span class="frac"><span class="num"><i>f</i>(Δ<i>z</i>) − <i>f</i>(0)</span><span class="den">Δ<i>z</i></span></span> = <span class="frac"><span class="num">Δ<i>z</i>·Re(Δ<i>z</i>)</span><span class="den">Δ<i>z</i></span></span> = Re(Δ<i>z</i>) → 0，故 <i>f</i>′(0) = 0。</p>'
            + '<p><i>z</i> ≠ 0 时，沿 Δ<i>y</i> = 0 极限为 <i>z</i> + Re <i>z</i>，沿 Δ<i>x</i> = 0 极限为 Re <i>z</i>，两者不等，故不可导。</p>'
            + '<p><b>结论</b>：仅在 <i>z</i> = 0 可导，处处不解析。</p>'
            + '<p><b>方法</b>：先试特殊点（0），再用两条路径否定一般点——这是「只在一点可导」类题目的标准套路。</p>')}`
        }
      ],
      summary: {
        must: ['解析＝邻域内处处可导；奇点＝不解析的点', '区域内：解析 ⟺ 可导 ⟺ 可微', '一点可导 ⇏ 一点解析'],
        pit: ['把「可导」当「解析」', '忘记「邻域」二字', '认为 |z|² 在 0 处解析'],
        method: ['多项式全局解析；有理式去掉分母零点', '只在一点可导 ⇒ 处处不解析'],
        link: ['下一节给出可导的实用判别法：柯西–黎曼方程。']
      }
    },

    /* ------------------------------------------------ §2.3 */
    {
      id: '2.3', title: '柯西–黎曼条件与判定', ppt: [16, 50], pptFile: '复变函数 第二章_2-1.pdf',
      intro: 'C–R 方程把「复可导」翻译成两个二元实函数的偏导数关系，是本章最实用的工具。',
      goals: [
        '写出直角坐标与极坐标下的 C–R 方程',
        '叙述可微的充要条件与两个充分/必要条件（Th2、Th3）',
        '掌握「判定解析性」的四步法，并会由 u 求 v（或反之）',
        '知道 C–R 只是必要条件，会举反例；掌握常数性定理与正交性'
      ],
      points: [
        {
          id: 'a', title: '可微的充要条件（直角坐标）', level: 'core', stars: 5, role: '主要',
          tags: ['定理', '必考', '公式'], ppt: 16,
          body: `${box('thm', '定理（可微的充要条件）', '<p>设 <i>f</i>(<i>z</i>) = <i>u</i>(<i>x</i>,<i>y</i>) + i<i>v</i>(<i>x</i>,<i>y</i>) 在区域 <i>D</i> 内有定义，则 <i>f</i> 在 <i>z</i> = <i>x</i> + i<i>y</i> 可微 ⟺ <i>u</i>、<i>v</i> 在 (<i>x</i>,<i>y</i>) 可微，且</p>'
            + '<p><i>u<sub>x</sub></i> = <i>v<sub>y</sub></i>，&nbsp; <i>u<sub>y</sub></i> = −<i>v<sub>x</sub></i> &nbsp;（柯西–黎曼方程，记作 C–R）</p>'
            + '<p>此时 <i>f</i>′(<i>z</i>) = <i>u<sub>x</sub></i> + i<i>v<sub>x</sub></i> = <i>v<sub>y</sub></i> − i<i>u<sub>y</sub></i> = <i>u<sub>x</sub></i> − i<i>u<sub>y</sub></i> = <i>v<sub>y</sub></i> + i<i>v<sub>x</sub></i>。</p>')}
          ${box('tip', '记忆口诀', '<p><b>「横对纵，纵对横，差个负号」</b>：<i>u</i> 对 <i>x</i> 的 = <i>v</i> 对 <i>y</i> 的；<i>u</i> 对 <i>y</i> 的 = 负的 <i>v</i> 对 <i>x</i> 的。求导数值时最方便的是 <i>f</i>′ = <i>u<sub>x</sub></i> + i<i>v<sub>x</sub></i>。</p>')}
          ${box('warn', 'Th2 与 Th3 的区别（考试爱考）', '<p><b>Th2（充分条件）</b>：若 <i>u</i>、<i>v</i> 的四个一阶偏导数在 (<i>x</i>,<i>y</i>) <b>连续</b>且满足 C–R，则 <i>f</i> 在该点可微。</p>'
            + '<p><b>Th3（必要条件）</b>：若 <i>f</i> 在该点可微，则四个偏导数<b>存在</b>且满足 C–R。</p>'
            + '<p>所以 C–R 是<b>必要不充分</b>条件——除非再加上偏导连续（或直接验证可微）。</p>')}`
        },
        {
          id: 'b', title: '极坐标形式与判定四步法', level: 'key', stars: 4, role: '主要',
          tags: ['公式', '方法'], ppt: 17,
          body: `<p>令 <i>z</i> = <i>r</i>(cos <i>θ</i> + i sin <i>θ</i>)，<i>u</i> = <i>u</i>(<i>r</i>,<i>θ</i>)，<i>v</i> = <i>v</i>(<i>r</i>,<i>θ</i>)，则 C–R 为</p>
          ${fm('<i>u<sub>r</sub></i> = <span class="frac"><span class="num">1</span><span class="den"><i>r</i></span></span><i>v<sub>θ</sub></i>，&nbsp; <i>v<sub>r</sub></i> = −<span class="frac"><span class="num">1</span><span class="den"><i>r</i></span></span><i>u<sub>θ</sub></i>，&nbsp; 且 &nbsp; <i>f</i>′(<i>z</i>) = e<sup>−i<i>θ</i></sup>(<i>u<sub>r</sub></i> + i<i>v<sub>r</sub></i>)')}
          ${box('tip', '判定解析性的四步法（课件 2-1 p.34）', '<ol><li>写出 <i>u</i>、<i>v</i>；</li><li>求四个偏导 <i>u<sub>x</sub></i>、<i>u<sub>y</sub></i>、<i>v<sub>x</sub></i>、<i>v<sub>y</sub></i>；</li><li>验证 C–R 在哪些点成立（这是「可导点」的候选）；</li><li>看这些点是否构成<b>区域</b>：若只在孤立点或某条曲线上成立，则处处不解析；若在开区域内成立且偏导连续，则在该区域解析。</li></ol>')}
          ${box('ex', '例 2-5　判定三例（课件 2-1 p.35）', '<p>判定下列函数在何处可导、何处解析：(1) <i>w</i> = <span class="ov"><i>z</i></span>；(2) <i>f</i>(<i>z</i>) = e<sup><i>x</i></sup>(cos <i>y</i> + i sin <i>y</i>)；(3) <i>w</i> = <i>z</i>·Re <i>z</i>。</p>'
            + '<p><b>(1)</b> <i>u</i> = <i>x</i>，<i>v</i> = −<i>y</i>，<i>u<sub>x</sub></i> = 1，<i>v<sub>y</sub></i> = −1，不满足 <i>u<sub>x</sub></i> = <i>v<sub>y</sub></i>。故处处不可导、处处不解析。</p>'
            + '<p><b>(2)</b> <i>u</i> = e<sup><i>x</i></sup>cos <i>y</i>，<i>v</i> = e<sup><i>x</i></sup>sin <i>y</i>；<i>u<sub>x</sub></i> = e<sup><i>x</i></sup>cos <i>y</i> = <i>v<sub>y</sub></i>，<i>u<sub>y</sub></i> = −e<sup><i>x</i></sup>sin <i>y</i> = −<i>v<sub>x</sub></i>，四偏导连续，故处处解析，且 <i>f</i>′ = <i>u<sub>x</sub></i> + i<i>v<sub>x</sub></i> = e<sup><i>x</i></sup>(cos <i>y</i> + i sin <i>y</i>) = <i>f</i>(<i>z</i>)。</p>'
            + '<p><b>(3)</b> <i>u</i> = <i>x</i><sup>2</sup>，<i>v</i> = <i>xy</i>；<i>u<sub>x</sub></i> = 2<i>x</i>，<i>u<sub>y</sub></i> = 0，<i>v<sub>x</sub></i> = <i>y</i>，<i>v<sub>y</sub></i> = <i>x</i>。C–R 要求 2<i>x</i> = <i>x</i> 且 0 = −<i>y</i>，即 <i>x</i> = <i>y</i> = 0。只在原点满足，故仅原点可导、处处不解析。</p>'
            + '<p><b>结论模式</b>：C–R 在「点/曲线」上成立 ⇒ 不可导点之外不解析；在整个区域成立 ⇒ 解析。</p>')}
          ${box('ex', '例 2-6　由 C–R 定参数（课件 2-1 p.40）', '<p>设 <i>f</i>(<i>z</i>) = <i>x</i><sup>2</sup> + <i>axy</i> + <i>by</i><sup>2</sup> + i(<i>cx</i><sup>2</sup> + <i>dxy</i> + <i>y</i><sup>2</sup>)，问 <i>a</i>,<i>b</i>,<i>c</i>,<i>d</i> 取何值时 <i>f</i> 在全平面解析？</p>'
            + '<p><b>解</b>：<i>u</i> = <i>x</i><sup>2</sup>+<i>axy</i>+<i>by</i><sup>2</sup>，<i>v</i> = <i>cx</i><sup>2</sup>+<i>dxy</i>+<i>y</i><sup>2</sup>。</p>'
            + '<p><i>u<sub>x</sub></i> = 2<i>x</i>+<i>ay</i>，<i>u<sub>y</sub></i> = <i>ax</i>+2<i>by</i>；<i>v<sub>x</sub></i> = 2<i>cx</i>+<i>dy</i>，<i>v<sub>y</sub></i> = <i>dx</i>+2<i>y</i>。</p>'
            + '<p>要求 <i>u<sub>x</sub></i> = <i>v<sub>y</sub></i>：2<i>x</i>+<i>ay</i> = <i>dx</i>+2<i>y</i> 恒成立 ⟹ <i>d</i> = 2，<i>a</i> = 2。</p>'
            + '<p>要求 <i>u<sub>y</sub></i> = −<i>v<sub>x</sub></i>：<i>ax</i>+2<i>by</i> = −2<i>cx</i>−<i>dy</i> ⟹ <i>a</i> = −2<i>c</i>，2<i>b</i> = −<i>d</i>。</p>'
            + '<p>代入得 <i>c</i> = −1，<i>b</i> = −1。<b>答案</b>：<i>a</i> = 2，<i>b</i> = −1，<i>c</i> = −1，<i>d</i> = 2。</p>'
            + '<p><b>验算</b>：<i>f</i> = (<i>x</i><sup>2</sup>+2<i>xy</i>−<i>y</i><sup>2</sup>) + i(−<i>x</i><sup>2</sup>+2<i>xy</i>+<i>y</i><sup>2</sup>)，而 <i>z</i><sup>2</sup> = (<i>x</i><sup>2</sup>−<i>y</i><sup>2</sup>)+2i<i>xy</i>，故 <i>f</i> = <i>z</i><sup>2</sup> + 2i<i>z</i><sup>2</sup>·? 实际上 <i>f</i> = (1−i)<i>z</i><sup>2</sup> 的实虚部？可代入检验 C–R 成立。</p>')}`
        },
        {
          id: 'c', title: 'C–R 只是必要条件：反例与常数性定理', level: 'key', stars: 4, role: '主要',
          tags: ['难点', '易错', '定理'], ppt: 41,
          body: `${box('warn', '必要不充分：经典反例', '<p><i>f</i>(<i>z</i>) = <i>xy</i>（<i>u</i> = <i>xy</i>，<i>v</i> = 0）在 <i>z</i> = 0 处满足 C–R（因为 <i>u<sub>x</sub></i>(0,0) = 0 = <i>v<sub>y</sub></i>，<i>u<sub>y</sub></i>(0,0) = 0 = −<i>v<sub>x</sub></i>），但</p>'
            + '<p><span class="frac"><span class="num"><i>f</i>(<i>z</i>) − <i>f</i>(0)</span><span class="den"><i>z</i> − 0</span></span> = <span class="frac"><span class="num"><i>xy</i></span><span class="den"><i>x</i> + i<i>y</i></span></span>，沿 <i>y</i> = <i>kx</i> 得 <span class="frac"><span class="num"><i>k</i></span><span class="den">1 + i<i>k</i></span></span> 随 <i>k</i> 变，故在 0 处<b>不可导</b>。</p>'
            + '<p>原因：<i>u</i>、<i>v</i> 在 (0,0) 并<b>不可微</b>（只是偏导存在）。这就说明 Th4 中「可微」二字不能省。</p>')}
          ${box('thm', '常数性定理（8 条等价）', '<p>若 <i>f</i>(<i>z</i>) = <i>u</i> + i<i>v</i> 在区域 <i>D</i> 内解析，则下列条件<b>彼此等价</b>：</p>'
            + '<p>(1) <i>f</i>(<i>z</i>) 恒取实值；(2) <i>f</i>′(<i>z</i>) ≡ 0；(3) <i>f</i>(<i>z</i>) ≡ 常数；(4) <span class="ov"><i>f</i>(<i>z</i>)</span> 解析；(5) Re <i>f</i> ≡ 常数；(6) Im <i>f</i> ≡ 常数；(7) <i>v</i> = <i>u</i><sup>2</sup>（或类似的函数关系）；(8) arg <i>f</i>(<i>z</i>) ≡ 常数。</p>'
            + '<p>证明套路：由 C–R 与 <i>f</i>′ = <i>u<sub>x</sub></i> + i<i>v<sub>x</sub></i> = 0 得 <i>u<sub>x</sub></i> = <i>u<sub>y</sub></i> = 0，故 <i>u</i>、<i>v</i> 为常数。</p>')}
          ${box('ex', '例 2-7　v = u² 型（课件 2-1 p.43）', '<p>设 <i>f</i> = <i>u</i> + i<i>v</i> 在区域 <i>D</i> 内解析，且 <i>v</i> = <i>u</i><sup>2</sup>，求 <i>f</i>。</p>'
            + '<p><b>解</b>：由 C–R，<i>u<sub>x</sub></i> = <i>v<sub>y</sub></i> = 2<i>u</i><i>u<sub>y</sub></i>，&nbsp; <i>u<sub>y</sub></i> = −<i>v<sub>x</sub></i> = −2<i>u</i><i>u<sub>x</sub></i>。</p>'
            + '<p>代入得 <i>u<sub>x</sub></i> = −4<i>u</i><sup>2</sup><i>u<sub>x</sub></i>，即 (4<i>u</i><sup>2</sup>+1)<i>u<sub>x</sub></i> = 0。因 4<i>u</i><sup>2</sup>+1 ≠ 0，故 <i>u<sub>x</sub></i> = 0；同理 <i>u<sub>y</sub></i> = 0。</p>'
            + '<p>于是 <i>u</i> ≡ 常数 <i>c</i>，<i>v</i> = <i>c</i><sup>2</sup>，<b><i>f</i> ≡ <i>c</i> + i<i>c</i><sup>2</sup>（常数）</b>。</p>'
            + '<p><b>方法</b>：这类题的关键是把 <i>v</i>（或 <i>u</i>）代入 C–R，得到关于偏导的齐次方程，推出偏导为零。</p>')}
          ${box('ex', '例 2-8　解析函数实虚部曲线正交（课件 2-1 p.47）', '<p>设 <i>f</i> = <i>u</i> + i<i>v</i> 解析且 <i>f</i>′ ≠ 0，证明曲线族 <i>u</i>(<i>x</i>,<i>y</i>) = <i>c</i><sub>1</sub> 与 <i>v</i>(<i>x</i>,<i>y</i>) = <i>c</i><sub>2</sub> 相互正交。</p>'
            + '<p><b>证</b>：两族曲线在交点处的斜率分别为 <i>k</i><sub>1</sub> = −<i>u<sub>x</sub></i>/<i>u<sub>y</sub></i>，<i>k</i><sub>2</sub> = −<i>v<sub>x</sub></i>/<i>v<sub>y</sub></i>。由 C–R：</p>'
            + '<p><i>k</i><sub>1</sub><i>k</i><sub>2</sub> = <span class="frac"><span class="num"><i>u<sub>x</sub>v<sub>x</sub></i></span><span class="den"><i>u<sub>y</sub>v<sub>y</sub></i></span></span> = <span class="frac"><span class="num">(−<i>v<sub>y</sub></i>)(<i>u<sub>y</sub></i>)</span><span class="den"><i>u<sub>y</sub></i>(<i>u<sub>x</sub></i>)</span></span> = −1，故两族曲线正交。</p>'
            + '<p><b>意义</b>：这正是「保角映射」的雏形——解析函数把两族正交曲线映成两族正交曲线。</p>')}`
        }
      ],
      summary: {
        must: ['C–R：u_x = v_y，u_y = −v_x', '可微 ⟺ u,v 可微且满足 C–R', 'f′ = u_x + i v_x', '极坐标：u_r = v_θ/r，v_r = −u_θ/r', '区域内 C–R 成立 + 偏导连续 ⇒ 解析'],
        pit: ['只用 C–R 就断定可导（漏掉「可微」）', 'C–R 只在一条曲线上成立就说解析', '把极坐标 C–R 的 1/r 漏掉', '认为 u、v 满足 C–R 就一定有 f 解析（还要在某区域内）'],
        method: ['判定四步：写 u,v → 求四偏导 → 验 C–R → 看成立点集是否为区域', '由 C–R 反求 v（或 u）：用 v_y = u_x 积分再定常数', '证明常数：把条件代入 C–R 推出偏导为零'],
        link: ['第三章的柯西积分定理正是对「解析函数」用的，C–R 是它的分析基础。']
      }
    },

    /* ------------------------------------------------ §2.4 */
    {
      id: '2.4', title: '初等函数', ppt: [4, 47], pptFile: '复变函数 第二章_2-2.pdf',
      intro: '复变初等函数是实变初等函数的推广，但有三处「反常」：指数函数有周期、负数有对数、正弦余弦无界。这三处正是考试与理解的难点。',
      goals: [
        '说出指数函数的定义与三条性質（解析、f′=f、周期 2πi）',
        '写出 Ln z = ln|z| + i Arg z、主值 ln z，并会计算具体值',
        '理解 a^b = e^{b Ln a} 的多值性，会算 i^i、(1+i)^i 等',
        '写出 sin、cos、sh、ch 的指数定义，会用公式算复值',
        '知道反三角、反双曲函数的对数表达式'
      ],
      points: [
        {
          id: 'a', title: '指数函数 eˣ', level: 'core', stars: 5, role: '主要',
          tags: ['定义', '公式'], ppt: 4,
          body: `<p>满足三条「(1) 全平面解析；(2) <i>f</i>′ = <i>f</i>；(3) 当 Im <i>z</i> = 0 时 <i>f</i> = e<sup><i>x</i></sup>」的函数称为<b>指数函数</b>：</p>
          ${fm('e<sup><i>z</i></sup> = exp <i>z</i> = e<sup><i>x</i></sup>(cos <i>y</i> + i sin <i>y</i>)')}
          ${fm('|e<sup><i>z</i></sup>| = e<sup><i>x</i></sup>，&nbsp; Arg(e<sup><i>z</i></sup>) = <i>y</i> + 2<i>k</i>π，&nbsp; e<sup><i>z</i>+2<i>k</i>πi</sup> = e<sup><i>z</i></sup>')}
          ${box('warn', '与实变的三大差别', '<ul><li><b>周期性</b>：e<sup><i>z</i></sup> 以 2πi 为周期，而 e<sup><i>x</i></sup> 不是周期函数。</li><li><b>无零点</b>：e<sup><i>z</i></sup> ≠ 0 恒成立（因 |e<sup><i>z</i></sup>| = e<sup><i>x</i></sup> &gt; 0）。</li><li><b>记号</b>：e<sup><i>z</i></sup> 没有「幂」的意义，只是 exp <i>z</i> 的符号。</li></ul>')}
          ${box('ex', '例 2-9　求值与模（课件 2-2 p.8）', '<p>设 <i>z</i> = <i>x</i> + i<i>y</i>，求 (1) e<sup>2+i</sup>；(2) |e<sup><i>z</i></sup>|；(3) Re(e<sup>1/<i>z</i></sup>)。</p>'
            + '<p><b>解</b>：(1) e<sup>2+i</sup> = e<sup>2</sup>(cos 1 + i sin 1) ≈ 7.389(0.5403 + 0.8415i)。</p>'
            + '<p>(2) |e<sup><i>z</i></sup>| = e<sup><i>x</i></sup>。</p>'
            + '<p>(3) 1/<i>z</i> = <span class="frac"><span class="num"><i>x</i> − i<i>y</i></span><span class="den"><i>x</i><sup>2</sup>+<i>y</i><sup>2</sup></span></span>，故 e<sup>1/<i>z</i></sup> = e<sup><i>x</i>/(<i>x</i><sup>2</sup>+<i>y</i><sup>2</sup>)</sup>·[cos(−<i>y</i>/(<i>x</i><sup>2</sup>+<i>y</i><sup>2</sup>)) + i sin(…)]，实部为 e<sup><i>x</i>/(<i>x</i><sup>2</sup>+<i>y</i><sup>2</sup>)</sup>cos(<span class="frac"><span class="num"><i>y</i></span><span class="den"><i>x</i><sup>2</sup>+<i>y</i><sup>2</sup></span></span>)。</p>'
            + '<p><b>要点</b>：凡是求 e<sup>某复数</sup> 的模、实部，先把指数写成 <i>x</i> + i<i>y</i> 的形式再套定义。</p>')}`
        },
        {
          id: 'b', title: '对数函数 Ln z 与主值', level: 'core', stars: 5, role: '主要',
          tags: ['定义', '必考', '难点'], ppt: 14,
          body: `<p>满足 e<sup><i>w</i></sup> = <i>z</i>（<i>z</i> ≠ 0）的 <i>w</i> 称为 <i>z</i> 的<b>对数</b>：</p>
          ${fm('Ln <i>z</i> = ln|<i>z</i>| + i Arg <i>z</i> = ln|<i>z</i>| + i(arg <i>z</i> + 2<i>k</i>π)，&nbsp; <i>k</i> = 0, ±1, ±2, …')}
          <p>取主值 arg <i>z</i> ∈ (−π, π] 得<b>主值支</b>：</p>
          ${fm('ln <i>z</i> = ln|<i>z</i>| + i arg <i>z</i>')}
          ${box('tip', '关键事实', '<p>Ln <i>z</i> 是多值函数，任意两值相差 2πi 的整数倍；<b>主值支 ln <i>z</i> 在除去原点与负实轴的复平面内处处连续、处处解析</b>，且 (ln <i>z</i>)′ = 1/<i>z</i>；(Ln <i>z</i>)′ = 1/<i>z</i> 也成立（各分支）。</p>'
            + '<p>为什么挖掉负实轴？因为 <i>x</i> &lt; 0 时 arg <i>z</i> 从 −π 跳到 π，主值不连续。</p>')}
          ${box('ex', '例 2-10　求对数（课件 2-2 p.16）', '<p>求 Ln 2、Ln(−1) 及相应主值。</p>'
            + '<p><b>解</b>：Ln 2 = ln 2 + 2<i>k</i>πi，主值 ln 2。</p>'
            + '<p>Ln(−1) = ln 1 + iArg(−1) = (2<i>k</i>+1)πi，主值 πi。</p>'
            + '<p><b>提醒</b>：实变里「负数无对数」，复变里 Ln(−1) = πi 完全合法——这正是复变对实变的推广。</p>')}
          ${box('ex', '例 2-11　解指数方程（课件 2-2 p.17）', '<p>解方程 e<sup><i>z</i></sup> − 1 − √3 i = 0。</p>'
            + '<p><b>解</b>：e<sup><i>z</i></sup> = 1 + √3i = 2e<sup>iπ/3</sup>，故</p>'
            + '<p><i>z</i> = Ln(2e<sup>iπ/3</sup>) = ln 2 + i(π/3 + 2<i>k</i>π)，<i>k</i> = 0, ±1, ±2, …</p>'
            + '<p><b>易错</b>：只写 ln 2 + iπ/3（漏掉 +2<i>k</i>π）——指数方程一定有<b>无穷多</b>个解。</p>')}
          ${box('ex', '例 2-12　含负实部的 Ln（课件 2-2 p.18）', '<p>求 Ln(−2 + 3i)。</p>'
            + '<p><b>解</b>：|−2+3i| = √13，点在第 II 象限，arg = π − arctan(3/2)。</p>'
            + '<p>Ln(−2+3i) = <span class="frac"><span class="num">1</span><span class="den">2</span></span>ln 13 + i[π − arctan(3/2) + 2<i>k</i>π]。</p>'
            + '<p><b>验算</b>：arctan(3/2) ≈ 0.9828，arg ≈ 2.1588 ∈ (π/2, π) ✓（第二象限）。</p>')}`
        },
        {
          id: 'c', title: '乘幂 aᵇ 与幂函数', level: 'core', stars: 5, role: '主要',
          tags: ['定义', '难点', '必考'], ppt: 22,
          body: `${fm('<i>a</i><sup><i>b</i></sup> = e<sup><i>b</i> Ln <i>a</i></sup>，&nbsp; <i>a</i> ≠ 0，<i>b</i> 为任意复数')}
          <p>由于 Ln <i>a</i> 多值，<i>a</i><sup><i>b</i></sup> 一般也<b>多值</b>：</p>
          ${tbl({ head: ['指数 b 的类型', 'a<sup>b</sup> 的取值个数', '例子'], rows: [
            ['<i>b</i> 为整数', '1 个（单值，与通常幂一致）', '<i>z</i><sup>3</sup>'],
            ['<i>b</i> = <i>p</i>/<i>q</i>（既约分数）', '<i>q</i> 个', '<i>z</i><sup>1/3</sup> 有 3 个'],
            ['<i>b</i> 为无理数或虚数', '无穷多个', '1<sup>√2</sup>、i<sup>i</sup>']
          ], caption: '表 2-2 乘幂的多值性' })}
          ${box('warn', '注意区分', '<p>(1) <b><i>z</i><sup><i>n</i></sup></b>（<i>n</i> 为正整数）是单值解析函数，(<i>z</i><sup><i>n</i></sup>)′ = <i>nz</i><sup><i>n</i>−1</sup>。</p>'
            + '<p>(2) <b><i>z</i><sup>1/<i>n</i></sup></b> 有 <i>n</i> 个分支，各分支在除去原点与负实轴的区域内解析，(<i>z</i><sup>1/<i>n</i></sup>)′ = (1/<i>n</i>)<i>z</i><sup>1/<i>n</i>−1</sup>。</p>'
            + '<p>(3) 一般的 <b><i>z</i><sup><i>b</i></sup></b>（<i>b</i> 非整数）多值，各分支同样在挖去原点与负实轴的区域内解析，(<i>z</i><sup><i>b</i></sup>)′ = <i>bz</i><sup><i>b</i>−1</sup>。</p>')}
          ${box('ex', '例 2-13　1^√2 与 i^i（课件 2-2 p.26）', '<p>求 1<sup>√2</sup> 与 i<sup>i</sup> 的值。</p>'
            + '<p><b>解</b>：1<sup>√2</sup> = e<sup>√2 Ln 1</sup> = e<sup>√2·2<i>k</i>πi</sup> = cos(2√2<i>k</i>π) + i sin(2√2<i>k</i>π)，<i>k</i> = 0, ±1, …（<b>无穷多值</b>，且都是模 1 的复数）。</p>'
            + '<p>i<sup>i</sup> = e<sup>i Ln i</sup> = e<sup>i(iπ/2 + 2<i>k</i>πi)</sup> = e<sup>−π/2 − 2<i>k</i>π</sup>，<i>k</i> = 0, ±1, …（全是<b>正实数</b>！主值 e<sup>−π/2</sup> ≈ 0.2079）。</p>'
            + '<p><b>直观</b>：1 的任意次幂不尽是 1；虚数的虚数次幂是实数——这两条最能体现复变与实变的不同。</p>')}
          ${box('ex', '例 2-14　(1+i)^i 的辐角主值（课件 2-2 p.27）', '<p>求 (1+i)<sup>i</sup> 的辐角主值。</p>'
            + '<p><b>解</b>：(1+i)<sup>i</sup> = e<sup>i Ln(1+i)</sup>，Ln(1+i) = <span class="frac"><span class="num">1</span><span class="den">2</span></span>ln 2 + i(π/4 + 2<i>k</i>π)。</p>'
            + '<p>故 i·Ln(1+i) = i·<span class="frac"><span class="num">1</span><span class="den">2</span></span>ln 2 − (π/4 + 2<i>k</i>π)，于是</p>'
            + '<p>(1+i)<sup>i</sup> = e<sup>−(π/4+2<i>k</i>π)</sup>[cos(<span class="frac"><span class="num">1</span><span class="den">2</span></span>ln 2) + i sin(<span class="frac"><span class="num">1</span><span class="den">2</span></span>ln 2)]。</p>'
            + '<p>各值的辐角都是 <span class="frac"><span class="num">1</span><span class="den">2</span></span>ln 2 + 2<i>n</i>π，故辐角主值为 <span class="frac"><span class="num">1</span><span class="den">2</span></span>ln 2。</p>'
            + '<p><b>要点</b>：拆分 i·Ln(1+i) 时实部虚部要分清，最后的辐角看的是虚部系数。</p>')}`
        },
        {
          id: 'd', title: '三角函数与双曲函数', level: 'key', stars: 4, role: '主要',
          tags: ['公式', '易错'], ppt: 30,
          body: `${fm('sin <i>z</i> = <span class="frac"><span class="num">e<sup>i<i>z</i></sup> − e<sup>−i<i>z</i></sup></span><span class="den">2i</span></span>，&nbsp; cos <i>z</i> = <span class="frac"><span class="num">e<sup>i<i>z</i></sup> + e<sup>−i<i>z</i></sup></span><span class="den">2</span></span>')}
          ${fm('sinh <i>z</i> = <span class="frac"><span class="num">e<sup><i>z</i></sup> − e<sup>−<i>z</i></sup></span><span class="den">2</span></span>，&nbsp; cosh <i>z</i> = <span class="frac"><span class="num">e<sup><i>z</i></sup> + e<sup>−<i>z</i></sup></span><span class="den">2</span></span>')}
          <p>核心公式（与实变形式相同，但数值可以很大）：</p>
          ${fm('sin(<i>x</i>+i<i>y</i>) = sin <i>x</i> cosh <i>y</i> + i cos <i>x</i> sinh <i>y</i>')}
          ${fm('cos(<i>x</i>+i<i>y</i>) = cos <i>x</i> cosh <i>y</i> − i sin <i>x</i> sinh <i>y</i>')}
          ${fm('sin i<i>y</i> = i sinh <i>y</i>，&nbsp; cos i<i>y</i> = cosh <i>y</i>，&nbsp; sinh i<i>y</i> = i sin <i>y</i>，&nbsp; cosh i<i>y</i> = cos <i>y</i>')}
          ${box('warn', '与实变最大的不同：无界', '<p>当 <i>y</i> → ±∞ 时，|sin <i>z</i>|、|cos <i>z</i>| → +∞。因为 cosh <i>y</i>、sinh <i>y</i> 无界。所以复变里「|sin <i>z</i>| ≤ 1」<b>不成立</b>，这是很多证明题的关键（刘维尔定理的推论）。</p>')}
          ${box('ex', '例 2-15　求 cos(1+i)（课件 2-2 p.38）', '<p>求 cos(1+i) 与 tan(3−i)。</p>'
            + '<p><b>解</b>：cos(1+i) = cos 1 cosh 1 − i sin 1 sinh 1。</p>'
            + '<p>数值：cos1 ≈ 0.5403，sin1 ≈ 0.8415，cosh1 ≈ 1.5431，sinh1 ≈ 1.1752，故 cos(1+i) ≈ 0.8337 − 0.9889i。</p>'
            + '<p>tan(3−i) = <span class="frac"><span class="num">sin 6 − i sinh 2</span><span class="den">2(cosh<sup>2</sup>1 − sin<sup>2</sup>3)</span></span>（化简时用了 cosh<sup>2</sup>1 − sinh<sup>2</sup>1 = 1）。</p>'
            + '<p><b>方法</b>：一律用「和角公式 + 虚实分离」，不要试图用 tan 的实变周期性质。</p>')}
          ${box('ex', '例 2-16　解 sin z = i sinh 1（课件 2-2 p.37）', '<p>解方程 sin <i>z</i> = i sinh 1。</p>'
            + '<p><b>解</b>：设 <i>z</i> = <i>x</i> + i<i>y</i>，由 sin(<i>x</i>+i<i>y</i>) = sin <i>x</i> cosh <i>y</i> + i cos <i>x</i> sinh <i>y</i> = i sinh 1，比较实虚部：</p>'
            + '<p>sin <i>x</i> cosh <i>y</i> = 0 ⟹ sin <i>x</i> = 0 ⟹ <i>x</i> = <i>k</i>π（因 cosh <i>y</i> ≠ 0）。</p>'
            + '<p>cos <i>x</i> sinh <i>y</i> = sinh 1 ⟹ (−1)<sup><i>k</i></sup> sinh <i>y</i> = sinh 1 ⟹ sinh <i>y</i> = (−1)<sup><i>k</i></sup> sinh 1 ⟹ <i>y</i> = (−1)<sup><i>k</i></sup>。</p>'
            + '<p><b>答案</b>：<i>z</i> = 2<i>n</i>π + i 或 <i>z</i> = (2<i>n</i>+1)π − i，<i>n</i> = 0, ±1, …</p>'
            + '<p><b>易错</b>：由 sinh <i>y</i> = (−1)<sup><i>k</i></sup>sinh1 得 <i>y</i> = (−1)<sup><i>k</i></sup>·1，别漏掉符号。</p>')}
          ${box('ex', '例 2-17　【课件勘误】tanh z = 1 无解', '<p>课件 §2.2 例13 的题目是「解方程 tanh <i>z</i> = 1」，并给出答案 Im <i>z</i> = π/4 + <i>k</i>π/2。</p>'
            + '<p><b>核对</b>：tanh <i>z</i> = sinh <i>z</i>/cosh <i>z</i> = 1 ⟺ sinh <i>z</i> = cosh <i>z</i> ⟺ sinh <i>z</i> − cosh <i>z</i> = 0。而 sinh <i>z</i> − cosh <i>z</i> = −e<sup>−<i>z</i></sup> ≠ 0 恒成立，故<b>方程无解</b>。</p>'
            + '<p>课件实际解的是 |tanh <i>z</i>| = 1：令 <i>u</i> = e<sup>2<i>z</i></sup>，由 |<i>u</i>−1| = |<i>u</i>+1| 得 Re <i>u</i> = 0，即 e<sup>2<i>x</i></sup>cos 2<i>y</i> = 0 ⟹ cos 2<i>y</i> = 0 ⟹ <i>y</i> = π/4 + <i>k</i>π/2。这才是课件的结论。</p>'
            + '<p><b>结论</b>：原题若为 tanh <i>z</i> = 1，答案应写「无解」；若为 |tanh <i>z</i>| = 1，则 Im <i>z</i> = π/4 + <i>k</i>π/2，<i>x</i> 任意。做题时请以题面等式为准。</p>')}`
        },
        {
          id: 'e', title: '反三角函数与反双曲函数', level: 'ext', stars: 2, role: '了解',
          tags: ['公式', '拓展'], ppt: 43,
          body: `<p>由 <i>z</i> = cos <i>w</i> 解出 <i>w</i> 即得反余弦的对数表达式（推导：令 <i>u</i> = e<sup>i<i>w</i></sup>，解二次方程 <i>u</i><sup>2</sup> − 2<i>zu</i> + 1 = 0）：</p>
          ${fm('Arccos <i>z</i> = −i Ln(<i>z</i> + √(<i>z</i><sup>2</sup> − 1))')}
          ${fm('Arcsin <i>z</i> = −i Ln(i<i>z</i> + √(1 − <i>z</i><sup>2</sup>))')}
          ${fm('Arctan <i>z</i> = <span class="frac"><span class="num">i</span><span class="den">2</span></span> Ln<span class="frac"><span class="num">1 + i<i>z</i></span><span class="den">1 − i<i>z</i></span></span>')}
          <p>反双曲函数：</p>
          ${fm('Arsinh <i>z</i> = Ln(<i>z</i> + √(<i>z</i><sup>2</sup>+1))，&nbsp; Arcosh <i>z</i> = Ln(<i>z</i> + √(<i>z</i><sup>2</sup>−1))，&nbsp; Artanh <i>z</i> = <span class="frac"><span class="num">1</span><span class="den">2</span></span>Ln<span class="frac"><span class="num">1+<i>z</i></span><span class="den">1−<i>z</i></span></span>')}
          ${box('ex', '例 2-18　求 Arctan(2+3i)（课件 2-2 p.46）', '<p>求 Arctan(2+3i)。</p>'
            + '<p><b>解</b>：Arctan <i>z</i> = <span class="frac"><span class="num">i</span><span class="den">2</span></span>Ln<span class="frac"><span class="num">1+i<i>z</i></span><span class="den">1−i<i>z</i></span></span>，代入 <i>z</i> = 2+3i：</p>'
            + '<p>1 + i<i>z</i> = 1 + i(2+3i) = −2 + 2i；1 − i<i>z</i> = 1 − i(2+3i) = 4 − 2i。</p>'
            + '<p>比值 = (−2+2i)/(4−2i) = 乘共轭 (−2+2i)(4+2i)/20 = (−12+4i)/20 = −3/5 + i/5。</p>'
            + '<p>故 Arctan(2+3i) = <span class="frac"><span class="num">i</span><span class="den">2</span></span>[ln(√10/5) + i(π − arctan(1/3) + 2<i>k</i>π)]。</p>'
            + '<p><b>要点</b>：先化简 i<i>z</i>，再算比值与辐角；注意 −3/5+i/5 在第二象限。</p>')}`
        }
      ],
      summary: {
        must: ['e^z = e^x(cos y + i sin y)，周期 2πi', 'Ln z = ln|z| + i Arg z，主值 ln z（−π<arg≤π）', 'a^b = e^{bLn a}；b 为整数单值，p/q 有 q 个值，无理/虚数无穷多值', 'sin z、cos z 用指数定义；|sin z|、|cos z| 无界', 'sin(x+iy) 与 cos(x+iy) 的展开式'],
        pit: ['解 e^z = a 时漏掉 2kπi', '把 Ln 当单值函数用', '以为 1^b ≡ 1', '以为 |sin z| ≤ 1', 'tanh z = 1 误以为有解'],
        method: ['求复值函数：先化 x+iy 再套定义', '解指数/三角方程：比较实虚部 + 加 2kπ', '幂值：e^{b(ln|a| + i arg a + 2kπi)} 逐项写清'],
        link: ['第四章用 e^z、Ln z 的展开求泰勒/洛朗级数；第五章用幂函数的奇点分类。']
      }
    }
  ],

  quiz: [
    { id: 'Q01', sec: '2.1', type: 'calc', diff: 2, src: '课件 2-1 例1', ppt: 5, pptFile: '复变函数 第二章_2-1.pdf',
      q: '用定义求 <i>f</i>(<i>z</i>) = <i>z</i><sup>3</sup> 的导数。',
      ans: '3<i>z</i><sup>2</sup>',
      sol: '<p>[(<i>z</i>+Δ<i>z</i>)<sup>3</sup> − <i>z</i><sup>3</sup>]/Δ<i>z</i> = 3<i>z</i><sup>2</sup> + 3<i>z</i>Δ<i>z</i> + (Δ<i>z</i>)<sup>2</sup> → 3<i>z</i><sup>2</sup>（Δ<i>z</i> → 0）。</p>' },
    { id: 'Q02', sec: '2.1', type: 'judge', diff: 2, src: '自编·概念', ppt: 10, pptFile: '复变函数 第二章_2-1.pdf',
      q: '判断：若 <i>f</i>(<i>z</i>) 在 <i>z</i><sub>0</sub> 连续，则 <i>f</i> 在 <i>z</i><sub>0</sub> 可导。',
      ans: '错误',
      sol: '<p>可导 ⇒ 连续，反之不成立。<i>f</i>(<i>z</i>) = <span class="ov"><i>z</i></span> 在全平面连续，但处处不可导（差商极限随方向改变）。</p>' },
    { id: 'Q03', sec: '2.1', type: 'calc', diff: 2, src: '课件 2-1 例3', ppt: 8, pptFile: '复变函数 第二章_2-1.pdf',
      q: '证明 <i>f</i>(<i>z</i>) = <i>x</i> + 2<i>yi</i> 在复平面上处处不可导。',
      ans: '沿水平方向差商 → 1，沿竖直方向差商 → 2',
      sol: '<p>差商 = (Δ<i>x</i> + 2iΔ<i>y</i>)/(Δ<i>x</i> + iΔ<i>y</i>)。</p><p>沿 Δ<i>y</i> = 0：比值 = 1；沿 Δ<i>x</i> = 0：比值 = 2iΔ<i>y</i>/(iΔ<i>y</i>) = 2。两者不等，故极限不存在。</p>' },
    { id: 'Q04', sec: '2.2', type: 'choice', diff: 2, src: '课件 2-1 例4', ppt: 24, pptFile: '复变函数 第二章_2-1.pdf',
      q: '函数 <i>h</i>(<i>z</i>) = <span class="ov"><i>z</i></span><sup>2</sup> 的可导点是（　）。',
      opts: ['全平面处处可导', '仅在 <i>z</i> = 0 可导', '在实轴上可导', '处处不可导'],
      ans: 'B',
      sol: '<p><i>z</i><sub>0</sub> = 0 时差商 → 0，可导；<i>z</i><sub>0</sub> ≠ 0 时差商 = <span class="ov"><i>z</i></span><sub>0</sub> + Δ<i>z</i>·<span class="ov">(Δ<i>z</i>)</span>/Δ<i>z</i>，后项 = (Δ<i>z</i>/Δ<i>z</i>) 的共轭，随方向变化，故不可导。</p><p>仅在 0 可导，故处处不解析。</p>' },
    { id: 'Q05', sec: '2.3', type: 'calc', diff: 2, src: '课件 2-1 例1', ppt: 35, pptFile: '复变函数 第二章_2-1.pdf',
      q: '判断 <i>f</i>(<i>z</i>) = <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup> + 2<i>xyi</i> 在何处解析，并求导数。',
      ans: '全平面解析，<i>f</i>′ = 2<i>z</i>',
      sol: '<p><i>u</i> = <i>x</i><sup>2</sup>−<i>y</i><sup>2</sup>，<i>v</i> = 2<i>xy</i>；<i>u<sub>x</sub></i> = 2<i>x</i> = <i>v<sub>y</sub></i>，<i>u<sub>y</sub></i> = −2<i>y</i> = −<i>v<sub>x</sub></i>，C–R 恒成立且偏导连续，故全平面解析。</p><p><i>f</i>′ = <i>u<sub>x</sub></i> + i<i>v<sub>x</sub></i> = 2<i>x</i> + 2i<i>y</i> = 2<i>z</i> ✓（正是 <i>z</i><sup>2</sup>）。</p>' },
    { id: 'Q06', sec: '2.3', type: 'calc', diff: 3, src: '课件 2-1 例2', ppt: 38, pptFile: '复变函数 第二章_2-1.pdf',
      q: '证明 <i>f</i>(<i>z</i>) = <span class="ov"><i>z</i></span><sup>2</sup> 在复平面上不解析。',
      ans: 'C–R 仅在 <i>z</i> = 0 一点成立，故仅在原点可导、处处不解析',
      sol: '<p><span class="ov"><i>z</i></span><sup>2</sup> = (<i>x</i> − i<i>y</i>)<sup>2</sup> = <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup> − 2<i>xy</i>i，故 <i>u</i> = <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup>，<i>v</i> = −2<i>xy</i>。</p>'
        + '<p><i>u<sub>x</sub></i> = 2<i>x</i>，<i>v<sub>y</sub></i> = −2<i>x</i>；由 <i>u<sub>x</sub></i> = <i>v<sub>y</sub></i> 得 <i>x</i> = 0。</p>'
        + '<p><i>u<sub>y</sub></i> = −2<i>y</i>，<i>v<sub>x</sub></i> = −2<i>y</i>；由 <i>u<sub>y</sub></i> = −<i>v<sub>x</sub></i> 得 −2<i>y</i> = 2<i>y</i>，即 <i>y</i> = 0。</p>'
        + '<p>两个条件合起来只有 <i>z</i> = 0。故仅在原点可导，处处不解析。</p>'
        + '<p><b>勘误提示</b>：课件此处只写了「仅当 <i>x</i> = 0 时满足 C–R」，漏掉了第二个方程给出的 <i>y</i> = 0，正确结论是只在原点成立。</p>' },
    { id: 'Q07', sec: '2.3', type: 'fill', diff: 2, src: '自编·极坐标 C–R', ppt: 17, pptFile: '复变函数 第二章_2-1.pdf',
      q: '极坐标下 C–R 方程为 <i>u<sub>r</sub></i> = ______，<i>v<sub>r</sub></i> = ______。',
      ans: '<i>u<sub>r</sub></i> = <i>v<sub>θ</sub></i>/<i>r</i>，<i>v<sub>r</sub></i> = −<i>u<sub>θ</sub></i>/<i>r</i>',
      sol: '<p>由直角坐标 C–R 经链式法则可得 <i>u<sub>r</sub></i> = (1/<i>r</i>)<i>v<sub>θ</sub></i>，<i>v<sub>r</sub></i> = −(1/<i>r</i>)<i>u<sub>θ</sub></i>，且 <i>f</i>′ = e<sup>−i<i>θ</i></sup>(<i>u<sub>r</sub></i> + i<i>v<sub>r</sub></i>)。</p>' },
    { id: 'Q08', sec: '2.3', type: 'calc', diff: 3, src: '自编·由 u 求 v', ppt: 33, pptFile: '复变函数 第二章_2-1.pdf',
      q: '已知解析函数 <i>f</i> = <i>u</i> + i<i>v</i> 的 <i>u</i> = <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup>，且 <i>f</i>(0) = 0，求 <i>f</i>(<i>z</i>)。',
      ans: '<i>f</i>(<i>z</i>) = <i>z</i><sup>2</sup>',
      sol: '<p><i>v<sub>y</sub></i> = <i>u<sub>x</sub></i> = 2<i>x</i> ⟹ <i>v</i> = 2<i>xy</i> + <i>φ</i>(<i>x</i>)。</p>'
        + '<p><i>v<sub>x</sub></i> = 2<i>y</i> + <i>φ</i>′(<i>x</i>) = −<i>u<sub>y</sub></i> = 2<i>y</i> ⟹ <i>φ</i>′(<i>x</i>) = 0 ⟹ <i>φ</i> = <i>C</i>。</p>'
        + '<p>由 <i>f</i>(0) = 0 得 <i>C</i> = 0，故 <i>f</i> = <i>x</i><sup>2</sup>−<i>y</i><sup>2</sup> + 2<i>xyi</i> = <i>z</i><sup>2</sup>。</p>' },
    { id: 'Q09', sec: '2.4', type: 'calc', diff: 2, src: '课件 2-2 例4', ppt: 16, pptFile: '复变函数 第二章_2-2.pdf',
      q: '求 Ln(−1) 及其主值。',
      ans: 'Ln(−1) = (2<i>k</i>+1)πi，主值 πi',
      sol: '<p>|−1| = 1，Arg(−1) = π + 2<i>k</i>π，故 Ln(−1) = ln1 + i(π+2<i>k</i>π) = (2<i>k</i>+1)πi；主值 arg(−1) = π，故主值为 πi。</p>' },
    { id: 'Q10', sec: '2.4', type: 'calc', diff: 3, src: '课件 2-2 例7', ppt: 26, pptFile: '复变函数 第二章_2-2.pdf',
      q: '求 i<sup>i</sup> 的全部值。',
      ans: 'e<sup>−π/2−2<i>k</i>π</sup>，<i>k</i> ∈ ℤ',
      sol: '<p>i<sup>i</sup> = e<sup>i Ln i</sup>，Ln i = ln1 + i(π/2 + 2<i>k</i>π) = i(π/2+2<i>k</i>π)。</p>'
        + '<p>故 i·Ln i = −(π/2 + 2<i>k</i>π)，i<sup>i</sup> = e<sup>−π/2−2<i>k</i>π</sup>，全为正实数，主值 e<sup>−π/2</sup> ≈ 0.2079。</p>' },
    { id: 'Q11', sec: '2.4', type: 'calc', diff: 3, src: '课件 2-2 例12', ppt: 38, pptFile: '复变函数 第二章_2-2.pdf',
      q: '求 cos(1 + i) 的实部与虚部。',
      ans: '实部 cos1·cosh1，虚部 −sin1·sinh1',
      sol: '<p>cos(<i>x</i>+i<i>y</i>) = cos <i>x</i> cosh <i>y</i> − i sin <i>x</i> sinh <i>y</i>，取 <i>x</i> = <i>y</i> = 1 得 Re = cos1cosh1，Im = −sin1sinh1。</p>'
        + '<p>数值：≈ 0.8337 − 0.9889i。</p>' },
    { id: 'Q12', sec: '2.4', type: 'judge', diff: 3, src: '自编·勘误辨析', ppt: 42, pptFile: '复变函数 第二章_2-2.pdf',
      q: '判断：方程 tanh <i>z</i> = 1 有解，其解满足 Im <i>z</i> = π/4 + <i>k</i>π/2。',
      ans: '错误（该结论属于 |tanh z| = 1）',
      sol: '<p>tanh <i>z</i> = 1 ⟺ sinh <i>z</i> = cosh <i>z</i> ⟺ −e<sup>−<i>z</i></sup> = 0，无解。</p>'
        + '<p>由 |tanh <i>z</i>| = 1（即 Re(e<sup>2<i>z</i></sup>) = 0）才得到 Im <i>z</i> = π/4 + <i>k</i>π/2。课件例13 把两者混了，此处以本解析为准。</p>' }
  ]
});
