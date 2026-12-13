/* ============================================================
   第五章 留数
   课件：复变函数 第五章/5-1&2.pdf、5-3.pdf
   ============================================================ */
KB.chapters.push({
  id: 'ch5', part: 'complex', num: '第五章', label: '第五章', title: '留数',
  sub: '孤立奇点分类 → 留数的定义与计算 → 留数定理 → 实积分计算',
  desc: '留数是洛朗展开中 (z−z₀)⁻¹ 项的系数，它把「闭路积分」变成「数奇点、算留数、加起来」。本章还给出计算三类实积分的标准套路，是复变函数最实用的出口。',
  glyph: '伍',
  ppt: { f: '复变函数 第五章_5-1&2.pdf', pages: 44 },
  lede: '一条主线：<b>留数 = 洛朗系数 <i>c</i><sub>−1</sub></b>；<b>留数定理：闭路积分 = 2πi ×（内部所有奇点留数之和）</b>。于是所有闭路积分题变成「找奇点 → 定类型 → 算留数 → 求和」。最后再把实积分化成复闭路积分，就打通了实变与复变。',
  map: [
    { t: '孤立奇点', s: '5.1', p: 12, kids: ['可去奇点', '极点（m 级）', '本性奇点', '由洛朗主要部分判定', '零点与极点的关系'] },
    { t: '留数', s: '5.2', p: 418, kids: ['Res(f,z₀)=c_{−1}', '一级极点：lim(z−z₀)f', 'm 级极点公式', '留数定理', '无穷远点留数'] },
    { t: '留数应用', s: '5.3', p: 12, kids: ['∫₀^{2π}R(cosθ,sinθ)dθ', '∫_{−∞}^{∞}R(x)dx', '∫R(x)e^{iax}dx', '约当引理'] }
  ],
  sections: [
    /* ------------------------------------------------ §5.1 */
    {
      id: '5.1', title: '孤立奇点及其分类', ppt: [12, 400], pptFile: '复变函数 第五章_5-1&2.pdf',
      intro: '奇点分「孤立」与「非孤立」；孤立奇点又按洛朗展开的主要部分分成三类，这是本章的地基。',
      goals: [
        '说出孤立奇点的定义，并区分孤立与非孤立奇点',
        '用洛朗展开判定可去奇点、m 级极点、本性奇点',
        '掌握极点阶数的快速判定（零点阶数之差）'
      ],
      points: [
        {
          id: 'a', title: '三类孤立奇点', level: 'core', stars: 5, role: '主要',
          tags: ['定义', '必考'], ppt: 12,
          body: `<p>若 <i>f</i> 在 <i>z</i><sub>0</sub> 的某去心邻域内解析，则称 <i>z</i><sub>0</sub> 为 <i>f</i> 的<b>孤立奇点</b>。设 <i>f</i> 在该去心邻域的洛朗展开为</p>
          ${fm('<i>f</i>(<i>z</i>) = Σ<sub><i>n</i>=−∞</sub><sup>∞</sup> <i>c<sub>n</sub></i>(<i>z</i>−<i>z</i><sub>0</sub>)<sup><i>n</i></sup>')}
          ${tbl({ head: ['类型', '主要部分（负幂项）', '等价刻画', '例'], rows: [
            ['可去奇点', '没有负幂项', 'lim<sub><i>z</i>→<i>z</i>₀</sub><i>f</i>(<i>z</i>) 存在且有限', 'sin <i>z</i>/<i>z</i> 在 0'],
            ['<i>m</i> 级极点', '有限项，最高为 <i>c</i><sub>−<i>m</i></sub>(<i>z</i>−<i>z</i><sub>0</sub>)<sup>−<i>m</i></sup>', 'lim <i>f</i> = ∞；<i>f</i> = <i>g</i>/(<i>z</i>−<i>z</i><sub>0</sub>)<sup><i>m</i></sup>，<i>g</i>(<i>z</i><sub>0</sub>) ≠ 0', '1/<i>z</i><sup>2</sup> 在 0（二级）'],
            ['本性奇点', '无穷多项', 'lim <i>f</i>(<i>z</i>) 不存在（也不为 ∞）', 'e<sup>1/<i>z</i></sup> 在 0']
          ], caption: '表 5-1 孤立奇点的三类' })}
          ${box('tip', '零点与极点的关系（最快判定法）', '<p>若 <i>f</i> = <i>P</i>/<i>Q</i>，<i>z</i><sub>0</sub> 是 <i>P</i> 的 <i>k</i> 级零点、<i>Q</i> 的 <i>m</i> 级零点，则</p>'
            + '<p><i>k</i> &gt; <i>m</i>：<i>z</i><sub>0</sub> 是可去奇点；<i>k</i> = <i>m</i>：可去奇点（值为 <i>P</i><sup>(<i>k</i>)</sup>/<i>Q</i><sup>(<i>k</i>)</sup> 型极限）；<i>k</i> &lt; <i>m</i>：<b><i>m</i> − <i>k</i> 级极点</b>。</p>')}
          ${box('ex', '例 5-1　判断奇点类型（课件 5-1 例3）', '<p>指出 <i>f</i>(<i>z</i>) = <span class="frac"><span class="num">sin <i>z</i></span><span class="den"><i>z</i><sup>3</sup></span></span> 在 <i>z</i> = 0 处的奇点类型。</p>'
            + '<p><b>解</b>：sin <i>z</i> = <i>z</i> − <i>z</i><sup>3</sup>/3! + <i>z</i><sup>5</sup>/5! − ⋯，故</p>'
            + '<p><i>f</i> = <span class="frac"><span class="num">1</span><span class="den"><i>z</i><sup>2</sup></span></span> − <span class="frac"><span class="num">1</span><span class="den">3!</span></span> + <span class="frac"><span class="num"><i>z</i><sup>2</sup></span><span class="den">5!</span></span> − ⋯</p>'
            + '<p>最高负幂为 <i>z</i><sup>−2</sup>，故是<b>二级极点</b>。</p>'
            + '<p><b>方法</b>：分子零点的阶数（1）减分母零点的阶数（3）= −2 ⇒ 二级极点。</p>')}
          ${box('ex', '例 5-2　本性奇点与极限', '<p>说明 <i>z</i> = 0 是 <i>f</i>(<i>z</i>) = e<sup>1/<i>z</i></sup> 的本性奇点。</p>'
            + '<p><b>解</b>：洛朗展开 1 + 1/<i>z</i> + 1/(2!<i>z</i><sup>2</sup>) + ⋯ 有无穷多负幂项，故为本性奇点。</p>'
            + '<p>也可用极限：沿 <i>z</i> = <i>x</i> → 0<sup>+</sup>，e<sup>1/<i>x</i></sup> → +∞；沿 <i>z</i> = <i>x</i> → 0<sup>−</sup>，e<sup>1/<i>x</i></sup> → 0。极限不存在也不为 ∞ ⇒ 本性奇点。</p>')}`
        }
      ],
      summary: {
        must: ['可去：无负幂；m 级极点：有限负幂；本性：无穷负幂', '零点阶数之差定极点阶数', '可去奇点可「补定义」成解析'],
        pit: ['把 1/(sin z) 的极点阶数看成 1（应看 sin z 的零点阶数）', '认为 lim f = ∞ 就是本性奇点（那是极点）'],
        method: ['展开洛朗看负幂项；或看分子分母零点阶数'],
        link: ['留数只与 c_{−1} 有关，所以先判类型、再选公式。']
      }
    },

    /* ------------------------------------------------ §5.2 */
    {
      id: '5.2', title: '留数及其计算、留数定理', ppt: [418, 940], pptFile: '复变函数 第五章_5-1&2.pdf',
      intro: '留数是洛朗系数 c₋₁，也是闭路积分的「原子」。',
      goals: [
        '写出留数的定义 Res(f,z₀) = c₋₁',
        '掌握一级极点、m 级极点的留数公式',
        '会用留数定理计算闭路积分',
        '了解无穷远点留数与「所有留数之和为零」'
      ],
      points: [
        {
          id: 'a', title: '留数的定义与计算公式', level: 'core', stars: 5, role: '主要',
          tags: ['定义', '公式', '必考'], ppt: 418,
          body: `${box('def', '留数', '<p>设 <i>z</i><sub>0</sub> 是 <i>f</i> 的孤立奇点，<i>f</i> 在 0 &lt; |<i>z</i>−<i>z</i><sub>0</sub>| &lt; <i>R</i> 内的洛朗展开中 (<i>z</i>−<i>z</i><sub>0</sub>)<sup>−1</sup> 的系数 <i>c</i><sub>−1</sub> 称为 <i>f</i> 在 <i>z</i><sub>0</sub> 处的<b>留数</b>：</p>'
            + '<p>Res(<i>f</i>, <i>z</i><sub>0</sub>) = <i>c</i><sub>−1</sub> = <span class="frac"><span class="num">1</span><span class="den">2πi</span></span>∮<sub><i>C</i></sub> <i>f</i>(<i>z</i>)d<i>z</i>（<i>C</i> 为 <i>z</i><sub>0</sub> 附近的正向小圆）。</p>')}
          ${tbl({ head: ['奇点类型', '留数公式'], rows: [
            ['一级极点', 'Res = lim<sub><i>z</i>→<i>z</i>₀</sub>(<i>z</i>−<i>z</i><sub>0</sub>)<i>f</i>(<i>z</i>)；若 <i>f</i> = <i>P</i>/<i>Q</i>（<i>P</i>(<i>z</i><sub>0</sub>) ≠ 0，<i>Q</i>(<i>z</i><sub>0</sub>) = 0，<i>Q</i>′(<i>z</i><sub>0</sub>) ≠ 0）则 Res = <i>P</i>(<i>z</i><sub>0</sub>)/<i>Q</i>′(<i>z</i><sub>0</sub>)'],
            ['<i>m</i> 级极点', 'Res = <span class="frac"><span class="num">1</span><span class="den">(<i>m</i>−1)!</span></span> lim<sub><i>z</i>→<i>z</i>₀</sub> <span class="frac"><span class="num">d<sup><i>m</i>−1</sup></span><span class="den">d<i>z</i><sup><i>m</i>−1</sup></span></span>[(<i>z</i>−<i>z</i><sub>0</sub>)<sup><i>m</i></sup><i>f</i>(<i>z</i>)]'],
            ['本性奇点', '只能用洛朗展开取 <i>c</i><sub>−1</sub>'],
            ['可去奇点', 'Res = 0']
          ], caption: '表 5-2 留数的计算' })}
          ${box('warn', '最常见的错', '<p><i>m</i> 级极点公式里，<b>求导阶数是 <i>m</i>−1，系数是 1/(<i>m</i>−1)!，且必须先乘 (<i>z</i>−<i>z</i><sub>0</sub>)<sup><i>m</i></sup> 再求导</b>。三者错一个，结果就废。</p>')}
          ${box('ex', '例 5-3　一级极点（课件 5-2 例1）', '<p>求 <i>f</i>(<i>z</i>) = <span class="frac"><span class="num">e<sup><i>z</i></sup></span><span class="den"><i>z</i><sup>2</sup>+1</span></span> 在 <i>z</i> = i 处的留数。</p>'
            + '<p><b>解</b>：<i>z</i> = i 是一级极点（分母单零点），用 <i>P</i>/<i>Q</i>′ 公式：<i>Q</i>′ = 2<i>z</i>，<i>Q</i>′(i) = 2i。</p>'
            + '<p>Res(<i>f</i>, i) = e<sup>i</sup>/(2i) = <span class="frac"><span class="num">−i e<sup>i</sup></span><span class="den">2</span></span>。</p>'
            + '<p><b>提示</b>：1/(2i) = −i/2，把分母有理化能让结果更简洁。</p>')}
          ${box('ex', '例 5-4　二级极点（课件 5-2 例2）', '<p>求 <i>f</i>(<i>z</i>) = <span class="frac"><span class="num">1</span><span class="den"><i>z</i>(<i>z</i>−1)<sup>2</sup></span></span> 在 <i>z</i> = 1 处的留数。</p>'
            + '<p><b>解</b>：<i>m</i> = 2，Res = lim<sub><i>z</i>→1</sub> <span class="frac"><span class="num">d</span><span class="den">d<i>z</i></span></span>[<span class="frac"><span class="num">1</span><span class="den"><i>z</i></span></span>] = lim(−1/<i>z</i><sup>2</sup>) = <b>−1</b>。</p>'
            + '<p><b>对照</b>：在 <i>z</i> = 0 是一级极点，Res(<i>f</i>,0) = lim<sub><i>z</i>→0</sub><span class="frac"><span class="num">1</span><span class="den">(<i>z</i>−1)<sup>2</sup></span></span> = 1。</p>')}`
        },
        {
          id: 'b', title: '留数定理与无穷远点', level: 'core', stars: 5, role: '主要',
          tags: ['定理', '必考'], ppt: 503,
          body: `${box('thm', '留数定理', '<p>设 <i>f</i> 在正向简单闭曲线 <i>C</i> 及其内部除有限个孤立奇点 <i>z</i><sub>1</sub>, …, <i>z<sub>n</sub></i> 外处处解析，则</p>'
            + '<p>∮<sub><i>C</i></sub> <i>f</i>(<i>z</i>)d<i>z</i> = 2πi Σ<sub><i>k</i>=1</sub><sup><i>n</i></sup> Res(<i>f</i>, <i>z<sub>k</sub></i>)。</p>')}
          ${box('tip', '解题流程图', '<p>① 找 <i>C</i> 内所有奇点 → ② 逐个判类型 → ③ 选公式算留数 → ④ 求和 ×2πi。</p>'
            + '<p>若奇点很多，改用「补一条大闭路，用无穷远点留数」有时更快。</p>')}
          ${box('ex', '例 5-5　用留数定理（课件 5-2 例3）', '<p>计算 ∮<sub>|<i>z</i>|=2</sub> <span class="frac"><span class="num">e<sup><i>z</i></sup></span><span class="den"><i>z</i><sup>2</sup>+1</span></span>d<i>z</i>。</p>'
            + '<p><b>解</b>：奇点 ±i 都在 |<i>z</i>| = 2 内。Res(<i>f</i>,i) = e<sup>i</sup>/(2i)，Res(<i>f</i>,−i) = e<sup>−i</sup>/(−2i)。</p>'
            + '<p>和为 <span class="frac"><span class="num">e<sup>i</sup> − e<sup>−i</sup></span><span class="den">2i</span></span> = sin 1。</p>'
            + '<p>故积分 = 2πi·sin 1 = <b>2πi sin 1</b>。（验算：≈ 5.29i）</p>')}
          ${box('tip', '无穷远点的留数', '<p>Res(<i>f</i>, ∞) = −<i>c</i><sub>−1</sub>（<i>f</i> 在 ∞ 的洛朗展开）；等价地 Res(<i>f</i>,∞) = −Res(<i>f</i>(1/<i>t</i>)·1/<i>t</i><sup>2</sup>, 0)。</p>'
            + '<p><b>「留数之和为零」</b>：若 <i>f</i> 在扩充复平面上只有有限个奇点，则所有奇点（含 ∞）的留数之和为 0。数奇点太多时可以补 ∞ 来算。</p>')}`
        }
      ],
      summary: {
        must: ['Res(f,z₀) = c_{−1}', '一级极点：lim(z−z₀)f 或 P(z₀)/Q′(z₀)', 'm 级极点：1/(m−1)! lim d^{m−1}/dz^{m−1}[(z−z₀)^m f]', '∮f dz = 2πi ΣRes', '所有留数（含 ∞）之和为 0'],
        pit: ['m 级极点公式求导阶数写成 m', '忘记乘 (z−z₀)^m 再求导', '奇点在 C 外却算进去', '本性奇点硬套极点公式'],
        method: ['判类型 → 选公式 → 求和 ×2πi'],
        link: ['把实积分化成复闭路积分，就能用留数定理求值——这是下一节的内容。']
      }
    },

    /* ------------------------------------------------ §5.3 */
    {
      id: '5.3', title: '留数在定积分计算中的应用', ppt: [12, 853], pptFile: '复变函数 第五章_5-3.pdf',
      intro: '三类实积分可以用留数算：三角有理式、有理函数在全实轴上的积分、带 e^{iax} 的有理函数积分。',
      goals: [
        '掌握 ∫₀^{2π} R(cosθ, sinθ)dθ 的 z = e^{iθ} 代换法',
        '掌握 ∫_{−∞}^{∞} R(x)dx 的「大上半圆」围道法',
        '会用约当引理处理 ∫ R(x)e^{iax}dx'
      ],
      points: [
        {
          id: 'a', title: '三角有理式的积分', level: 'key', stars: 4, role: '主要',
          tags: ['方法', '公式'], ppt: 14,
          body: `<p>对 <i>I</i> = ∫<sub>0</sub><sup>2π</sup> <i>R</i>(cos <i>θ</i>, sin <i>θ</i>)d<i>θ</i>，令 <i>z</i> = e<sup>i<i>θ</i></sup>，则</p>
          ${fm('cos <i>θ</i> = <span class="frac"><span class="num"><i>z</i>+<i>z</i><sup>−1</sup></span><span class="den">2</span></span>，&nbsp; sin <i>θ</i> = <span class="frac"><span class="num"><i>z</i>−<i>z</i><sup>−1</sup></span><span class="den">2i</span></span>，&nbsp; d<i>θ</i> = <span class="frac"><span class="num">d<i>z</i></span><span class="den">i<i>z</i></span></span>')}
          <p>于是 <i>I</i> = ∮<sub>|<i>z</i>|=1</sub> <i>f</i>(<i>z</i>)d<i>z</i>，再用留数定理（只取单位圆内的奇点）。</p>
          ${box('ex', '例 5-6　经典三角积分（课件 5-3 例1）', '<p>计算 <i>I</i> = ∫<sub>0</sub><sup>2π</sup> <span class="frac"><span class="num">d<i>θ</i></span><span class="den"><i>a</i> + <i>b</i>cos <i>θ</i></span></span>，<i>a</i> &gt; |<i>b</i>| &gt; 0。</p>'
            + '<p><b>解</b>：代入 <i>z</i> = e<sup>i<i>θ</i></sup>，</p>'
            + '<p><i>I</i> = ∮<sub>|<i>z</i>|=1</sub> <span class="frac"><span class="num">d<i>z</i>/i<i>z</i></span><span class="den"><i>a</i> + <i>b</i>(<i>z</i>+<i>z</i><sup>−1</sup>)/2</span></span> = <span class="frac"><span class="num">2</span><span class="den">i</span></span>∮ <span class="frac"><span class="num">d<i>z</i></span><span class="den"><i>bz</i><sup>2</sup>+2<i>az</i>+<i>b</i></span></span>。</p>'
            + '<p>分母零点 <i>z</i> = <span class="frac"><span class="num">−<i>a</i> ± √(<i>a</i><sup>2</sup>−<i>b</i><sup>2</sup>)</span><span class="den"><i>b</i></span></span>，只有 <i>z</i><sub>1</sub> = (−<i>a</i>+√(<i>a</i><sup>2</sup>−<i>b</i><sup>2</sup>))/<i>b</i> 在单位圆内（因 <i>a</i>&gt;<i>b</i>&gt;0，|<i>z</i><sub>1</sub>| &lt; 1）。</p>'
            + '<p>Res = lim<sub><i>z</i>→<i>z</i>₁</sub> <span class="frac"><span class="num">1</span><span class="den"><i>b</i>(<i>z</i>−<i>z</i><sub>2</sub>)</span></span> = <span class="frac"><span class="num">1</span><span class="den">√(<i>a</i><sup>2</sup>−<i>b</i><sup>2</sup>)</span></span>。</p>'
            + '<p>故 <i>I</i> = <span class="frac"><span class="num">2</span><span class="den">i</span></span>·2πi·<span class="frac"><span class="num">1</span><span class="den">√(<i>a</i><sup>2</sup>−<i>b</i><sup>2</sup>)</span></span> = <b>2π/√(<i>a</i><sup>2</sup>−<i>b</i><sup>2</sup>)</b>。</p>'
            + '<p><b>验算</b>：<i>a</i> = 2，<i>b</i> = 1 时 <i>I</i> = 2π/√3 ≈ 3.6276。数值积分也给出同一值。</p>')}`
        },
        {
          id: 'b', title: '有理函数在全实轴上的积分', level: 'key', stars: 4, role: '主要',
          tags: ['方法'], ppt: 299,
          body: `<p>设 <i>R</i>(<i>x</i>) = <i>P</i>(<i>x</i>)/<i>Q</i>(<i>x</i>) 为有理函数，分母次数比分子至少高 2，且 <i>Q</i> 无实零点。取上半平面大围道 <i>C</i><sub><i>R</i></sub>：直径 [−<i>R</i>, <i>R</i>] + 上半圆弧 Γ<sub><i>R</i></sub>，则</p>
          ${fm('∫<sub>−∞</sub><sup>∞</sup> <i>R</i>(<i>x</i>)d<i>x</i> = 2πi Σ<sub>Im <i>z<sub>k</sub></i> &gt; 0</sub> Res(<i>R</i>, <i>z<sub>k</sub></i>)')}
          <p>因为 |<i>R</i>(<i>z</i>)| = O(1/|<i>z</i>|<sup>2</sup>)，故 ∫<sub>Γ<sub><i>R</i></sub></sub> <i>R</i>d<i>z</i> → 0。</p>
          ${box('ex', '例 5-7　有理积分（课件 5-3 例4）', '<p>计算 <i>I</i> = ∫<sub>−∞</sub><sup>∞</sup> <span class="frac"><span class="num">d<i>x</i></span><span class="den">(<i>x</i><sup>2</sup>+1)<sup>2</sup></span></span>。</p>'
            + '<p><b>解</b>：<i>z</i> = i 是二级极点（上半平面唯一）。</p>'
            + '<p>Res = lim<sub><i>z</i>→i</sub> <span class="frac"><span class="num">d</span><span class="den">d<i>z</i></span></span>[<span class="frac"><span class="num">1</span><span class="den">(<i>z</i>+i)<sup>2</sup></span></span>] = lim <span class="frac"><span class="num">−2</span><span class="den">(<i>z</i>+i)<sup>3</sup></span></span> = <span class="frac"><span class="num">−2</span><span class="den">(2i)<sup>3</sup></span></span> = <span class="frac"><span class="num">−2</span><span class="den">−8i</span></span> = <span class="frac"><span class="num">1</span><span class="den">4i</span></span>。</p>'
            + '<p>故 <i>I</i> = 2πi·<span class="frac"><span class="num">1</span><span class="den">4i</span></span> = <b>π/2</b>。</p>'
            + '<p><b>验算</b>：∫d<i>x</i>/(<i>x</i><sup>2</sup>+1)<sup>2</sup> = π/2 ✓（可用 <i>x</i> = tan <i>t</i> 化为 ∫cos<sup>2</sup><i>t</i>d<i>t</i>）。</p>')}`
        },
        {
          id: 'c', title: '带 e^{iax} 的积分与约当引理', level: 'ext', stars: 3, role: '了解',
          tags: ['方法', '难点'], ppt: 463,
          body: `${box('thm', '约当引理', '<p>若 <i>a</i> &gt; 0，Γ<sub><i>R</i></sub> 是上半平面半径 <i>R</i> 的半圆弧，且 |<i>f</i>(<i>z</i>)| → 0（<i>R</i> → ∞ 时一致成立），则</p>'
            + '<p>∫<sub>Γ<sub><i>R</i></sub></sub> <i>f</i>(<i>z</i>)e<sup>i<i>a z</i></sup>d<i>z</i> → 0。</p>')}
          ${fm('∫<sub>−∞</sub><sup>∞</sup> <i>R</i>(<i>x</i>)e<sup>i<i>ax</i></sup>d<i>x</i> = 2πi Σ<sub>Im <i>z<sub>k</sub></i>&gt;0</sub> Res(<i>R</i>(<i>z</i>)e<sup>i<i>az</i></sup>, <i>z<sub>k</sub></i>)')}
          <p>取实部得 ∫<i>R</i>(<i>x</i>)cos(<i>ax</i>)d<i>x</i>，取虚部得 ∫<i>R</i>(<i>x</i>)sin(<i>ax</i>)d<i>x</i>。</p>
          ${box('ex', '例 5-8　含余弦的积分（课件 5-3 例5）', '<p>计算 <i>I</i> = ∫<sub>−∞</sub><sup>∞</sup> <span class="frac"><span class="num">cos <i>x</i></span><span class="den"><i>x</i><sup>2</sup>+1</span></span>d<i>x</i>。</p>'
            + '<p><b>解</b>：考虑 <i>f</i>(<i>z</i>) = <span class="frac"><span class="num">e<sup>i<i>z</i></sup></span><span class="den"><i>z</i><sup>2</sup>+1</span></span>，上半平面奇点 <i>z</i> = i（一级极点）。</p>'
            + '<p>Res(<i>f</i>, i) = <span class="frac"><span class="num">e<sup>i·i</sup></span><span class="den">2i</span></span> = <span class="frac"><span class="num">e<sup>−1</sup></span><span class="den">2i</span></span>。</p>'
            + '<p>故 ∫<sub>−∞</sub><sup>∞</sup> <span class="frac"><span class="num">e<sup>i<i>x</i></sup></span><span class="den"><i>x</i><sup>2</sup>+1</span></span>d<i>x</i> = 2πi·<span class="frac"><span class="num">e<sup>−1</sup></span><span class="den">2i</span></span> = <span class="frac"><span class="num">π</span><span class="den"><i>e</i></span></span>。</p>'
            + '<p>取实部得 <i>I</i> = <b>π/e ≈ 1.1557</b>；取虚部得 ∫sin <i>x</i>/(<i>x</i><sup>2</sup>+1)d<i>x</i> = 0（奇函数）。</p>'
            + '<p><b>方法</b>：永远「加一个 i sin 项凑成 e^{iz}」，单独算 ∫cos 或 ∫sin 很难消去圆弧上的项。</p>')}`
        }
      ],
      summary: {
        must: ['∫₀^{2π}R(cosθ,sinθ)dθ：z=e^{iθ}，取单位圆内奇点', '∫_{−∞}^{∞}R(x)dx = 2πiΣ(上半平面留数)（分母高 2 次以上）', '∫R(x)e^{iax}dx：约当引理 + 上半平面留数'],
        pit: ['三角代换漏掉 dθ = dz/(iz) 中的 1/i', '把下半平面奇点也算进去', '分母只高 1 次时用大圆弧法（积分发散）'],
        method: ['三步：化复积分 → 找围道内奇点 → 求和 ×2πi', '含 cos/sin 一律改成 e^{iax} 再取实/虚部'],
        link: ['本章是全书的「出口」：留数把复变函数的所有结论落到可计算的实积分上。']
      }
    }
  ],

  quiz: [
    { id: 'Q01', sec: '5.1', type: 'choice', diff: 2, src: '课件 5-1 例3', ppt: 258, pptFile: '复变函数 第五章_5-1&2.pdf',
      q: '<i>f</i>(<i>z</i>) = <span class="frac"><span class="num">sin <i>z</i></span><span class="den"><i>z</i><sup>3</sup></span></span> 在 <i>z</i> = 0 处的奇点类型是（　）。',
      opts: ['可去奇点', '一级极点', '二级极点', '本性奇点'],
      ans: 'C',
      sol: '<p>展开：sin <i>z</i>/<i>z</i><sup>3</sup> = 1/<i>z</i><sup>2</sup> − 1/3! + <i>z</i><sup>2</sup>/5! − ⋯，最高负幂 <i>z</i><sup>−2</sup>，故为二级极点。</p>' },
    { id: 'Q02', sec: '5.1', type: 'choice', diff: 2, src: '自编·零点阶数', ppt: 258, pptFile: '复变函数 第五章_5-1&2.pdf',
      q: '<i>f</i>(<i>z</i>) = <span class="frac"><span class="num"><i>z</i><sup>2</sup>−1</span><span class="den">(<i>z</i>−1)<sup>3</sup></span></span> 在 <i>z</i> = 1 处的奇点类型是（　）。',
      opts: ['可去奇点', '一级极点', '二级极点', '三级极点'],
      ans: 'C',
      sol: '<p><i>z</i><sup>2</sup>−1 = (<i>z</i>−1)(<i>z</i>+1)，故 <i>f</i> = (<i>z</i>+1)/(<i>z</i>−1)<sup>2</sup>，二级极点。</p>'
        + '<p>或用零点阶数：分子 1 级、分母 3 级，差 2 ⇒ 二级极点。</p>' },
    { id: 'Q03', sec: '5.2', type: 'calc', diff: 2, src: '课件 5-2 例1', ppt: 648, pptFile: '复变函数 第五章_5-1&2.pdf',
      q: '求 <i>f</i>(<i>z</i>) = <span class="frac"><span class="num">e<sup><i>z</i></sup></span><span class="den"><i>z</i>(<i>z</i>−1)</span></span> 在 <i>z</i> = 0 与 <i>z</i> = 1 处的留数。',
      ans: 'Res(0) = −1，Res(1) = e',
      sol: '<p>都是一级极点：Res(0) = lim<sub><i>z</i>→0</sub>e<sup><i>z</i></sup>/(<i>z</i>−1) = 1/(−1) = −1；</p>'
        + '<p>Res(1) = lim<sub><i>z</i>→1</sub>e<sup><i>z</i></sup>/<i>z</i> = e。</p>' },
    { id: 'Q04', sec: '5.2', type: 'calc', diff: 3, src: '课件 5-2 例2', ppt: 666, pptFile: '复变函数 第五章_5-1&2.pdf',
      q: '求 <i>f</i>(<i>z</i>) = <span class="frac"><span class="num"><i>z</i></span><span class="den">(<i>z</i>−1)<sup>2</sup></span></span> 在 <i>z</i> = 1 处的留数。',
      ans: '1',
      sol: '<p><i>m</i> = 2，Res = lim<sub><i>z</i>→1</sub><span class="frac"><span class="num">d</span><span class="den">d<i>z</i></span></span>[<i>z</i>] = 1。</p>'
        + '<p><b>要点</b>：乘 (<i>z</i>−1)<sup>2</sup> 后函数恰为 <i>z</i>，求一次导得 1。</p>' },
    { id: 'Q05', sec: '5.2', type: 'calc', diff: 3, src: '课件 5-2 例3', ppt: 717, pptFile: '复变函数 第五章_5-1&2.pdf',
      q: '计算 ∮<sub>|<i>z</i>|=2</sub> <span class="frac"><span class="num">e<sup><i>z</i></sup></span><span class="den"><i>z</i><sup>2</sup>+1</span></span>d<i>z</i>。',
      ans: '2πi sin 1',
      sol: '<p>奇点 ±i 都在内部。Res(i) = e<sup>i</sup>/(2i)，Res(−i) = e<sup>−i</sup>/(−2i)。</p>'
        + '<p>和为 (e<sup>i</sup>−e<sup>−i</sup>)/(2i) = sin 1，故积分 = 2πi sin 1。</p>' },
    { id: 'Q06', sec: '5.2', type: 'calc', diff: 3, src: '课件 5-2 例6', ppt: 912, pptFile: '复变函数 第五章_5-1&2.pdf',
      q: '计算 ∮<sub>|<i>z</i>|=1</sub> <span class="frac"><span class="num">e<sup>1/<i>z</i></sup></span><span class="den"><i>z</i></span></span>d<i>z</i>。',
      ans: '2πi',
      sol: '<p>e<sup>1/<i>z</i></sup> = Σ<sub><i>n</i>≥0</sub>1/(<i>n</i>!<i>z</i><sup><i>n</i></sup>)，故 <span class="frac"><span class="num">e<sup>1/<i>z</i></sup></span><span class="den"><i>z</i></span></span> = Σ<sub><i>n</i>≥0</sub><span class="frac"><span class="num">1</span><span class="den"><i>n</i>!<i>z</i><sup><i>n</i>+1</sup></span></span>。</p>'
        + '<p>其中 <i>z</i><sup>−1</sup> 项对应 <i>n</i> = 0，系数为 1，即 <i>c</i><sub>−1</sub> = 1。</p>'
        + '<p>由留数定理，积分 = 2πi·1 = <b>2πi</b>。</p>'
        + '<p><b>要点</b>：<i>z</i> = 0 是本性奇点，不能套极点公式，只能靠洛朗展开找 <i>c</i><sub>−1</sub>。</p>' },
    { id: 'Q07', sec: '5.3', type: 'calc', diff: 3, src: '课件 5-3 例1', ppt: 76, pptFile: '复变函数 第五章_5-3.pdf',
      q: '计算 ∫<sub>0</sub><sup>2π</sup> <span class="frac"><span class="num">d<i>θ</i></span><span class="den">2 + cos <i>θ</i></span></span>。',
      ans: '2π/√3',
      sol: '<p>公式 2π/√(<i>a</i><sup>2</sup>−<i>b</i><sup>2</sup>)，取 <i>a</i> = 2，<i>b</i> = 1 得 2π/√3 ≈ 3.6276。</p>'
        + '<p>推导：令 <i>z</i> = e<sup>i<i>θ</i></sup>，化为 ∮ 2d<i>z</i>/(i(<i>z</i><sup>2</sup>+4<i>z</i>+1))，单位圆内奇点 <i>z</i> = −2+√3，留数 1/(2√3)·2/i，乘 2πi 得 2π/√3。</p>' },
    { id: 'Q08', sec: '5.3', type: 'calc', diff: 3, src: '课件 5-3 例5', ppt: 573, pptFile: '复变函数 第五章_5-3.pdf',
      q: '计算 ∫<sub>−∞</sub><sup>∞</sup> <span class="frac"><span class="num">cos <i>x</i></span><span class="den"><i>x</i><sup>2</sup>+1</span></span>d<i>x</i>。',
      ans: 'π/e',
      sol: '<p>考虑 <i>f</i> = e<sup>i<i>z</i></sup>/(<i>z</i><sup>2</sup>+1)，上半平面奇点 <i>z</i> = i，Res = e<sup>−1</sup>/(2i)。</p>'
        + '<p>∫<sub>−∞</sub><sup>∞</sup> = 2πi·e<sup>−1</sup>/(2i) = π/e ≈ 1.1557，取实部即得。</p>' }
  ]
});
