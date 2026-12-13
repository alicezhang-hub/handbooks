/* ============================================================
   第四章 级数
   课件：复变函数 第四章/4-1 ~ 4-4.pdf
   ============================================================ */
KB.chapters.push({
  id: 'ch4', part: 'complex', num: '第四章', label: '第四章', title: '级数',
  sub: '复数项级数 → 幂级数与收敛半径 → 泰勒级数 → 洛朗级数',
  desc: '解析函数可以展开成幂级数——这是复变函数论最有力的工具。本章两条主线：泰勒级数（在解析圆域内展开，只有正幂）与洛朗级数（在圆环域内展开，含负幂），后者的负幂部分正是第五章判断奇点类型与计算留数的依据。',
  glyph: '肆',
  ppt: { f: '复变函数 第四章_4-1.pdf', pages: 19 },
  lede: '核心只有三句话：<b>幂级数在收敛圆内绝对收敛、在圆外发散</b>；<b>解析函数在解析圆内能展开成唯一的泰勒级数</b>；<b>在圆环域内能展开成唯一的洛朗级数</b>。会算收敛半径、会用间接法（借已知展开 + 代换/求导/积分）展开，比会背公式重要得多。',
  map: [
    { t: '复数项级数', s: '4.1', p: 13, kids: ['收敛 ⟺ 实虚部都收敛', '绝对收敛 ⇒ 收敛', '比较/比值/根值判别法'] },
    { t: '幂级数', s: '4.2', p: 13, kids: ['阿贝尔定理', '收敛半径 R', 'R = 1/lim|a_{n+1}/a_n|', '收敛圆内可逐项求导、积分'] },
    { t: '泰勒级数', s: '4.3', p: 13, kids: ['f(z) = Σ c_n (z−z₀)^n', 'c_n = f^{(n)}(z₀)/n!', '唯一性', '间接展开：代换、求导、积分'] },
    { t: '洛朗级数', s: '4.4', p: 13, kids: ['Σ_{−∞}^{∞} c_n (z−z₀)^n', '圆环域展开', '负幂项决定奇点类型', 'c_{−1} 就是留数'] }
  ],
  sections: [
    /* ------------------------------------------------ §4.1 */
    {
      id: '4.1', title: '复数项级数', ppt: [13, 19], pptFile: '复变函数 第四章_4-1.pdf',
      intro: '把实数的级数理论逐字搬到复数上，唯一的新东西是「绝对收敛」在复数里更重要。',
      goals: [
        '说出复数列、复级数收敛的定义，并化为两个实级数判断',
        '区分收敛、绝对收敛、条件收敛',
        '会用比值/根值判别法判断绝对收敛'
      ],
      points: [
        {
          id: 'a', title: '收敛的判定与绝对收敛', level: 'key', stars: 3, role: '主要',
          tags: ['定义', '方法'], ppt: 13,
          body: `${box('thm', '基本结论', '<p>设 <i>z<sub>n</sub></i> = <i>x<sub>n</sub></i> + i<i>y<sub>n</sub></i>，Σ<i>z<sub>n</sub></i> 收敛 ⟺ Σ<i>x<sub>n</sub></i> 与 Σ<i>y<sub>n</sub></i> 都收敛。</p>'
            + '<p>若 Σ|<i>z<sub>n</sub></i>| 收敛，称 Σ<i>z<sub>n</sub></i> <b>绝对收敛</b>；绝对收敛 ⇒ 收敛，反之不成立。</p>')}
          <p>判断绝对收敛时，把 |<i>z<sub>n</sub></i>| 当成正项级数，直接借用实变的判别法：</p>
          ${tbl({ head: ['判别法', '用法'], rows: [
            ['比值法', 'lim|<i>z</i><sub><i>n</i>+1</sub>/<i>z<sub>n</sub></i>| = <i>ρ</i> &lt; 1 绝对收敛，&gt; 1 发散'],
            ['根值法', 'lim ⁿ√|<i>z<sub>n</sub></i>| = <i>ρ</i> &lt; 1 绝对收敛，&gt; 1 发散'],
            ['比较法', '|<i>z<sub>n</sub></i>| ≤ <i>a<sub>n</sub></i> 且 Σ<i>a<sub>n</sub></i> 收敛 ⇒ 绝对收敛']
          ], caption: '表 4-1 绝对收敛的判别' })}
          ${box('ex', '例 4-1　判断收敛性', '<p>判断 Σ <span class="frac"><span class="num">(1+i)<sup><i>n</i></sup></span><span class="den"><i>n</i><sup>2</sup></span></span> 是否收敛。</p>'
            + '<p><b>解</b>：|<i>z<sub>n</sub></i>| = |1+i|<sup><i>n</i></sup>/<i>n</i><sup>2</sup> = (√2)<sup><i>n</i></sup>/<i>n</i><sup>2</sup>。由根值法，lim ⁿ√ = √2 &gt; 1，故通项不趋于 0，<b>发散</b>。</p>'
            + '<p><b>方法</b>：先看通项是否趋于 0；不趋于 0 一定发散。</p>')}`
        }
      ],
      summary: {
        must: ['Σz_n 收敛 ⟺ 实部、虚部级数都收敛', '绝对收敛 ⇒ 收敛'],
        pit: ['把条件收敛当绝对收敛', '忘记检验通项趋于 0'],
        method: ['先算 |z_n| 用比值/根值法'],
        link: ['下一节把「特殊级数」换成「幂级数」，得到收敛圆。']
      }
    },

    /* ------------------------------------------------ §4.2 */
    {
      id: '4.2', title: '幂级数与收敛半径', ppt: [13, 19], pptFile: '复变函数 第四章_4-2.pdf',
      intro: '幂级数的收敛域一定是一个圆盘（可能加上边界），这个圆盘叫收敛圆，半径叫收敛半径。',
      goals: [
        '叙述阿贝尔定理',
        '掌握收敛半径的三种求法（比值、根值、由奇点距离判断）',
        '知道幂级数在收敛圆内可逐项求导、逐项积分'
      ],
      points: [
        {
          id: 'a', title: '阿贝尔定理与收敛圆', level: 'core', stars: 5, role: '主要',
          tags: ['定理', '必考'], ppt: 61,
          body: `${box('thm', '阿贝尔定理', '<p>若 Σ<i>a<sub>n</sub></i>(<i>z</i>−<i>z</i><sub>0</sub>)<sup><i>n</i></sup> 在 <i>z</i><sub>1</sub> 处收敛，则它在 |<i>z</i>−<i>z</i><sub>0</sub>| &lt; |<i>z</i><sub>1</sub>−<i>z</i><sub>0</sub>| 内绝对收敛；若在 <i>z</i><sub>2</sub> 处发散，则它在 |<i>z</i>−<i>z</i><sub>0</sub>| &gt; |<i>z</i><sub>2</sub>−<i>z</i><sub>0</sub>| 内发散。</p>'
            + '<p>故存在 <i>R</i>（0 ≤ <i>R</i> ≤ +∞），使 |<i>z</i>−<i>z</i><sub>0</sub>| &lt; <i>R</i> 内绝对收敛、&gt; <i>R</i> 外发散，<i>R</i> 称为<b>收敛半径</b>。</p>')}
          ${fm('<i>R</i> = <span class="frac"><span class="num">1</span><span class="den">lim<sub><i>n</i>→∞</sub>|<i>a</i><sub><i>n</i>+1</sub>/<i>a<sub>n</sub></i>|</span></span>（比值法）；&nbsp; <i>R</i> = <span class="frac"><span class="num">1</span><span class="den">lim<sub><i>n</i>→∞</sub> ⁿ√|<i>a<sub>n</sub></i>|</span></span>（根值法）')}
          ${box('tip', '更快的判断：看最近的奇点', '<p>若 <i>f</i>(<i>z</i>) = Σ<i>a<sub>n</sub></i>(<i>z</i>−<i>z</i><sub>0</sub>)<sup><i>n</i></sup>，则 <i>R</i> = <i>f</i> 的<b>离 <i>z</i><sub>0</sub> 最近的奇点到 <i>z</i><sub>0</sub> 的距离</b>。例如 1/(<i>z</i><sup>2</sup>+1) 在 <i>z</i><sub>0</sub> = 0 展开，奇点 ±i，故 <i>R</i> = 1。</p>')}
          ${box('ex', '例 4-2　求收敛半径（课件 4-2 p.394）', '<p>求 (1) Σ<i>n</i>!<i>z</i><sup><i>n</i></sup>；(2) Σ<span class="frac"><span class="num"><i>z</i><sup><i>n</i></sup></span><span class="den"><i>n</i>!</span></span>；(3) Σ2<sup><i>n</i></sup><i>z</i><sup><i>n</i></sup> 的收敛半径。</p>'
            + '<p><b>解</b>：(1) |<i>a</i><sub><i>n</i>+1</sub>/<i>a<sub>n</sub></i>| = <i>n</i>+1 → ∞，故 <i>R</i> = 0（只在 <i>z</i> = 0 收敛）。</p>'
            + '<p>(2) |<i>a</i><sub><i>n</i>+1</sub>/<i>a<sub>n</sub></i>| = 1/(<i>n</i>+1) → 0，故 <i>R</i> = +∞（全平面收敛）。</p>'
            + '<p>(3) |<i>a</i><sub><i>n</i>+1</sub>/<i>a<sub>n</sub></i>| = 2，故 <i>R</i> = 1/2。</p>')}
          ${box('tip', '幂级数的分析性质', '<p>在收敛圆 |<i>z</i>−<i>z</i><sub>0</sub>| &lt; <i>R</i> 内，幂级数的和函数解析，且可<b>逐项求导</b>、<b>逐项积分</b>，收敛半径不变。</p>'
            + '<p>这是「间接展开」的理论依据。</p>')}`
        }
      ],
      summary: {
        must: ['阿贝尔定理；收敛圆内绝对收敛、圆外发散', 'R = 1/lim|a_{n+1}/a_n|', 'R = 到最近奇点的距离', '收敛圆内可逐项求导、积分'],
        pit: ['把边界上的收敛性也算进 R', '忘记 R 可能是 0 或 ∞'],
        method: ['先试比值法；若 a_n 含 n 的幂，用「到最近奇点距离」更快'],
        link: ['泰勒级数是「把已知函数写成幂级数」，其收敛半径同样由最近奇点决定。']
      }
    },

    /* ------------------------------------------------ §4.3 */
    {
      id: '4.3', title: '泰勒级数', ppt: [13, 19], pptFile: '复变函数 第四章_4-3.pdf',
      intro: '解析函数在解析圆内可以展开成唯一的幂级数——这解释了为什么解析函数如此「光滑」。',
      goals: [
        '叙述泰勒定理并写出系数公式',
        '会用直接法（求导）与间接法（代换/求导/积分/部分分式）展开',
        '会确定展开式的收敛半径'
      ],
      points: [
        {
          id: 'a', title: '泰勒定理与间接展开法', level: 'core', stars: 5, role: '主要',
          tags: ['定理', '方法', '必考'], ppt: 20,
          body: `${box('thm', '泰勒定理', '<p>若 <i>f</i> 在 |<i>z</i>−<i>z</i><sub>0</sub>| &lt; <i>R</i> 内解析，则在该圆内</p>'
            + '<p><i>f</i>(<i>z</i>) = Σ<sub><i>n</i>=0</sub><sup>∞</sup> <i>c<sub>n</sub></i>(<i>z</i>−<i>z</i><sub>0</sub>)<sup><i>n</i></sup>，&nbsp; <i>c<sub>n</sub></i> = <span class="frac"><span class="num"><i>f</i><sup>(<i>n</i>)</sup>(<i>z</i><sub>0</sub>)</span><span class="den"><i>n</i>!</span></span> = <span class="frac"><span class="num">1</span><span class="den">2πi</span></span>∮<sub><i>C</i></sub> <span class="frac"><span class="num"><i>f</i>(<i>ζ</i>)</span><span class="den">(<i>ζ</i>−<i>z</i><sub>0</sub>)<sup><i>n</i>+1</sup></span></span>d<i>ζ</i>。</p>'
            + '<p>且展开式<b>唯一</b>（<i>z</i><sub>0</sub> = 0 时称麦克劳林级数）。</p>')}
          <p>必须熟记的六个基本展开（收敛半径见括号）：</p>
          ${fm('e<sup><i>z</i></sup> = Σ <span class="frac"><span class="num"><i>z</i><sup><i>n</i></sup></span><span class="den"><i>n</i>!</span></span>（|z|&lt;∞）；&nbsp; sin <i>z</i> = Σ(−1)<sup><i>n</i></sup><span class="frac"><span class="num"><i>z</i><sup>2<i>n</i>+1</sup></span><span class="den">(2<i>n</i>+1)!</span></span>（∞）；&nbsp; cos <i>z</i> = Σ(−1)<sup><i>n</i></sup><span class="frac"><span class="num"><i>z</i><sup>2<i>n</i></sup></span><span class="den">(2<i>n</i>)!</span></span>（∞）')}
          ${fm('<span class="frac"><span class="num">1</span><span class="den">1−<i>z</i></span></span> = Σ<i>z</i><sup><i>n</i></sup>（|z|&lt;1）；&nbsp; <span class="frac"><span class="num">1</span><span class="den">1+<i>z</i></span></span> = Σ(−1)<sup><i>n</i></sup><i>z</i><sup><i>n</i></sup>（|z|&lt;1）；&nbsp; ln(1+<i>z</i>) = Σ(−1)<sup><i>n</i>−1</sup><span class="frac"><span class="num"><i>z</i><sup><i>n</i></sup></span><span class="den"><i>n</i></span></span>（|z|&lt;1）')}
          ${box('tip', '间接展开三招', '<p>① <b>代换</b>：<i>f</i>(<i>az</i><sup><i>k</i></sup>) 直接把 <i>z</i> 换成 <i>az</i><sup><i>k</i></sup>；② <b>求导/积分</b>：由已知展开逐项求导或积分（如由 1/(1−<i>z</i>) 得 1/(1−<i>z</i>)<sup>2</sup>）；③ <b>部分分式</b>：把有理函数拆成若干个 1/(<i>z</i>−<i>a</i>) 再各自展开。</p>')}
          ${box('ex', '例 4-3　把 1/(1+z)² 展成 z 的幂（课件 4-3 例2类）', '<p>将 <i>f</i>(<i>z</i>) = 1/(1+<i>z</i>)<sup>2</sup> 在 <i>z</i> = 0 处展开。</p>'
            + '<p><b>解</b>：由 <span class="frac"><span class="num">1</span><span class="den">1+<i>z</i></span></span> = Σ(−1)<sup><i>n</i></sup><i>z</i><sup><i>n</i></sup>（|z|&lt;1），两边求导并变号：</p>'
            + '<p><span class="frac"><span class="num">1</span><span class="den">(1+<i>z</i>)<sup>2</sup></span></span> = Σ<sub><i>n</i>=1</sub><sup>∞</sup>(−1)<sup><i>n</i></sup><i>n z</i><sup><i>n</i>−1</sup> = Σ<sub><i>k</i>=0</sub><sup>∞</sup>(−1)<sup><i>k</i>+1</sup>(<i>k</i>+1)<i>z</i><sup><i>k</i></sup>，|z| &lt; 1。</p>'
            + '<p><b>验算</b>：取 <i>z</i> = 0 得 1 ✓；<i>z</i> = −0.1 时右边 ≈ 1 − 0.2 + 0.03 − …，左边 = 1/0.81 ≈ 1.2346。</p>')}
          ${box('ex', '例 4-4　在指定点展开（课件 4-3 例1）', '<p>把 <span class="frac"><span class="num">1</span><span class="den"><i>z</i><sup>2</sup>+1</span></span> 在 <i>z</i> = 0 处展开成幂级数，并给出收敛半径。</p>'
            + '<p><b>解</b>：<span class="frac"><span class="num">1</span><span class="den">1+<i>z</i><sup>2</sup></span></span> = Σ(−1)<sup><i>n</i></sup><i>z</i><sup>2<i>n</i></sup>，|z| &lt; 1（奇点 ±i 到 0 的距离为 1）。</p>'
            + '<p><b>要点</b>：直接套 1/(1+<i>w</i>) 的展开，<i>w</i> = <i>z</i><sup>2</sup>。</p>')}`
        }
      ],
      summary: {
        must: ['f(z)=Σ c_n(z−z₀)^n，c_n = f^{(n)}(z₀)/n!', '展开式唯一', '六个基本展开式', '收敛半径 = 到最近奇点的距离'],
        pit: ['忘记写收敛范围', '在奇点处展开（必须解析点）', '直接求高阶导数（应优先间接法）'],
        method: ['先看能不能用已知展开代换/求导/积分', '有理函数 → 部分分式'],
        link: ['在「挖去奇点」的圆环域内，幂级数要推广成洛朗级数。']
      }
    },

    /* ------------------------------------------------ §4.4 */
    {
      id: '4.4', title: '洛朗级数', ppt: [13, 19], pptFile: '复变函数 第四章_4-4.pdf',
      intro: '洛朗级数允许负幂项，于是能在「圆环域」内展开——这正好刻画了奇点附近的性态。',
      goals: [
        '写出洛朗级数及其收敛域（圆环域）',
        '会在给定圆环域内把函数展开成洛朗级数',
        '理解「负幂项的最高次数」决定奇点类型'
      ],
      points: [
        {
          id: 'a', title: '洛朗定理与圆环域展开', level: 'core', stars: 5, role: '主要',
          tags: ['定理', '难点', '必考'], ppt: 136,
          body: `${box('thm', '洛朗定理', '<p>若 <i>f</i> 在圆环域 <i>R</i><sub>1</sub> &lt; |<i>z</i>−<i>z</i><sub>0</sub>| &lt; <i>R</i><sub>2</sub> 内解析，则在该圆环内</p>'
            + '<p><i>f</i>(<i>z</i>) = Σ<sub><i>n</i>=−∞</sub><sup>+∞</sup> <i>c<sub>n</sub></i>(<i>z</i>−<i>z</i><sub>0</sub>)<sup><i>n</i></sup>，&nbsp; <i>c<sub>n</sub></i> = <span class="frac"><span class="num">1</span><span class="den">2πi</span></span>∮<sub><i>C</i></sub> <span class="frac"><span class="num"><i>f</i>(<i>ζ</i>)</span><span class="den">(<i>ζ</i>−<i>z</i><sub>0</sub>)<sup><i>n</i>+1</sup></span></span>d<i>ζ</i>，</p>'
            + '<p>展开式唯一。<i>c</i><sub>−1</sub> 特别重要，称为 <i>f</i> 在 <i>z</i><sub>0</sub> 处的<b>留数</b>。</p>')}
          <p>负幂部分 Σ<sub><i>n</i>=1</sub><sup>∞</sup><i>c</i><sub>−<i>n</i></sub>(<i>z</i>−<i>z</i><sub>0</sub>)<sup>−<i>n</i></sup> 称为<b>主要部分</b>，其项数决定奇点类型：</p>
          ${tbl({ head: ['主要部分', '奇点类型', '例子'], rows: [
            ['没有负幂项', '可去奇点', '(sin z)/z 在 0'],
            ['有限项（最高 −m 次）', 'm 级极点', '1/z² 在 0（二级）'],
            ['无穷多项', '本性奇点', 'e<sup>1/z</sup> 在 0']
          ], caption: '表 4-2 洛朗展开与奇点分类' })}
          ${box('tip', '展开的实操要点', '<p>关键是把 <i>f</i> 化成「|公比| &lt; 1」的几何级数。常用：</p>'
            + '<p>在 |<i>z</i>| &lt; 1 内用 1/(1−<i>z</i>) = Σ<i>z</i><sup><i>n</i></sup>；在 |<i>z</i>| &gt; 1 内用 <span class="frac"><span class="num">1</span><span class="den">1−<i>z</i></span></span> = −<span class="frac"><span class="num">1</span><span class="den"><i>z</i></span></span>·<span class="frac"><span class="num">1</span><span class="den">1−1/<i>z</i></span></span> = −Σ<i>z</i><sup>−<i>n</i>−1</sup>。</p>')}
          ${box('ex', '例 4-5　两个圆环域（课件 4-4 例2）', '<p>把 <i>f</i>(<i>z</i>) = <span class="frac"><span class="num">1</span><span class="den"><i>z</i>(<i>z</i>−1)</span></span> 分别在 (1) 0 &lt; |<i>z</i>| &lt; 1；(2) 1 &lt; |<i>z</i>| &lt; +∞ 内展开。</p>'
            + '<p><b>解</b>：先部分分式：<span class="frac"><span class="num">1</span><span class="den"><i>z</i>(<i>z</i>−1)</span></span> = <span class="frac"><span class="num">1</span><span class="den"><i>z</i>−1</span></span> − <span class="frac"><span class="num">1</span><span class="den"><i>z</i></span></span>。</p>'
            + '<p>(1) 0 &lt; |<i>z</i>| &lt; 1：<span class="frac"><span class="num">1</span><span class="den"><i>z</i>−1</span></span> = −<span class="frac"><span class="num">1</span><span class="den">1−<i>z</i></span></span> = −Σ<i>z</i><sup><i>n</i></sup>，故 <i>f</i> = −Σ<sub><i>n</i>=0</sub><sup>∞</sup><i>z</i><sup><i>n</i></sup> − <span class="frac"><span class="num">1</span><span class="den"><i>z</i></span></span> = −<span class="frac"><span class="num">1</span><span class="den"><i>z</i></span></span> − 1 − <i>z</i> − <i>z</i><sup>2</sup> − ⋯</p>'
            + '<p>(2) 1 &lt; |<i>z</i>| &lt; ∞：<span class="frac"><span class="num">1</span><span class="den"><i>z</i>−1</span></span> = <span class="frac"><span class="num">1</span><span class="den"><i>z</i></span></span>·<span class="frac"><span class="num">1</span><span class="den">1−1/<i>z</i></span></span> = Σ<sub><i>n</i>=0</sub><sup>∞</sup><i>z</i><sup>−<i>n</i>−1</sup>，故 <i>f</i> = Σ<sub><i>n</i>=1</sub><sup>∞</sup><i>z</i><sup>−<i>n</i>−1</sup> = <span class="frac"><span class="num">1</span><span class="den"><i>z</i><sup>2</sup></span></span> + <span class="frac"><span class="num">1</span><span class="den"><i>z</i><sup>3</sup></span></span> + ⋯</p>'
            + '<p><b>要点</b>：同一个函数在不同圆环域展开式完全不同；负幂项的有无直接反映奇点类型。</p>')}
          ${box('ex', '例 4-6　e^{1/z} 的本性奇点（课件 4-4 例3）', '<p>把 <i>f</i>(<i>z</i>) = e<sup>1/<i>z</i></sup> 在 0 &lt; |<i>z</i>| &lt; ∞ 内展开。</p>'
            + '<p><b>解</b>：由 e<sup><i>w</i></sup> = Σ<i>w</i><sup><i>n</i></sup>/<i>n</i>!，令 <i>w</i> = 1/<i>z</i> 得</p>'
            + '<p>e<sup>1/<i>z</i></sup> = 1 + <span class="frac"><span class="num">1</span><span class="den"><i>z</i></span></span> + <span class="frac"><span class="num">1</span><span class="den">2!<i>z</i><sup>2</sup></span></span> + ⋯ + <span class="frac"><span class="num">1</span><span class="den"><i>n</i>!<i>z</i><sup><i>n</i></sup></span></span> + ⋯，0 &lt; |z| &lt; ∞。</p>'
            + '<p>负幂项无穷多 ⇒ <i>z</i> = 0 是<b>本性奇点</b>；且 <i>c</i><sub>−1</sub> = 1，故 Res(<i>f</i>, 0) = 1。</p>'
            + '<p><b>推论</b>：e<sup>1/<i>z</i></sup> 在 0 的任意去心邻域内取遍几乎所有复数值（皮卡大定理）。</p>')}`
        }
      ],
      summary: {
        must: ['圆环域内 f = Σc_n(z−z₀)^n（n 从 −∞ 到 +∞）', 'c_{−1} = 留数', '负幂项：无→可去，有限→极点，无穷→本性'],
        pit: ['展开区域选错（用错 |z|<1 还是 |z|>1 的公式）', '把洛朗级数当成只能在奇点展开', '忘记圆环域必须「挖去奇点」'],
        method: ['先分解部分分式；再按区域把每个分式化成 |公比|<1 的几何级数'],
        link: ['第五章直接用洛朗展开读奇点类型与留数。']
      }
    }
  ],

  quiz: [
    { id: 'Q01', sec: '4.1', type: 'judge', diff: 2, src: '自编·级数', ppt: 47, pptFile: '复变函数 第四章_4-1.pdf',
      q: '判断：若 Σ<i>z<sub>n</sub></i> 收敛，则 Σ|<i>z<sub>n</sub></i>| 一定收敛。',
      ans: '错误',
      sol: '<p>绝对收敛 ⇒ 收敛，反之不成立。例如 Σ(−1)<sup><i>n</i></sup>/<i>n</i> 条件收敛，而 Σ1/<i>n</i> 发散。</p>' },
    { id: 'Q02', sec: '4.2', type: 'calc', diff: 2, src: '课件 4-2 例2', ppt: 394, pptFile: '复变函数 第四章_4-2.pdf',
      q: '求幂级数 Σ<span class="frac"><span class="num"><i>z</i><sup><i>n</i></sup></span><span class="den">3<sup><i>n</i></sup></span></span> 的收敛半径。',
      ans: '<i>R</i> = 3',
      sol: '<p><i>a<sub>n</sub></i> = 1/3<sup><i>n</i></sup>，lim|<i>a</i><sub><i>n</i>+1</sub>/<i>a<sub>n</sub></i>| = 1/3，故 <i>R</i> = 3。</p><p>即 |<i>z</i>| &lt; 3 内绝对收敛。</p>' },
    { id: 'Q03', sec: '4.2', type: 'calc', diff: 3, src: '自编·由奇点定半径', ppt: 61, pptFile: '复变函数 第四章_4-2.pdf',
      q: '把 <span class="frac"><span class="num">1</span><span class="den"><i>z</i><sup>2</sup>+4</span></span> 在 <i>z</i> = 0 展开成幂级数，并给出收敛半径。',
      ans: '<i>R</i> = 2；1/(<i>z</i><sup>2</sup>+4) = (1/4)Σ(−1)<sup><i>n</i></sup><i>z</i><sup>2<i>n</i></sup>/4<sup><i>n</i></sup>',
      sol: '<p><span class="frac"><span class="num">1</span><span class="den"><i>z</i><sup>2</sup>+4</span></span> = <span class="frac"><span class="num">1</span><span class="den">4</span></span>·<span class="frac"><span class="num">1</span><span class="den">1+(<i>z</i>/2)<sup>2</sup></span></span> = <span class="frac"><span class="num">1</span><span class="den">4</span></span>Σ(−1)<sup><i>n</i></sup>(<i>z</i>/2)<sup>2<i>n</i></sup>，|z/2| &lt; 1。</p>'
        + '<p>奇点 ±2i 到 0 的距离为 2，故 <i>R</i> = 2 ✓。</p>' },
    { id: 'Q04', sec: '4.3', type: 'calc', diff: 2, src: '课件 4-3 例', ppt: 298, pptFile: '复变函数 第四章_4-3.pdf',
      q: '把 <i>f</i>(<i>z</i>) = <i>z</i>e<sup><i>z</i></sup> 在 <i>z</i> = 0 展开成幂级数。',
      ans: 'Σ<sub><i>n</i>=1</sub><sup>∞</sup> <i>z</i><sup><i>n</i></sup>/(<i>n</i>−1)!，|z| &lt; ∞',
      sol: '<p><i>z</i>·Σ<i>z</i><sup><i>n</i></sup>/<i>n</i>! = Σ<i>z</i><sup><i>n</i>+1</sup>/<i>n</i>!，令 <i>k</i> = <i>n</i>+1 得 Σ<sub><i>k</i>≥1</sub><i>z</i><sup><i>k</i></sup>/(<i>k</i>−1)!。</p>' },
    { id: 'Q05', sec: '4.3', type: 'calc', diff: 3, src: '课件 4-3 例1', ppt: 434, pptFile: '复变函数 第四章_4-3.pdf',
      q: '把 <span class="frac"><span class="num">1</span><span class="den">(<i>z</i>−1)(<i>z</i>−2)</span></span> 在 <i>z</i> = 0 展开成幂级数。',
      ans: 'Σ<sub><i>n</i>≥0</sub>(1 − 1/2<sup><i>n</i>+1</sup>)<i>z</i><sup><i>n</i></sup>，|z| &lt; 1',
      sol: '<p>部分分式：<span class="frac"><span class="num">1</span><span class="den">(<i>z</i>−1)(<i>z</i>−2)</span></span> = <span class="frac"><span class="num">1</span><span class="den"><i>z</i>−2</span></span> − <span class="frac"><span class="num">1</span><span class="den"><i>z</i>−1</span></span>。</p>'
        + '<p><span class="frac"><span class="num">1</span><span class="den"><i>z</i>−1</span></span> = −Σ<i>z</i><sup><i>n</i></sup>（|z|&lt;1）；<span class="frac"><span class="num">1</span><span class="den"><i>z</i>−2</span></span> = −<span class="frac"><span class="num">1</span><span class="den">2</span></span>Σ(<i>z</i>/2)<sup><i>n</i></sup> = −Σ<i>z</i><sup><i>n</i></sup>/2<sup><i>n</i>+1</sup>（|z|&lt;2）。</p>'
        + '<p>故 <i>f</i> = Σ(1 − 1/2<sup><i>n</i>+1</sup>)<i>z</i><sup><i>n</i></sup>，公共收敛域 |z| &lt; 1。</p>' },
    { id: 'Q06', sec: '4.4', type: 'calc', diff: 3, src: '课件 4-4 例2', ppt: 473, pptFile: '复变函数 第四章_4-4.pdf',
      q: '把 <i>f</i>(<i>z</i>) = <span class="frac"><span class="num">1</span><span class="den"><i>z</i>(<i>z</i>−1)</span></span> 在 0 &lt; |<i>z</i>| &lt; 1 内展开成洛朗级数。',
      ans: '−1/<i>z</i> − 1 − <i>z</i> − <i>z</i><sup>2</sup> − ⋯',
      sol: '<p><span class="frac"><span class="num">1</span><span class="den"><i>z</i>(<i>z</i>−1)</span></span> = <span class="frac"><span class="num">1</span><span class="den"><i>z</i>−1</span></span> − <span class="frac"><span class="num">1</span><span class="den"><i>z</i></span></span>，而 <span class="frac"><span class="num">1</span><span class="den"><i>z</i>−1</span></span> = −Σ<sub><i>n</i>≥0</sub><i>z</i><sup><i>n</i></sup>（|z|&lt;1）。</p>'
        + '<p>故展开为 −1/<i>z</i> − 1 − <i>z</i> − <i>z</i><sup>2</sup> − ⋯，<i>c</i><sub>−1</sub> = −1。</p>' },
    { id: 'Q07', sec: '4.4', type: 'calc', diff: 3, src: '课件 4-4 例3', ppt: 642, pptFile: '复变函数 第四章_4-4.pdf',
      q: '把 <i>f</i>(<i>z</i>) = <span class="frac"><span class="num">sin <i>z</i></span><span class="den"><i>z</i></span></span> 在 <i>z</i> = 0 处展开，并说明奇点类型。',
      ans: '1 − <i>z</i><sup>2</sup>/3! + <i>z</i><sup>4</sup>/5! − ⋯；0 是可去奇点',
      sol: '<p>sin <i>z</i>/<i>z</i> = (1/<i>z</i>)(<i>z</i> − <i>z</i><sup>3</sup>/3! + <i>z</i><sup>5</sup>/5! − ⋯) = 1 − <i>z</i><sup>2</sup>/3! + ⋯</p>'
        + '<p>没有负幂项，故 <i>z</i> = 0 为可去奇点（补充定义 sin0/0 = 1 后可解析）。</p>' },
    { id: 'Q08', sec: '4.4', type: 'judge', diff: 3, src: '自编·奇点类型', ppt: 136, pptFile: '复变函数 第四章_4-4.pdf',
      q: '判断：若 <i>f</i> 在 0 &lt; |<i>z</i>−<i>z</i><sub>0</sub>| &lt; <i>R</i> 内的洛朗展开有无限多个负幂项，则 <i>z</i><sub>0</sub> 是 <i>f</i> 的本性奇点。',
      ans: '正确',
      sol: '<p>洛朗展开的主要部分（负幂项）有无穷多项 ⇔ 本性奇点；有限项（最高 −m 次）⇔ <i>m</i> 级极点；没有负幂项 ⇔ 可去奇点。</p>' }
  ]
});
