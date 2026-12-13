/* ============================================================
   第三章 复变函数的积分
   课件：复变函数 第三章/3-1 ~ 3-7.pdf
   ============================================================ */
KB.chapters.push({
  id: 'ch3', part: 'complex', num: '第三章', label: '第三章', title: '复变函数的积分',
  sub: '积分定义 → 柯西–古萨定理 → 复合闭路 → 原函数 → 柯西积分公式 → 高阶导数 → 调和函数',
  desc: '复积分把「解析」变成可计算的工具：解析函数沿闭路积分为零（柯西–古萨），闭路可以自由变形（复合闭路），边界值决定内部值（柯西公式），一阶导数存在就无穷阶可导（高阶导数公式）。这一章的结论几乎每一道复变题都会用到。',
  glyph: '叁',
  ppt: { f: '复变函数 第三章_3-1.pdf', pages: 29 },
  lede: '本章有一条清晰的递进链：<b>柯西–古萨</b>（单连通、解析 ⇒ 闭路积分为 0）→ <b>复合闭路</b>（多连通怎么办）→ <b>原函数</b>（积分与路径无关就能用牛顿–莱布尼茨）→ <b>柯西公式</b>（用边界值表示内部值）→ <b>高阶导数</b>（解析 ⇒ 无穷可微）。积分技巧上，永远优先「找奇点、看闭路、套公式」，而不是硬算参数积分。',
  map: [
    { t: '积分的概念与性质', s: '3.1', p: 3, kids: ['有向曲线与正向', '参数法：∫f[z(t)]z′(t)dt', '∮dz/(z−z₀)^{n+1}', '估值不等式 ML'] },
    { t: '柯西–古萨定理', s: '3.2', p: 13, kids: ['单连通 + 解析 ⇒ 闭路积分为 0', '条件：单连通不能丢', '逆命题不成立'] },
    { t: '复合闭路定理', s: '3.3', p: 27, kids: ['闭路变形原理', '外边界 + 内边界（内边界反向）', '多连通域的处理'] },
    { t: '原函数与 N–L 公式', s: '3.4', p: 32, kids: ['单连通解析 ⇒ 积分与路径无关', 'F(z)=∫f dξ，F′=f', '∫f dz = G(z₂)−G(z₁)'] },
    { t: '柯西积分公式', s: '3.5', p: 55, kids: ['f(z₀) = ∮f/(z−z₀) dz /2πi', 'z₀ 必须在内部', '平均值定理'] },
    { t: '高阶导数', s: '3.6', p: 18, kids: ['f^{(n)}(z₀) = n!∮f/(z−z₀)^{n+1}/2πi', '解析⇒无穷可微', '柯西不等式、刘维尔、Morera'] },
    { t: '调和函数', s: '3.7', p: 33, kids: ['u_xx+u_yy=0', '解析函数的实虚部调和', '共轭调和函数求法'] }
  ],
  sections: [
    /* ------------------------------------------------ §3.1 */
    {
      id: '3.1', title: '复积分的概念、计算与性质', ppt: [3, 26], pptFile: '复变函数 第三章_3-1.pdf',
      intro: '复积分是沿着复平面上的曲线做「和式的极限」，本质上是两个二元实线积分的组合。',
      goals: [
        '说出有向曲线、简单闭曲线正向的规定',
        '掌握参数法计算复积分：∫_C f(z)dz = ∫_α^β f[z(t)]z′(t)dt',
        '记住重要结论 ∮ dz/(z−z₀)^{n+1}，并理解它与半径无关',
        '会用估值不等式 |∫_C f dz| ≤ ML'
      ],
      points: [
        {
          id: 'a', title: '定义与参数计算法', level: 'core', stars: 5, role: '主要',
          tags: ['定义', '方法'], ppt: 3,
          body: `<p>设 <i>C</i> 是区域 <i>D</i> 内从 <i>A</i> 到 <i>B</i> 的光滑有向曲线，<i>f</i> 在 <i>D</i> 内定义。把 <i>C</i> 分成 <i>n</i> 段，在每段上任取 <i>ζ<sub>k</sub></i>，作和 <i>S<sub>n</sub></i> = Σ<i>f</i>(<i>ζ<sub>k</sub></i>)Δ<i>z<sub>k</sub></i>，当 max|Δ<i>z<sub>k</sub></i>| → 0 时若 <i>S<sub>n</sub></i> 有唯一极限，称为 <i>f</i> 沿 <i>C</i> 的积分：</p>
          ${fm('<span style="font-size:1.1em">∫</span><sub><i>C</i></sub> <i>f</i>(<i>z</i>)d<i>z</i> = lim<sub><i>n</i>→∞</sub> Σ<sub><i>k</i>=1</sub><sup><i>n</i></sup> <i>f</i>(<i>ζ<sub>k</sub></i>)Δ<i>z<sub>k</sub></i>')}
          ${box('tip', '参数法（最常用）', '<p>设 <i>C</i>: <i>z</i> = <i>z</i>(<i>t</i>)（<i>α</i> ≤ <i>t</i> ≤ <i>β</i>，起点对应 <i>α</i>，终点对应 <i>β</i>），则</p>'
            + '<p>∫<sub><i>C</i></sub> <i>f</i>(<i>z</i>)d<i>z</i> = ∫<sub><i>α</i></sub><sup><i>β</i></sup> <i>f</i>[<i>z</i>(<i>t</i>)]<i>z</i>′(<i>t</i>)d<i>t</i>。</p>'
            + '<p>这是<b>唯一</b>通用的计算方法：把复积分化成关于实参数 <i>t</i> 的定积分。</p>')}
          ${box('tip', '正向的规定', '<p>简单闭曲线的<b>正向</b>：沿此前進时，曲线内部始终在左手边（逆时针）。反向记为 <i>C</i><sup>−</sup>。</p>')}
          ${box('ex', '例 3-1　∫ z dz 沿直线段（课件 3-1 p.17）', '<p>计算 ∫<sub><i>C</i></sub> <i>z</i>d<i>z</i>，<i>C</i> 为从原点到 3+4i 的直线段。</p>'
            + '<p><b>解</b>：<i>z</i>(<i>t</i>) = (3+4i)<i>t</i>，0 ≤ <i>t</i> ≤ 1，d<i>z</i> = (3+4i)d<i>t</i>，故</p>'
            + '<p>∫<sub><i>C</i></sub> <i>z</i>d<i>z</i> = ∫<sub>0</sub><sup>1</sup> (3+4i)<i>t</i>·(3+4i)d<i>t</i> = (3+4i)<sup>2</sup>∫<sub>0</sub><sup>1</sup><i>t</i>d<i>t</i> = (3+4i)<sup>2</sup>/2。</p>'
            + '<p><b>注意</b>：(3+4i)<sup>2</sup>/2 = (−7+24i)/2，与「<i>z</i><sup>2</sup>/2 从 0 到 3+4i」的结果一致——这暗示 <i>z</i> 解析，积分与路径无关。</p>')}
          ${box('ex', '例 3-2　同一函数不同路径（课件 3-1 p.19）', '<p>计算 ∫<sub><i>C</i></sub> Re <i>z</i> d<i>z</i>，<i>C</i> 分别为 (1) 原点到 1+i 的直线段；(2) 抛物线 <i>y</i> = <i>x</i><sup>2</sup> 上同一段；(3) 沿 <i>x</i> 轴到 1 再竖直上到 1+i 的折线。</p>'
            + '<p><b>解</b>：(1) <i>z</i> = <i>t</i>+i<i>t</i>，Re <i>z</i> = <i>t</i>，d<i>z</i> = (1+i)d<i>t</i>，得 (1+i)∫<sub>0</sub><sup>1</sup><i>t</i>d<i>t</i> = (1+i)/2。</p>'
            + '<p>(2) <i>z</i> = <i>t</i>+i<i>t</i><sup>2</sup>，Re <i>z</i> = <i>t</i>，d<i>z</i> = (1+2i<i>t</i>)d<i>t</i>，得 ∫<sub>0</sub><sup>1</sup>(<i>t</i>+2i<i>t</i><sup>2</sup>)d<i>t</i> = 1/2 + 2i/3。</p>'
            + '<p>(3) 第一段 ∫<sub>0</sub><sup>1</sup><i>t</i>d<i>t</i> = 1/2；第二段 Re <i>z</i> = 1，∫<sub>0</sub><sup>1</sup>i d<i>t</i> = i；合计 1/2 + i。</p>'
            + '<p><b>结论</b>：三个值互不相同 ⇒ Re <i>z</i> 的积分<b>与路径有关</b>（因为 Re <i>z</i> 不解析）。</p>')}`
        },
        {
          id: 'b', title: '重要结论与估值不等式', level: 'core', stars: 5, role: '主要',
          tags: ['公式', '必考'], ppt: 23,
          body: `${box('thm', '必背结论', '<p>设 <i>C</i> 是以 <i>z</i><sub>0</sub> 为心、<i>r</i> 为半径的正向圆周，<i>n</i> 为整数，则</p>'
            + '<p>∮<sub><i>C</i></sub> <span class="frac"><span class="num">d<i>z</i></span><span class="den">(<i>z</i> − <i>z</i><sub>0</sub>)<sup><i>n</i>+1</sup></span></span> = 2πi（<i>n</i> = 0）；&nbsp; = 0（<i>n</i> ≠ 0）。</p>'
            + '<p>特别地 ∮<sub><i>C</i></sub> d<i>z</i> = 0（<i>n</i> = −1 时？注意 <i>n</i> = −1 对应 ∫d<i>z</i> = 0），∮<sub><i>C</i></sub> <span class="frac"><span class="num">d<i>z</i></span><span class="den"><i>z</i> − <i>z</i><sub>0</sub></span></span> = 2πi。</p>'
            + '<p><b>积分值与圆的中心、半径无关</b>，只与「绕了几圈、绕哪个点」有关。</p>')}
          <p>推导要点：设 <i>z</i> = <i>z</i><sub>0</sub> + <i>r</i>e<sup>i<i>θ</i></sup>，则 d<i>z</i> = i<i>r</i>e<sup>i<i>θ</i></sup>d<i>θ</i>，</p>
          ${fm('∮ <span class="frac"><span class="num">d<i>z</i></span><span class="den">(<i>z</i>−<i>z</i><sub>0</sub>)<sup><i>n</i>+1</sup></span></span> = ∫<sub>0</sub><sup>2π</sup> <span class="frac"><span class="num">i<i>r</i>e<sup>i<i>θ</i></sup></span><span class="den"><i>r</i><sup><i>n</i>+1</sup>e<sup>i(<i>n</i>+1)<i>θ</i></sup></span></span> d<i>θ</i> = <span class="frac"><span class="num">i</span><span class="den"><i>r</i><sup><i>n</i></sup></span></span>∫<sub>0</sub><sup>2π</sup> e<sup>−i<i>nθ</i></sup>d<i>θ</i>')}
          <p><i>n</i> = 0 时该积分为 2πi；<i>n</i> ≠ 0 时 ∫<sub>0</sub><sup>2π</sup>(cos <i>nθ</i> − i sin <i>nθ</i>)d<i>θ</i> = 0。</p>
          ${box('thm', '估值不等式', '<p>若 <i>C</i> 的长度为 <i>L</i>，|<i>f</i>(<i>z</i>)| ≤ <i>M</i> 在 <i>C</i> 上成立，则</p>'
            + '<p>|∫<sub><i>C</i></sub> <i>f</i>(<i>z</i>)d<i>z</i>| ≤ ∫<sub><i>C</i></sub>|<i>f</i>|d<i>s</i> ≤ <i>ML</i>。</p>'
            + '<p>用途：证明极限为 0、估计积分大小（第六章刘维尔定理的关键）。</p>')}`
        }
      ],
      summary: {
        must: ['∫_C f dz = ∫_α^β f[z(t)]z′(t)dt', '∮ dz/(z−z₀)^{n+1} = 2πi (n=0)，其余为 0', '|∫_C f dz| ≤ ML'],
        pit: ['参数区间方向搞反（应从起点到终点）', '把 ∮dz/z 也算成 0（应为 2πi）', '忘记 d<i>z</i> = <i>z</i>′(<i>t</i>)d<i>t</i> 中的导数'],
        method: ['优先用参数法；若能判断解析 + 闭路，直接用柯西定理', '遇到 |z−z₀|=r 一律设 z=z₀+re^{iθ}'],
        link: ['下一节把「积分与路径无关」的条件精确化为：单连通域内解析。']
      }
    },

    /* ------------------------------------------------ §3.2 */
    {
      id: '3.2', title: '柯西–古萨定理与复合闭路', ppt: [13, 40], pptFile: '复变函数 第三章_3-2.pdf',
      intro: '柯西–古萨定理是复变函数论的第一块基石：解析函数在单连通域内沿任何闭路的积分为零。',
      goals: [
        '叙述柯西–古萨定理及其成立条件',
        '会用「挖洞」法把多连通域化为单连通域（复合闭路定理）',
        '掌握闭路变形原理，并注意内边界的方向'
      ],
      points: [
        {
          id: 'a', title: '柯西–古萨基本定理', level: 'core', stars: 5, role: '主要',
          tags: ['定理', '必考'], ppt: 13,
          body: `${box('thm', '柯西–古萨定理', '<p>若 <i>f</i>(<i>z</i>) 在<b>单连通域</b> <i>B</i> 内处处解析，则 <i>f</i> 沿 <i>B</i> 内任何一条闭曲线 <i>C</i> 的积分为零：</p>'
            + '<p>∮<sub><i>C</i></sub> <i>f</i>(<i>z</i>)d<i>z</i> = 0。</p>'
            + '<p>（<i>C</i> 不必是简单曲线；若 <i>f</i> 在闭区域 <i>B</i> = <i>B</i> ∪ <i>C</i> 上解析，或在内解析、在闭域上连续，结论仍成立。）</p>')}
          ${box('warn', '两个「不能」', '<p><b>不能丢「单连通」</b>：<i>f</i>(<i>z</i>) = 1/<i>z</i> 在圆环 1/2 &lt; |<i>z</i>| &lt; 3/2 内解析，但 ∮<sub>|<i>z</i>|=1</sub> d<i>z</i>/<i>z</i> = 2πi ≠ 0，因为该圆环是多连通域。</p>'
            + '<p><b>不能反用</b>：由 ∮<sub><i>C</i></sub> <i>f</i>d<i>z</i> = 0 推不出 <i>f</i> 在 <i>C</i> 内解析（例如 <i>f</i> = 1/<i>z</i><sup>2</sup> 在 |<i>z</i>| = 1 内除 0 外解析，积分仍为 0）。</p>')}
          ${box('ex', '例 3-3　直接套定理（课件 3-2 p.9）', '<p>计算 ∮<sub>|<i>z</i>|=1</sub> <span class="frac"><span class="num">1</span><span class="den">2<i>z</i> − 3</span></span>d<i>z</i>。</p>'
            + '<p><b>解</b>：1/(2<i>z</i>−3) 的奇点是 <i>z</i> = 3/2，在 |<i>z</i>| = 1 外，故在 |<i>z</i>| ≤ 1 内解析，由柯西–古萨定理积分为 <b>0</b>。</p>'
            + '<p><b>方法</b>：先找奇点，再看奇点是否在闭路内部——这是所有闭路积分题的第一步。</p>')}`
        },
        {
          id: 'b', title: '复合闭路定理与闭路变形', level: 'core', stars: 5, role: '主要',
          tags: ['定理', '难点', '方法'], ppt: 27,
          body: `${box('thm', '复合闭路定理', '<p>设 <i>C</i> 为多连通域 <i>D</i> 内的一条简单闭曲线，<i>C</i><sub>1</sub>, …, <i>C<sub>n</sub></i> 是在 <i>C</i> 内部的简单闭曲线，它们互不包含也互不相交，且以 <i>C</i> 与 <i>C<sub>1</sub></i>, …, <i>C<sub>n</sub></i> 为边界的区域全含于 <i>D</i>。若 <i>f</i> 在 <i>D</i> 内解析，则</p>'
            + '<p>∮<sub><i>C</i></sub> <i>f</i>d<i>z</i> = ∮<sub><i>C</i><sub>1</sub></sub> <i>f</i>d<i>z</i> + ⋯ + ∮<sub><i>C<sub>n</sub></sub></sub> <i>f</i>d<i>z</i>，</p>'
            + '<p>其中 <i>C</i> 取正向，<b><i>C<sub>k</sub></i> 均取正向</b>（相对于各自围成的区域）。</p>'
            + '<p>等价说法（闭路变形原理）：在同伦变形过程中不越过奇点，积分值不变。</p>')}
          ${box('tip', '「挖洞法」的实操', '<p>要算 ∮<sub><i>C</i></sub> <i>f</i>d<i>z</i>，而 <i>f</i> 在 <i>C</i> 内有 <i>n</i> 个奇点 <i>z</i><sub>1</sub>, …, <i>z<sub>n</sub></i>：</p>'
            + '<p>① 在每个奇点周围作足够小的正向圆 <i>C<sub>k</sub></i>；② 由复合闭路定理，∮<sub><i>C</i></sub> = Σ ∮<sub><i>C<sub>k</sub></sub></sub>；③ 每个小圆用柯西公式或留数算出。</p>'
            + '<p><b>注意</b>：复合闭路公式里把内边界写成「正向外边界 + 负向内边界」时符号要变，两种写法别混。</p>')}
          ${box('ex', '例 3-4　两个奇点的闭路积分（课件 3-3 p.10）', '<p>计算 ∮<sub><i>C</i></sub> <span class="frac"><span class="num">2<i>z</i> − 1</span><span class="den"><i>z</i><sup>2</sup> − <i>z</i></span></span>d<i>z</i>，<i>C</i> 为包含 |<i>z</i>| = 1 在内的正向简单闭曲线。</p>'
            + '<p><b>解</b>：被积函数 = <span class="frac"><span class="num">2<i>z</i>−1</span><span class="den"><i>z</i>(<i>z</i>−1)</span></span>，奇点 <i>z</i> = 0, 1 都在 <i>C</i> 内。作两个小圆 <i>C</i><sub>1</sub>（含 0）、<i>C</i><sub>2</sub>（含 1），由复合闭路定理分解。</p>'
            + '<p><i>C</i><sub>1</sub> 上：被积函数 = <span class="frac"><span class="num">(2<i>z</i>−1)/(<i>z</i>−1)</span><span class="den"><i>z</i></span></span>，由柯西公式得 2πi·<span class="frac"><span class="num">2·0 − 1</span><span class="den">0 − 1</span></span> = 2πi。</p>'
            + '<p><i>C</i><sub>2</sub> 上：被积函数 = <span class="frac"><span class="num">(2<i>z</i>−1)/<i>z</i></span><span class="den"><i>z</i>−1</span></span>，得 2πi·<span class="frac"><span class="num">2·1 − 1</span><span class="den">1</span></span> = 2πi。</p>'
            + '<p><b>答案</b>：2πi + 2πi = <b>4πi</b>。</p>'
            + '<p><b>验算（留数）</b>：在 <i>z</i> = 0 处 <span class="frac"><span class="num">2<i>z</i>−1</span><span class="den"><i>z</i>(<i>z</i>−1)</span></span> 的留数为 <span class="frac"><span class="num">2·0−1</span><span class="den">0−1</span></span> = 1；在 <i>z</i> = 1 处为 <span class="frac"><span class="num">2·1−1</span><span class="den">1</span></span> = 1。和为 2，乘 2πi 得 4πi ✓。</p>')}`
        }
      ],
      summary: {
        must: ['单连通 + 解析 ⇒ 闭路积分为 0', '复合闭路：∮_C = Σ∮_{Ck}（Ck 取正）', '闭路变形原理：不越过奇点，积分不变'],
        pit: ['忘检查奇点是否在内部', '内边界方向取错导致符号错', '对多连通域直接用柯西–古萨'],
        method: ['第一步永远：找出所有奇点，判断在不在闭路内', '多个奇点 → 挖洞分解', '一个奇点 → 柯西公式'],
        link: ['下一节把「与路径无关」转化为原函数的存在，从而能用牛顿–莱布尼茨公式。']
      }
    },

    /* ------------------------------------------------ §3.3 */
    {
      id: '3.3', title: '原函数与牛顿–莱布尼茨公式', ppt: [32, 40], pptFile: '复变函数 第三章_3-4.pdf',
      intro: '在单连通域内，解析函数的积分只与起点、终点有关，于是可以像实变一样「求原函数、代端点」。',
      goals: [
        '说出两个准备定理（积分与路径无关、变上限积分是原函数）',
        '叙述原函数存在定理与牛顿–莱布尼茨公式',
        '会用 N–L 公式计算积分'
      ],
      points: [
        {
          id: 'a', title: '原函数存在定理与 N–L 公式', level: 'core', stars: 4, role: '主要',
          tags: ['定理', '方法'], ppt: 32,
          body: `${box('thm', '定理', '<p>若 <i>f</i> 在单连通域 <i>B</i> 内处处解析，则</p>'
            + '<p>① ∫<sub><i>C</i></sub> <i>f</i>d<i>z</i> 只与起点、终点有关，与路径无关；</p>'
            + '<p>② <i>F</i>(<i>z</i>) = ∫<sub><i>z</i><sub>0</sub></sub><sup><i>z</i></sup> <i>f</i>(<i>ξ</i>)d<i>ξ</i> 是 <i>B</i> 内的解析函数，且 <i>F</i>′(<i>z</i>) = <i>f</i>(<i>z</i>)。</p>')}
          ${box('thm', '牛顿–莱布尼茨公式', '<p>若 <i>G</i>′(<i>z</i>) = <i>f</i>(<i>z</i>)，则</p>'
            + '<p>∫<sub><i>z</i><sub>1</sub></sub><sup><i>z</i><sub>2</sub></sup> <i>f</i>(<i>z</i>)d<i>z</i> = <i>G</i>(<i>z</i><sub>2</sub>) − <i>G</i>(<i>z</i><sub>1</sub>)，</p>'
            + '<p>路径只要在解析区域内即可，不必是直线。</p>')}
          ${box('warn', '前提', '<p>必须 <b>单连通 + 解析</b>。若区域内含奇点（如 1/<i>z</i> 绕原点），原函数不存在（Ln <i>z</i> 在挖去负实轴后才能单值），N–L 公式不能直接用。</p>')}
          ${box('ex', '例 3-5　用 N–L 公式（课件 3-4 p.16）', '<p>求 ∫<sub>0</sub><sup>i</sup> <i>z</i>cos <i>z</i> d<i>z</i>。</p>'
            + '<p><b>解</b>：<i>z</i>cos <i>z</i> 在全平面解析，原函数为 <i>z</i> sin <i>z</i> + cos <i>z</i>，故</p>'
            + '<p>∫<sub>0</sub><sup>i</sup> = [<i>z</i> sin <i>z</i> + cos <i>z</i>]<sub>0</sub><sup>i</sup> = (i sin i + cos i) − (0 + 1)。</p>'
            + '<p>由 sin i = i sinh 1，cos i = cosh 1，得 i sin i + cos i = −sinh 1 + cosh 1 = e<sup>−1</sup>。</p>'
            + '<p><b>答案</b>：e<sup>−1</sup> − 1 ≈ −0.6321。</p>'
            + '<p><b>易错</b>：i sin i = i·(i sinh1) = −sinh1（不是 +sinh1）。</p>')}`
        }
      ],
      summary: {
        must: ['单连通 + 解析 ⇒ 积分与路径无关', 'F(z)=∫_{z₀}^z f dξ 满足 F′=f', '∫_{z₁}^{z₂} f dz = G(z₂) − G(z₁)'],
        pit: ['区域内有奇点时仍用 N–L', '把 ∫_0^i 当成实积分上下限处理'],
        method: ['先验证被积函数在整个区域内解析、区域单连通', '求原函数后直接代端点'],
        link: ['柯西公式是「把 N–L 用在奇点附近」的推广。']
      }
    },

    /* ------------------------------------------------ §3.4 */
    {
      id: '3.4', title: '柯西积分公式', ppt: [55, 62], pptFile: '复变函数 第三章_3-5.pdf',
      intro: '柯西积分公式把「内部一点的函数值」用「边界上的积分」表示出来，这是解析函数最深刻的性质之一。',
      goals: [
        '写出柯西积分公式并说明使用条件',
        '会用公式计算形如 ∮ f(z)/(z−z₀) dz 的积分',
        '理解平均值定理'
      ],
      points: [
        {
          id: 'a', title: '柯西积分公式', level: 'core', stars: 5, role: '主要',
          tags: ['定理', '必考'], ppt: 55,
          body: `${box('thm', '柯西积分公式', '<p>若 <i>f</i> 在区域 <i>D</i> 内处处解析，<i>C</i> 是 <i>D</i> 内的正向简单闭曲线，其内部全含于 <i>D</i>，<i>z</i><sub>0</sub> 为 <i>C</i> 内任一点，则</p>'
            + '<p><i>f</i>(<i>z</i><sub>0</sub>) = <span class="frac"><span class="num">1</span><span class="den">2πi</span></span> ∮<sub><i>C</i></sub> <span class="frac"><span class="num"><i>f</i>(<i>z</i>)</span><span class="den"><i>z</i> − <i>z</i><sub>0</sub></span></span> d<i>z</i>。</p>'
            + '<p>反过来写成计算式：∮<sub><i>C</i></sub> <span class="frac"><span class="num"><i>f</i>(<i>z</i>)</span><span class="den"><i>z</i> − <i>z</i><sub>0</sub></span></span>d<i>z</i> = 2πi <i>f</i>(<i>z</i><sub>0</sub>)。</p>')}
          ${box('warn', '三个必须检查的条件', '<p>① <i>f</i> 在 <i>C</i> 内及 <i>C</i> 上解析；② <i>z</i><sub>0</sub> 在 <i>C</i> <b>内部</b>（在外部则积分为 0）；③ <b><i>z</i><sub>0</sub> 是 <i>f</i>(<i>z</i>)/(<i>z</i>−<i>z</i><sub>0</sub>) 在 <i>C</i> 内的唯一奇点</b>，否则要挖洞分解。</p>')}
          ${box('ex', '例 3-6　直接套公式（课件 3-5 p.12）', '<p>求 ∮<sub>|<i>z</i>|=4</sub> <span class="frac"><span class="num">1</span><span class="den">2πi</span></span> <span class="frac"><span class="num">sin <i>z</i></span><span class="den"><i>z</i></span></span> d<i>z</i>。</p>'
            + '<p><b>解</b>：<i>f</i>(<i>z</i>) = sin <i>z</i> 在全平面解析，<i>z</i><sub>0</sub> = 0 在 |<i>z</i>| = 4 内，故原式 = sin 0 = <b>0</b>。</p>'
            + '<p><b>要点</b>：公式里的 1/(2πi) 系数与 ∮ 是配套的，先看清题目给的是哪一个。</p>')}
          ${box('ex', '例 3-7　两个极点（课件 3-5 p.13）', '<p>求 ∮<sub>|<i>z</i>|=4</sub> (<span class="frac"><span class="num">1</span><span class="den"><i>z</i>+1</span></span> + <span class="frac"><span class="num">2</span><span class="den"><i>z</i>−3</span></span>) d<i>z</i>。</p>'
            + '<p><b>解</b>：奇点 −1、3 都在 |<i>z</i>| = 4 内，分别用柯西公式（取 <i>f</i> ≡ 1 和 <i>f</i> ≡ 2）：</p>'
            + '<p>∮ = 2πi·1 + 2πi·2 = <b>6πi</b>。</p>'
            + '<p><b>技巧</b>：被积函数是分式之和时，逐项算再相加，不要通分。</p>')}
          ${box('ex', '例 3-8　只有一个奇点在内部（课件 3-5 p.15）', '<p>求 ∮<sub>|<i>z</i>−i|=1/2</sub> <span class="frac"><span class="num">1</span><span class="den"><i>z</i>(<i>z</i><sup>2</sup>+1)</span></span> d<i>z</i>。</p>'
            + '<p><b>解</b>：<i>z</i>(<i>z</i><sup>2</sup>+1) = <i>z</i>(<i>z</i>−i)(<i>z</i>+i) 的零点为 0、±i，只有 <i>z</i> = i 在 |<i>z</i>−i| = 1/2 内。</p>'
            + '<p>取 <i>f</i>(<i>z</i>) = 1/[<i>z</i>(<i>z</i>+i)]（在小圆内解析），则</p>'
            + '<p>∮ = 2πi·<i>f</i>(i) = 2πi·<span class="frac"><span class="num">1</span><span class="den">i·2i</span></span> = 2πi·<span class="frac"><span class="num">1</span><span class="den">−2</span></span> = <b>−πi</b>。</p>'
            + '<p><b>易错</b>：i·2i = 2i<sup>2</sup> = −2，不是 2i。</p>')}
          ${box('tip', '平均值定理', '<p>若 <i>f</i> 在 |<i>z</i>−<i>z</i><sub>0</sub>| &lt; <i>R</i> 内解析、在闭圆上连续，则</p>'
            + '<p><i>f</i>(<i>z</i><sub>0</sub>) = <span class="frac"><span class="num">1</span><span class="den">2π</span></span>∫<sub>0</sub><sup>2π</sup> <i>f</i>(<i>z</i><sub>0</sub> + <i>R</i>e<sup>i<i>θ</i></sup>)d<i>θ</i>。</p>'
            + '<p>即解析函数在圆心的值等于它在圆周上的平均值。这是「最大模原理」的起点。</p>')}`
        }
      ],
      summary: {
        must: ['∮_C f(z)/(z−z₀) dz = 2πi f(z₀)，z₀ 在 C 内', 'z₀ 在 C 外 ⇒ 积分为 0', 'f(z₀) = 圆周平均值'],
        pit: ['奇点在外部还硬套公式', '多个奇点没分解', '把 2πi 写成 πi 或 2π'],
        method: ['找奇点 → 判断是否都在内部 → 用复合闭路 + 柯西公式逐点算'],
        link: ['把柯西公式对 z₀ 求导，就得到下一节的高阶导数公式。']
      }
    },

    /* ------------------------------------------------ §3.5 */
    {
      id: '3.5', title: '解析函数的高阶导数', ppt: [18, 60], pptFile: '复变函数 第三章_3-6.pdf',
      intro: '实变函数一阶可导推不出一阶连续，更推不出二阶可导；复变函数却「一阶可导 ⇒ 无穷阶可导」。这是复变最神奇的结论。',
      goals: [
        '写出高阶导数公式并会用其计算积分',
        '理解「解析 ⇒ 无穷可微」及其推论（柯西不等式、刘维尔定理、Morera 定理）',
        '会用高阶导数公式处理 ∮ f(z)/(z−z₀)^{n+1} dz 型积分'
      ],
      points: [
        {
          id: 'a', title: '高阶导数公式', level: 'core', stars: 5, role: '主要',
          tags: ['定理', '公式', '必考'], ppt: 18,
          body: `${box('thm', '高阶导数公式', '<p>若 <i>f</i> 在区域 <i>D</i> 内解析，<i>C</i> 为 <i>D</i> 内的正向简单闭曲线且内部含于 <i>D</i>，<i>z</i><sub>0</sub> 在 <i>C</i> 内，则 <i>f</i> 在 <i>z</i><sub>0</sub> 有各阶导数：</p>'
            + '<p><i>f</i><sup>(<i>n</i>)</sup>(<i>z</i><sub>0</sub>) = <span class="frac"><span class="num"><i>n</i>!</span><span class="den">2πi</span></span> ∮<sub><i>C</i></sub> <span class="frac"><span class="num"><i>f</i>(<i>z</i>)</span><span class="den">(<i>z</i> − <i>z</i><sub>0</sub>)<sup><i>n</i>+1</sup></span></span> d<i>z</i>。</p>'
            + '<p>计算式：∮<sub><i>C</i></sub> <span class="frac"><span class="num"><i>f</i>(<i>z</i>)</span><span class="den">(<i>z</i>−<i>z</i><sub>0</sub>)<sup><i>n</i>+1</sup></span></span>d<i>z</i> = <span class="frac"><span class="num">2πi</span><span class="den"><i>n</i>!</span></span> <i>f</i><sup>(<i>n</i>)</sup>(<i>z</i><sub>0</sub>)。</p>')}
          ${box('tip', '与留数的关系', '<p>改写一下就是：∮ <i>f</i>(<i>z</i>)/(<i>z</i>−<i>z</i><sub>0</sub>)<sup><i>n</i>+1</sup>d<i>z</i> = 2πi·<span class="frac"><span class="num"><i>f</i><sup>(<i>n</i>)</sup>(<i>z</i><sub>0</sub>)</span><span class="den"><i>n</i>!</span></span>。括号里正是 <i>f</i> 在 <i>z</i><sub>0</sub> 处 <i>n</i> 阶极点的留数。第五章的留数公式就是从这个式子来的。</p>')}
          ${box('ex', '例 3-9　n 阶极点型积分（课件 3-6 p.18）', '<p>计算 ∮<sub>|<i>z</i>|=1</sub> <span class="frac"><span class="num">e<sup><i>z</i></sup></span><span class="den"><i>z</i><sup>4</sup></span></span> d<i>z</i>。</p>'
            + '<p><b>解</b>：<i>f</i>(<i>z</i>) = e<sup><i>z</i></sup>，<i>z</i><sub>0</sub> = 0，<i>n</i> = 3，且 e<sup><i>z</i></sup> 的任意阶导数都是 e<sup><i>z</i></sup>，故 <i>f</i><sup>(3)</sup>(0) = 1。</p>'
            + '<p>∮ = <span class="frac"><span class="num">2πi</span><span class="den">3!</span></span>·1 = <span class="frac"><span class="num">2πi</span><span class="den">6</span></span> = <b>πi/3</b>。</p>'
            + '<p><b>易错</b>：分母是 (<i>z</i>−<i>z</i><sub>0</sub>)<sup><i>n</i>+1</sup>，所以 <i>z</i><sup>4</sup> 对应 <i>n</i> = 3、要除 3! = 6。</p>')}
          ${box('ex', '例 3-10　多个奇点分解（课件 3-6 p.44）', '<p>计算 ∮<sub><i>C</i></sub> <span class="frac"><span class="num">1</span><span class="den"><i>z</i><sup>2</sup>(<i>z</i>−2)<sup>3</sup></span></span>d<i>z</i>，<i>C</i>: |<i>z</i>| = 3。</p>'
            + '<p><b>解</b>：奇点 0（二阶）、2（三阶）都在内部。用复合闭路分解成两个小圆：</p>'
            + '<p><i>C</i><sub>1</sub>（含 0）：<i>f</i> = 1/(<i>z</i>−2)<sup>3</sup>，<i>n</i> = 1，得 ∮ = 2πi·<i>f</i>′(0)。而 <i>f</i>′ = −3/(<i>z</i>−2)<sup>4</sup>，<i>f</i>′(0) = −3/16。</p>'
            + '<p><i>C</i><sub>2</sub>（含 2）：<i>f</i> = 1/<i>z</i><sup>2</sup>，<i>n</i> = 2，得 ∮ = <span class="frac"><span class="num">2πi</span><span class="den">2!</span></span><i>f</i>″(2)。而 <i>f</i>″ = 6/<i>z</i><sup>4</sup>，<i>f</i>″(2) = 6/16 = 3/8。</p>'
            + '<p>合计 = 2πi(−3/16) + πi(3/8) = −<span class="frac"><span class="num">3πi</span><span class="den">8</span></span> + <span class="frac"><span class="num">3πi</span><span class="den">8</span></span> = <b>0</b>。</p>'
            + '<p><b>验算</b>：用部分分式或留数定理，两留数之和为 0，与结果一致。</p>')}`
        },
        {
          id: 'b', title: '无穷可微性、柯西不等式与 Morera 定理', level: 'key', stars: 4, role: '主要',
          tags: ['定理', '拓展'], ppt: 174,
          body: `${box('thm', '解析 ⇒ 无穷可微', '<p>若 <i>f</i> 在区域 <i>D</i> 内解析，则 <i>f</i> 在 <i>D</i> 内有各阶导数，且各阶导数仍在 <i>D</i> 内解析。</p>'
            + '<p>这与实变函数完全不同（实变里一阶可导推不出二阶可导）。</p>')}
          ${box('thm', '柯西不等式', '<p>若 <i>f</i> 在 |<i>z</i>−<i>z</i><sub>0</sub>| = <i>R</i> 所围区域内解析、在圆上连续，且 |<i>f</i>| ≤ <i>M</i>，则</p>'
            + '<p>|<i>f</i><sup>(<i>n</i>)</sup>(<i>z</i><sub>0</sub>)| ≤ <span class="frac"><span class="num"><i>n</i>!<i>M</i></span><span class="den"><i>R</i><sup><i>n</i></sup></span></span>。</p>'
            + '<p>作用：估计导数的模；推出刘维尔定理。</p>')}
          ${box('thm', '刘维尔定理', '<p>有界整函数必为常数。</p>'
            + '<p>证明：对任意 <i>z</i><sub>0</sub> 与任意 <i>R</i>，取 <i>M</i> 为 |<i>f</i>| 的上界，由柯西不等式 |<i>f</i>′(<i>z</i><sub>0</sub>)| ≤ <i>M</i>/<i>R</i>，令 <i>R</i> → ∞ 得 <i>f</i>′(<i>z</i><sub>0</sub>) = 0，故 <i>f</i> 为常数。</p>'
            + '<p>推论（代数学基本定理）：任何 <i>n</i> 次多项式在复平面内至少有一个零点。</p>')}
          ${box('thm', 'Morera 定理（柯西定理的逆）', '<p>若 <i>f</i> 在单连通域 <i>B</i> 内连续，且对 <i>B</i> 内任何简单闭曲线 <i>C</i> 都有 ∮<sub><i>C</i></sub> <i>f</i>d<i>z</i> = 0，则 <i>f</i> 在 <i>B</i> 内解析。</p>'
            + '<p>用途：判断解析性的又一条路径（不必写出 <i>u</i>、<i>v</i>）。</p>')}`
        }
      ],
      summary: {
        must: ['f^{(n)}(z₀) = n!/(2πi) ∮ f/(z−z₀)^{n+1} dz', '解析 ⇒ 无穷阶可导', '|f^{(n)}(z₀)| ≤ n!M/R^n', '有界整函数为常数'],
        pit: ['分母指数与 n 的对应关系（z^{n+1} ↔ n 阶导）', '漏掉 n!', '多奇点未分解'],
        method: ['形如 ∮ f/(z−z₀)^k dz：k = n+1，直接套高阶导数公式', '多奇点：复合闭路 + 分别套公式'],
        link: ['下一节用它证明解析函数的实虚部满足拉普拉斯方程，即调和函数。']
      }
    },

    /* ------------------------------------------------ §3.6 */
    {
      id: '3.6', title: '解析函数与调和函数', ppt: [33, 60], pptFile: '复变函数 第三章_3-7.pdf',
      intro: '解析函数与调和函数是一体两面：解析函数的实虚部都是调和函数；反之，给定一个调和函数，可以求出它的「共轭调和函数」，从而构造解析函数。',
      goals: [
        '说出调和函数的定义与解析函数实虚部的关系',
        '掌握由 u 求 v（或由 v 求 u）的标准流程',
        '会用端点条件定常数、求 <i>f</i>(<i>z</i>)'
      ],
      points: [
        {
          id: 'a', title: '调和函数与共轭调和函数', level: 'core', stars: 4, role: '主要',
          tags: ['定义', '方法', '必考'], ppt: 33,
          body: `${box('def', '调和函数', '<p>若二元函数 <i>u</i>(<i>x</i>,<i>y</i>) 在区域 <i>D</i> 内有二阶连续偏导且满足<b>拉普拉斯方程</b></p>'
            + '<p><i>u<sub>xx</sub></i> + <i>u<sub>yy</sub></i> = 0，</p>'
            + '<p>称 <i>u</i> 为 <i>D</i> 内的调和函数。</p>')}
          ${box('thm', '解析函数的实虚部都是调和函数', '<p>若 <i>f</i> = <i>u</i> + i<i>v</i> 在 <i>D</i> 内解析，则 <i>u</i>、<i>v</i> 都是 <i>D</i> 内的调和函数。</p>'
            + '<p>证明：由 C–R，<i>u<sub>x</sub></i> = <i>v<sub>y</sub></i>，<i>u<sub>y</sub></i> = −<i>v<sub>x</sub></i>，再对 <i>x</i>、<i>y</i> 求一次偏导并相加即得 <i>u<sub>xx</sub></i> + <i>u<sub>yy</sub></i> = <i>v<sub>xy</sub></i> − <i>v<sub>yx</sub></i> = 0。</p>')}
          ${box('def', '共轭调和函数', '<p>若 <i>u</i>、<i>v</i> 满足 C–R，则称 <i>v</i> 是 <i>u</i> 的<b>共轭调和函数</b>，此时 <i>f</i> = <i>u</i> + i<i>v</i> 解析。</p>'
            + '<p><b>注意</b>：「共轭」不是复共轭，而是「配对成解析函数」的意思，且次序不可交换（<i>v</i> 是 <i>u</i> 的共轭调和函数，<i>u</i> 未必是 <i>v</i> 的——差一个负号）。</p>')}
          ${box('tip', '由 u 求 v 的四步', '<ol><li>验证 <i>u</i> 调和（若题目已说明可跳过）；</li><li>由 <i>v<sub>y</sub></i> = <i>u<sub>x</sub></i> 对 <i>y</i> 积分：<i>v</i> = ∫<i>u<sub>x</sub></i>d<i>y</i> + <i>φ</i>(<i>x</i>)；</li><li>代入 <i>v<sub>x</sub></i> = −<i>u<sub>y</sub></i> 定出 <i>φ</i>′(<i>x</i>)，从而 <i>φ</i>(<i>x</i>) = … + <i>C</i>；</li><li>用附加条件（如 <i>f</i>(0) = 0）定 <i>C</i>，写出 <i>f</i>(<i>z</i>)。</li></ol>')}
          ${box('ex', '例 3-11　验证调和并求共轭（课件 3-7 p.86）', '<p>证明 <i>u</i> = <i>y</i><sup>3</sup> − 3<i>x</i><sup>2</sup><i>y</i> 为调和函数，并求其共轭调和函数 <i>v</i> 与解析函数 <i>f</i>。</p>'
            + '<p><b>解</b>：<i>u<sub>x</sub></i> = −6<i>xy</i>，<i>u<sub>xx</sub></i> = −6<i>y</i>；<i>u<sub>y</sub></i> = 3<i>y</i><sup>2</sup>−3<i>x</i><sup>2</sup>，<i>u<sub>yy</sub></i> = 6<i>y</i>，和为零 ✓。</p>'
            + '<p>由 <i>v<sub>y</sub></i> = <i>u<sub>x</sub></i> = −6<i>xy</i> 得 <i>v</i> = −3<i>xy</i><sup>2</sup> + <i>φ</i>(<i>x</i>)。</p>'
            + '<p>又 <i>v<sub>x</sub></i> = −3<i>y</i><sup>2</sup> + <i>φ</i>′(<i>x</i>) = −<i>u<sub>y</sub></i> = 3<i>x</i><sup>2</sup> − 3<i>y</i><sup>2</sup>，故 <i>φ</i>′(<i>x</i>) = 3<i>x</i><sup>2</sup>，<i>φ</i> = <i>x</i><sup>3</sup> + <i>C</i>。</p>'
            + '<p>所以 <i>v</i> = <i>x</i><sup>3</sup> − 3<i>xy</i><sup>2</sup> + <i>C</i>，<i>f</i> = <i>u</i> + i<i>v</i> = i<i>z</i><sup>3</sup> + i<i>C</i>。</p>'
            + '<p><b>验算</b>：i<i>z</i><sup>3</sup> = i(<i>x</i>+i<i>y</i>)<sup>3</sup> = (<i>y</i><sup>3</sup>−3<i>x</i><sup>2</sup><i>y</i>) + i(<i>x</i><sup>3</sup>−3<i>xy</i><sup>2</sup>) ✓。</p>')}
          ${box('ex', '例 3-12　定参数与端点条件（课件 3-7 p.215）', '<p>求 <i>k</i> 使 <i>u</i> = <i>x</i><sup>2</sup> + <i>ky</i><sup>2</sup> 为调和函数，再求 <i>v</i> 使 <i>f</i> = <i>u</i>+i<i>v</i> 解析，并满足 <i>f</i>(i) = −1。</p>'
            + '<p><b>解</b>：<i>u<sub>xx</sub></i> = 2，<i>u<sub>yy</sub></i> = 2<i>k</i>，令和为 0 得 <b><i>k</i> = −1</b>。</p>'
            + '<p>由 <i>v<sub>y</sub></i> = <i>u<sub>x</sub></i> = 2<i>x</i> 得 <i>v</i> = 2<i>xy</i> + <i>φ</i>(<i>x</i>)；由 <i>v<sub>x</sub></i> = 2<i>y</i> + <i>φ</i>′(<i>x</i>) = −<i>u<sub>y</sub></i> = 2<i>y</i> 得 <i>φ</i>′ = 0，<i>φ</i> = <i>C</i>。</p>'
            + '<p>故 <i>f</i> = (<i>x</i><sup>2</sup>−<i>y</i><sup>2</sup>) + i(2<i>xy</i> + <i>C</i>) = <i>z</i><sup>2</sup> + i<i>C</i>。</p>'
            + '<p>由 <i>f</i>(i) = i<sup>2</sup> + i<i>C</i> = −1 + i<i>C</i> = −1 得 <i>C</i> = 0，故 <b><i>f</i>(<i>z</i>) = <i>z</i><sup>2</sup></b>。</p>'
            + '<p><b>方法</b>：最后一步「把 x、y 的表达式拼成 z 的表达式」可用 <i>x</i> = (<i>z</i>+<span class="ov"><i>z</i></span>)/2、<i>y</i> = (<i>z</i>−<span class="ov"><i>z</i></span>)/2i 代入，或用观察法。</p>')}`
        }
      ],
      summary: {
        must: ['调和：u_xx + u_yy = 0', '解析函数的实部、虚部都调和', '由 v_y = u_x、v_x = −u_y 求共轭调和函数', 'f = u + iv 解析 ⟺ v 是 u 的共轭调和函数'],
        pit: ['共轭调和函数的积分漏掉 φ(x)', '忘记用端点条件定常数', '把「共轭调和」理解成复共轭'],
        method: ['对 y 积分得 v，再对 x 求导定 φ；反之亦然', '最后用 x、y → z 的替换写出 f(z)'],
        link: ['第四章把解析函数展开成幂级数，其系数与调和函数的性质密切相关（如平均值性质、最大模原理）。']
      }
    }
  ],

  quiz: [
    { id: 'Q01', sec: '3.1', type: 'calc', diff: 2, src: '课件 3-1 例1', ppt: 17, pptFile: '复变函数 第三章_3-1.pdf',
      q: '计算 ∫<sub><i>C</i></sub> <i>z</i><sup>2</sup>d<i>z</i>，<i>C</i> 为从 0 到 1+i 的直线段。',
      ans: '(1+i)<sup>3</sup>/3',
      sol: '<p><i>z</i> = (1+i)<i>t</i>，d<i>z</i> = (1+i)d<i>t</i>，∫<sub>0</sub><sup>1</sup>(1+i)<sup>2</sup><i>t</i><sup>2</sup>(1+i)d<i>t</i> = (1+i)<sup>3</sup>/3。</p>'
        + '<p>与 N–L 公式结果一致（<i>z</i><sup>3</sup>/3 在 1+i 处的值），因为 <i>z</i><sup>2</sup> 解析。</p>' },
    { id: 'Q02', sec: '3.1', type: 'fill', diff: 2, src: '课件 3-1 例4', ppt: 23, pptFile: '复变函数 第三章_3-1.pdf',
      q: '∮<sub>|<i>z</i>−1|=2</sub> <span class="frac"><span class="num">d<i>z</i></span><span class="den">(<i>z</i>−1)<sup>3</sup></span></span> = ______。',
      ans: '0',
      sol: '<p>由重要结论，<i>n</i> = 2 ≠ 0 时 ∮ d<i>z</i>/(<i>z</i>−<i>z</i><sub>0</sub>)<sup><i>n</i>+1</sup> = 0，与半径无关。</p>' },
    { id: 'Q03', sec: '3.2', type: 'choice', diff: 2, src: '自编·定理条件', ppt: 13, pptFile: '复变函数 第三章_3-2.pdf',
      q: '下列积分一定为零的是（　）。',
      opts: ['∮<sub>|<i>z</i>|=1</sub> d<i>z</i>/<i>z</i>', '∮<sub>|<i>z</i>|=1</sub> <i>z</i>e<sup><i>z</i></sup>d<i>z</i>', '∮<sub>|<i>z</i>|=1</sub> d<i>z</i>/<i>z</i><sup>2</sup>', '∮<sub>|<i>z</i>|=1</sub> |<i>z</i>|d<i>z</i>'],
      ans: 'B',
      sol: '<p>A 为 2πi；C 为 0（<i>n</i> = 1）；D 中 |z| = 1 不解析；B 中 <i>z</i>e<sup><i>z</i></sup> 全平面解析，单连通域内闭路积分为 0 ✓。</p>' },
    { id: 'Q04', sec: '3.2', type: 'calc', diff: 3, src: '课件 3-2 例3', ppt: 12, pptFile: '复变函数 第三章_3-2.pdf',
      q: '计算 ∮<sub>|<i>z</i>−i|=1/2</sub> <span class="frac"><span class="num">1</span><span class="den"><i>z</i>(<i>z</i><sup>2</sup>+1)</span></span>d<i>z</i>。',
      ans: '−πi',
      sol: '<p>被积函数 = 1/[<i>z</i>(<i>z</i>−i)(<i>z</i>+i)]，圆内只有 <i>z</i> = i。</p>'
        + '<p>取 <i>f</i> = 1/[<i>z</i>(<i>z</i>+i)]，∮ = 2πi<i>f</i>(i) = 2πi/(i·2i) = 2πi/(−2) = −πi。</p>' },
    { id: 'Q05', sec: '3.3', type: 'calc', diff: 3, src: '课件 3-4 例3', ppt: 40, pptFile: '复变函数 第三章_3-4.pdf',
      q: '计算 ∫<sub>0</sub><sup>i</sup> <i>z</i>cos <i>z</i> d<i>z</i>。',
      ans: 'e<sup>−1</sup> − 1',
      sol: '<p>原函数 <i>z</i>sin <i>z</i> + cos <i>z</i>，代入端点：</p>'
        + '<p>(i sin i + cos i) − (0 + 1) = (−sinh1 + cosh1) − 1 = e<sup>−1</sup> − 1 ≈ −0.632。</p>' },
    { id: 'Q06', sec: '3.4', type: 'calc', diff: 2, src: '课件 3-5 例2', ppt: 62, pptFile: '复变函数 第三章_3-5.pdf',
      q: '计算 ∮<sub>|<i>z</i>|=2</sub> <span class="frac"><span class="num">e<sup><i>z</i></sup></span><span class="den"><i>z</i>−1</span></span>d<i>z</i>。',
      ans: '2πe i',
      sol: '<p><i>f</i>(<i>z</i>) = e<sup><i>z</i></sup> 解析，<i>z</i><sub>0</sub> = 1 在 |<i>z</i>| = 2 内，∮ = 2πi·e<sup>1</sup> = 2πe i。</p>' },
    { id: 'Q07', sec: '3.4', type: 'calc', diff: 3, src: '课件 3-5 课堂练习', ppt: 64, pptFile: '复变函数 第三章_3-5.pdf',
      q: '计算 ∮<sub>|<i>z</i>|=3</sub> <span class="frac"><span class="num">e<sup><i>z</i></sup></span><span class="den"><i>z</i>(<i>z</i><sup>2</sup>−1)</span></span>d<i>z</i>。',
      ans: 'πi(e + e<sup>−1</sup> − 2)',
      sol: '<p>奇点 0、1、−1 都在内部。分别取 <i>f</i> 后相加：</p>'
        + '<p>在 0：<i>f</i> = e<sup><i>z</i></sup>/(<i>z</i><sup>2</sup>−1)，<i>f</i>(0) = −1；</p>'
        + '<p>在 1：<i>f</i> = e<sup><i>z</i></sup>/[<i>z</i>(<i>z</i>+1)]，<i>f</i>(1) = e/2；</p>'
        + '<p>在 −1：<i>f</i> = e<sup><i>z</i></sup>/[<i>z</i>(<i>z</i>−1)]，<i>f</i>(−1) = e<sup>−1</sup>/2。</p>'
        + '<p>∮ = 2πi(−1 + e/2 + e<sup>−1</sup>/2) = πi(e + e<sup>−1</sup> − 2)。</p>' },
    { id: 'Q08', sec: '3.5', type: 'calc', diff: 3, src: '课件 3-6 例1', ppt: 18, pptFile: '复变函数 第三章_3-6.pdf',
      q: '计算 ∮<sub>|<i>z</i>|=1</sub> <span class="frac"><span class="num">cos <i>z</i></span><span class="den"><i>z</i><sup>3</sup></span></span>d<i>z</i>。',
      ans: '−πi',
      sol: '<p>取 <i>f</i> = cos <i>z</i>，分式化为 <i>f</i>(<i>z</i>)/(<i>z</i>−0)<sup>2+1</sup>，故 <i>n</i> = 2。</p>'
        + '<p>∮ = (2πi/2!)<i>f</i>″(0)。<i>f</i>′ = −sin <i>z</i>，<i>f</i>″ = −cos <i>z</i>，<i>f</i>″(0) = −1。</p>'
        + '<p>所以 ∮ = πi·(−1) = <b>−πi</b>。</p>' },
    { id: 'Q09', sec: '3.5', type: 'calc', diff: 3, src: '自编·高阶导数', ppt: 18, pptFile: '复变函数 第三章_3-6.pdf',
      q: '计算 ∮<sub>|<i>z</i>|=2</sub> <span class="frac"><span class="num"><i>z</i><sup>3</sup>+1</span><span class="den">(<i>z</i>−1)<sup>2</sup></span></span>d<i>z</i>。',
      ans: '6πi',
      sol: '<p><i>f</i>(<i>z</i>) = <i>z</i><sup>3</sup>+1 在全平面解析，圆内只有二重极点 <i>z</i> = 1，对应 <i>n</i> = 1。</p>'
        + '<p>∮ = (2πi/1!)<i>f</i>′(1) = 2πi·3 = 6πi。</p>' },
    { id: 'Q10', sec: '3.6', type: 'calc', diff: 3, src: '课件 3-7 例1', ppt: 86, pptFile: '复变函数 第三章_3-7.pdf',
      q: '验证 <i>u</i> = <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup> − <i>y</i> 是调和函数，并求其共轭调和函数 <i>v</i>。',
      ans: '<i>v</i> = 2<i>xy</i> + <i>x</i> + <i>C</i>',
      sol: '<p><i>u<sub>x</sub></i> = 2<i>x</i>，<i>u<sub>xx</sub></i> = 2；<i>u<sub>y</sub></i> = −2<i>y</i>−1，<i>u<sub>yy</sub></i> = −2，和为零 ✓。</p>'
        + '<p><i>v<sub>y</sub></i> = <i>u<sub>x</sub></i> = 2<i>x</i> ⟹ <i>v</i> = 2<i>xy</i> + <i>φ</i>(<i>x</i>)。</p>'
        + '<p><i>v<sub>x</sub></i> = 2<i>y</i> + <i>φ</i>′ = −<i>u<sub>y</sub></i> = 2<i>y</i> + 1 ⟹ <i>φ</i>′ = 1 ⟹ <i>φ</i> = <i>x</i> + <i>C</i>。</p>'
        + '<p>故 <i>v</i> = 2<i>xy</i> + <i>x</i> + <i>C</i>；而 <i>f</i> = <i>u</i> + i<i>v</i> = (<i>x</i><sup>2</sup>−<i>y</i><sup>2</sup> + 2<i>xy</i>i) + i(<i>x</i> + i<i>y</i>) + i<i>C</i> = <i>z</i><sup>2</sup> + i<i>z</i> + i<i>C</i>。</p>' },
    { id: 'Q11', sec: '3.6', type: 'judge', diff: 2, src: '自编·概念', ppt: 33, pptFile: '复变函数 第三章_3-7.pdf',
      q: '判断：若 <i>u</i>、<i>v</i> 都是调和函数，则 <i>f</i> = <i>u</i> + i<i>v</i> 一定解析。',
      ans: '错误',
      sol: '<p>还必须满足 C–R 方程，即 <i>v</i> 是 <i>u</i> 的共轭调和函数。</p>'
        + '<p>反例：<i>u</i> = <i>v</i> = <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup>，二者都调和，但 <i>u<sub>x</sub></i> = 2<i>x</i>，<i>v<sub>y</sub></i> = −2<i>y</i>，不满足 <i>u<sub>x</sub></i> = <i>v<sub>y</sub></i>，故 <i>f</i> = (1+i)(<i>x</i><sup>2</sup>−<i>y</i><sup>2</sup>) 不解析。</p>' }
  ]
});
