/* ============================================================
   第八章 分离变量法
   课件：数学物理方程 第一章/数学物理方法1.2-2.pdf 后半（§2.1）、第二章/数学物理方法2.pdf（§2.2）
   ============================================================ */
KB.chapters.push({
  id: 'ch8', part: 'mphy', num: '第二章', label: '第二章', title: '分离变量法',
  sub: '一维齐次波动方程 → 本征值问题 → 傅里叶级数定系数 → 矩形域 Laplace 方程',
  desc: '分离变量法（傅里叶方法）是求解有界区域线性偏微分方程的主武器：设 u = X(x)T(t)，把偏微分方程拆成两个常微分方程，再用边界条件定出本征值与本征函数，最后用傅里叶级数匹配初始条件。',
  glyph: '贰',
  ppt: { f: '数学物理方程 第二章_数学物理方法2.pdf', pages: 48 },
  lede: '标准流程四步：<b>① 分离变量</b> u = X(x)T(t)；<b>② 解本征值问题</b>（由齐次边界定 λ<sub>n</sub> 与 X<sub>n</sub>）；<b>③ 叠加</b> u = ΣX<sub>n</sub>T<sub>n</sub>；<b>④ 用初始条件定系数</b>（傅里叶正弦级数）。关键是第二步：<b>边界条件决定本征函数，初始条件只决定系数</b>。',
  map: [
    { t: '有界弦的自由振动', s: '2.1', p: 371, kids: ['u=XT 分离变量', 'X″+λX=0，X(0)=X(l)=0', 'λ_n=(nπ/l)²，sin(nπx/l)', 'T″+a²λT=0', '傅里叶正弦级数定系数'] },
    { t: '矩形域 Laplace 方程', s: '2.2', p: 11, kids: ['矩形域上的本征值问题', '双曲函数解', '齐次化边界', '叠加求非齐次边界'] },
    { t: '方法小结', s: '2.3', p: 371, kids: ['齐次边界 → 本征函数', '非齐次边界 → 先齐次化', '非齐次方程 → 本征展开'] }
  ],
  sections: [
    {
      id: '2.1', title: '一维齐次波动方程的分离变量法', ppt: [371, 830], pptFile: '数学物理方程 第一章_数学物理方法1.2-2.pdf',
      intro: '这是分离变量法的「母题」：所有其他情形都是它的变形。',
      goals: [
        '完成 u = X(x)T(t) 的分离，写出两个常微分方程',
        '解本征值问题 X″ + λX = 0，X(0) = X(l) = 0',
        '用傅里叶正弦级数由初始条件定系数',
        '写出定解问题的完整解'
      ],
      points: [
        {
          id: 'a', title: '分离变量与本征值问题', level: 'core', stars: 5, role: '主要',
          tags: ['方法', '必考'], ppt: 371,
          body: `<p>考察 <i>u<sub>tt</sub></i> = <i>a</i><sup>2</sup><i>u<sub>xx</sub></i>（0 &lt; <i>x</i> &lt; <i>l</i>，<i>t</i> &gt; 0），<i>u</i>(0,<i>t</i>) = <i>u</i>(<i>l</i>,<i>t</i>) = 0，<i>u</i>(<i>x</i>,0) = <i>φ</i>(<i>x</i>)，<i>u<sub>t</sub></i>(<i>x</i>,0) = <i>ψ</i>(<i>x</i>)。</p>
          ${box('tip', '第一步：分离变量', '<p>令 <i>u</i> = <i>X</i>(<i>x</i>)<i>T</i>(<i>t</i>)，代入方程得 <i>XT</i>″ = <i>a</i><sup>2</sup><i>X</i>″<i>T</i>，两边除以 <i>a</i><sup>2</sup><i>XT</i>：</p>'
            + '<p><span class="frac"><span class="num"><i>T</i>″</span><span class="den"><i>a</i><sup>2</sup><i>T</i></span></span> = <span class="frac"><span class="num"><i>X</i>″</span><span class="den"><i>X</i></span></span> = −<i>λ</i>（左边只含 <i>t</i>、右边只含 <i>x</i>，只能等于常数）。</p>'
            + '<p>于是得两个常微分方程：<i>X</i>″ + <i>λX</i> = 0，&nbsp; <i>T</i>″ + <i>a</i><sup>2</sup><i>λT</i> = 0。</p>')}
          ${box('thm', '第二步：本征值问题', '<p>由边界条件 <i>u</i>(0,<i>t</i>) = <i>X</i>(0)<i>T</i>(<i>t</i>) = 0 ⟹ <i>X</i>(0) = 0；同理 <i>X</i>(<i>l</i>) = 0。</p>'
            + '<p>故得本征值问题：<i>X</i>″ + <i>λX</i> = 0，<i>X</i>(0) = <i>X</i>(<i>l</i>) = 0。分类讨论 <i>λ</i>：</p>'
            + '<p><i>λ</i> &lt; 0：只有零解（舍去）；<i>λ</i> = 0：只有零解（舍去）；<i>λ</i> &gt; 0：设 <i>λ</i> = <i>ω</i><sup>2</sup>，得</p>'
            + '<p><b><i>λ<sub>n</sub></i> = (<i>n</i>π/<i>l</i>)<sup>2</sup>，<i>X<sub>n</sub></i>(<i>x</i>) = sin(<i>n</i>π<i>x</i>/<i>l</i>)，<i>n</i> = 1, 2, 3, …</b></p>')}
          ${box('ex', '例 8-1　本征值问题的求解细节（课件 2.1）', '<p>解 <i>X</i>″ + <i>λX</i> = 0，<i>X</i>(0) = <i>X</i>(<i>l</i>) = 0。</p>'
            + '<p><b>解</b>：<i>λ</i> &gt; 0 时 <i>X</i> = <i>C</i><sub>1</sub>cos(<i>ωx</i>) + <i>C</i><sub>2</sub>sin(<i>ωx</i>)，<i>ω</i> = √<i>λ</i>。</p>'
            + '<p><i>X</i>(0) = <i>C</i><sub>1</sub> = 0；<i>X</i>(<i>l</i>) = <i>C</i><sub>2</sub>sin(<i>ωl</i>) = 0。要有非零解须 <i>C</i><sub>2</sub> ≠ 0，故 sin(<i>ωl</i>) = 0，<i>ωl</i> = <i>n</i>π。</p>'
            + '<p>故 <i>ω</i> = <i>n</i>π/<i>l</i>，<i>λ<sub>n</sub></i> = (<i>n</i>π/<i>l</i>)<sup>2</sup>，<i>X<sub>n</sub></i> = sin(<i>n</i>π<i>x</i>/<i>l</i>)。</p>'
            + '<p><b>要点</b>：<i>λ</i> ≤ 0 的情形必须讨论并排除，否则解不完整。</p>')}`
        },
        {
          id: 'b', title: '叠加与傅里叶系数', level: 'core', stars: 5, role: '主要',
          tags: ['公式', '必考'], ppt: 522,
          body: `<p>对每个 <i>λ<sub>n</sub></i>，<i>T</i>″ + <i>a</i><sup>2</sup><i>λ<sub>n</sub>T</i> = 0 的解为</p>
          ${fm('<i>T<sub>n</sub></i>(<i>t</i>) = <i>A<sub>n</sub></i>cos(<i>n</i>π<i>at</i>/<i>l</i>) + <i>B<sub>n</sub></i>sin(<i>n</i>π<i>at</i>/<i>l</i>)')}
          <p>由叠加原理，一般解为</p>
          ${fm('<i>u</i>(<i>x</i>,<i>t</i>) = Σ<sub><i>n</i>=1</sub><sup>∞</sup> [<i>A<sub>n</sub></i>cos(<i>n</i>π<i>at</i>/<i>l</i>) + <i>B<sub>n</sub></i>sin(<i>n</i>π<i>at</i>/<i>l</i>)] sin(<i>n</i>π<i>x</i>/<i>l</i>)')}
          <p>代入初始条件，由正弦级数的正交性得</p>
          ${fm('<i>A<sub>n</sub></i> = <span class="frac"><span class="num">2</span><span class="den"><i>l</i></span></span>∫<sub>0</sub><sup><i>l</i></sup> <i>φ</i>(<i>x</i>)sin(<span class="frac"><span class="num"><i>n</i>π<i>x</i></span><span class="den"><i>l</i></span></span>)d<i>x</i>，&nbsp; <i>B<sub>n</sub></i> = <span class="frac"><span class="num">2</span><span class="den"><i>n</i>π<i>a</i></span></span>∫<sub>0</sub><sup><i>l</i></sup> <i>ψ</i>(<i>x</i>)sin(<span class="frac"><span class="num"><i>n</i>π<i>x</i></span><span class="den"><i>l</i></span></span>)d<i>x</i>')}
          ${box('warn', '两个最易错的地方', '<p>① <i>B<sub>n</sub></i> 的分母有 <i>n</i>π<i>a</i>/<i>l</i>（来自对 <i>t</i> 求导后的系数），不是简单的 2/<i>l</i>；</p>'
            + '<p>② 只要 <i>ψ</i> ≡ 0，所有 <i>B<sub>n</sub></i> = 0，解中只剩 cos 项——这是「初始速度为 0 ⇒ 只有驻波余弦振动」的体现。</p>')}
          ${box('ex', '例 8-2　最简单的驻波（课件 2.1 例1）', '<p>求解 <i>u<sub>tt</sub></i> = <i>a</i><sup>2</sup><i>u<sub>xx</sub></i>，<i>u</i>(0,<i>t</i>) = <i>u</i>(1,<i>t</i>) = 0，<i>u</i>(<i>x</i>,0) = sin π<i>x</i>，<i>u<sub>t</sub></i>(<i>x</i>,0) = 0。</p>'
            + '<p><b>解</b>：<i>l</i> = 1。由于初始位移恰好是单个本征函数 sin π<i>x</i>（<i>n</i> = 1），由正交性只有 <i>A</i><sub>1</sub> = 1，其余系数为 0。</p>'
            + '<p>故 <b><i>u</i>(<i>x</i>,<i>t</i>) = cos(π<i>at</i>) sin(π<i>x</i>)</b>。</p>'
            + '<p><b>验算</b>：<i>u<sub>tt</sub></i> = −π<sup>2</sup><i>a</i><sup>2</sup>cos sin，<i>a</i><sup>2</sup><i>u<sub>xx</sub></i> = −π<sup>2</sup><i>a</i><sup>2</sup>cos sin ✓；边界与初始条件均满足 ✓。</p>'
            + '<p><b>物理意义</b>：这是「基频驻波」，所有点同频率振动，节点在两端。</p>')}
          ${box('ex', '例 8-3　热传导（课件 2.1 后段）', '<p>求解 <i>u<sub>t</sub></i> = <i>a</i><sup>2</sup><i>u<sub>xx</sub></i>，<i>u</i>(0,<i>t</i>) = <i>u</i>(<i>l</i>,<i>t</i>) = 0，<i>u</i>(<i>x</i>,0) = <i>U</i><sub>0</sub>（常数）。</p>'
            + '<p><b>解</b>：分离变量得 <i>X<sub>n</sub></i> = sin(<i>n</i>π<i>x</i>/<i>l</i>)，<i>T<sub>n</sub></i> = e<sup>−(<i>n</i>π<i>a</i>/<i>l</i>)²<i>t</i></sup>。</p>'
            + '<p>系数由 <i>U</i><sub>0</sub> 的正弦展开给出：<i>c<sub>n</sub></i> = <span class="frac"><span class="num">2<i>U</i><sub>0</sub></span><span class="den"><i>n</i>π</span></span>(1 − cos <i>n</i>π) = <span class="frac"><span class="num">4<i>U</i><sub>0</sub></span><span class="den"><i>n</i>π</span></span>（<i>n</i> 奇），偶数项为 0。</p>'
            + '<p>故 <i>u</i> = Σ<sub><i>n</i> 奇</sub> <span class="frac"><span class="num">4<i>U</i><sub>0</sub></span><span class="den"><i>n</i>π</span></span> e<sup>−(<i>n</i>π<i>a</i>/<i>l</i>)²<i>t</i></sup> sin(<i>n</i>π<i>x</i>/<i>l</i>)。</p>'
            + '<p><b>物理意义</b>：<i>t</i> → ∞ 时 <i>u</i> → 0，温度趋于两端温度（0），符合热传导的不可逆性。</p>')}`
        }
      ],
      summary: {
        must: ['u=XT 分离，得 X″+λX=0 与 T″+a²λT=0', 'λ_n=(nπ/l)²，X_n=sin(nπx/l)', 'A_n、B_n 由傅里叶正弦系数给出', 'B_n 含 1/(nπa/l) 因子'],
        pit: ['λ ≤ 0 的情形不讨论', 'B_n 的系数漏掉 a 或 l', '初始条件代入时机错误（应在叠加之后）'],
        method: ['四步：分离 → 本征值 → 叠加 → 定系数'],
        link: ['Laplace 方程的时间部分换成双曲函数，空间部分仍用本征函数。']
      }
    },
    {
      id: '2.2', title: '矩形域上的拉普拉斯方程', ppt: [11, 400], pptFile: '数学物理方程 第二章_数学物理方法2.pdf',
      intro: '稳态问题的分离变量：时间不再出现，但会得到指数型/双曲函数型的解。',
      goals: [
        '在矩形域上分离 Laplace 方程并解本征值问题',
        '用双曲函数与傅里叶级数写解',
        '理解为什么选 sinh 形式'
      ],
      points: [
        {
          id: 'a', title: '矩形域的分离变量', level: 'core', stars: 5, role: '主要',
          tags: ['方法', '必考'], ppt: 11,
          body: `<p>考察 ∇<sup>2</sup><i>u</i> = 0（0 &lt; <i>x</i> &lt; <i>a</i>，0 &lt; <i>y</i> &lt; <i>b</i>），边条件：<i>u</i>(0,<i>y</i>) = <i>u</i>(<i>a</i>,<i>y</i>) = 0，<i>u</i>(<i>x</i>,0) = 0，<i>u</i>(<i>x</i>,<i>b</i>) = <i>U</i><sub>0</sub>。</p>
          ${box('tip', '分离步骤', '<p>令 <i>u</i> = <i>X</i>(<i>x</i>)<i>Y</i>(<i>y</i>)，代入得 <i>X</i>″<i>Y</i> + <i>XY</i>″ = 0，即 <span class="frac"><span class="num"><i>X</i>″</span><span class="den"><i>X</i></span></span> = −<span class="frac"><span class="num"><i>Y</i>″</span><span class="den"><i>Y</i></span></span> = −<i>λ</i>。</p>'
            + '<p>得 <i>X</i>″ + <i>λX</i> = 0（<i>X</i>(0) = <i>X</i>(<i>a</i>) = 0）与 <i>Y</i>″ − <i>λY</i> = 0。</p>'
            + '<p>本征值 <i>λ<sub>n</sub></i> = (<i>n</i>π/<i>a</i>)<sup>2</sup>，<i>X<sub>n</sub></i> = sin(<i>n</i>π<i>x</i>/<i>a</i>)。</p>')}
          <p><i>Y</i> 的方程 <i>Y</i>″ = <i>λ<sub>n</sub>Y</i> 的通解为 <i>Y</i> = <i>C</i><sub>1</sub>cosh(<i>n</i>π<i>y</i>/<i>a</i>) + <i>C</i><sub>2</sub>sinh(<i>n</i>π<i>y</i>/<i>a</i>)。</p>
          ${box('warn', '为什么用 sinh 而不用指数', '<p>由 <i>u</i>(<i>x</i>,0) = 0 得 <i>C</i><sub>1</sub> = 0（cosh 0 = 1 ≠ 0），故只剩 sinh 项。用 sinh 的好处是能整齐地满足 <i>y</i> = 0 处为零的条件，且 <i>y</i> = <i>b</i> 处的条件只需一个比值。</p>')}
          ${box('ex', '例 8-4　矩形域 Laplace 方程（课件 2.2 例1）', '<p>求解上述问题。</p>'
            + '<p><b>解</b>：<i>u</i> = Σ<i>C<sub>n</sub></i>sinh(<i>n</i>π<i>y</i>/<i>a</i>)sin(<i>n</i>π<i>x</i>/<i>a</i>)。</p>'
            + '<p>由 <i>u</i>(<i>x</i>,<i>b</i>) = <i>U</i><sub>0</sub>：Σ<i>C<sub>n</sub></i>sinh(<i>n</i>π<i>b</i>/<i>a</i>)sin(<i>n</i>π<i>x</i>/<i>a</i>) = <i>U</i><sub>0</sub>。</p>'
            + '<p>把常数 <i>U</i><sub>0</sub> 展成正弦级数，系数为 <span class="frac"><span class="num">4<i>U</i><sub>0</sub></span><span class="den"><i>n</i>π</span></span>（<i>n</i> 奇），故</p>'
            + '<p><i>C<sub>n</sub></i> = <span class="frac"><span class="num">4<i>U</i><sub>0</sub></span><span class="den"><i>n</i>π sinh(<i>n</i>π<i>b</i>/<i>a</i>)</span></span>（<i>n</i> 奇），偶数项为 0。</p>'
            + '<p><b>答案</b>：<i>u</i>(<i>x</i>,<i>y</i>) = Σ<sub><i>n</i> 奇</sub> <span class="frac"><span class="num">4<i>U</i><sub>0</sub></span><span class="den"><i>n</i>π</span></span> <span class="frac"><span class="num">sinh(<i>n</i>π<i>y</i>/<i>a</i>)</span><span class="den">sinh(<i>n</i>π<i>b</i>/<i>a</i>)</span></span> sin(<span class="frac"><span class="num"><i>n</i>π<i>x</i></span><span class="den"><i>a</i></span></span>)。</p>'
            + '<p><b>验算</b>：<i>y</i> = 0 时 sinh 0 = 0 ✓；<i>y</i> = <i>b</i> 时比值为 1，得 <i>U</i><sub>0</sub> 的正弦展开 ✓；<i>x</i> = 0, <i>a</i> 时 sin = 0 ✓。</p>'
            + '<p><b>要点</b>：非齐次边界放在<b>最后一条边</b>，这样只需用一个级数；若放在 <i>y</i> = 0，则应改用 sinh(<i>n</i>π(<i>b</i>−<i>y</i>)/<i>a</i>)。</p>')}`
        }
      ],
      summary: {
        must: ['Laplace 方程分离得 X″+λX=0（本征）与 Y″−λY=0（双曲）', 'u=ΣC_n sinh(nπy/a) sin(nπx/a)', '系数由非齐次边界的正弦展开定'],
        pit: ['把双曲方程也写成振荡型（应是指数/双曲）', '忘记 sinh 比值的归一化（除以 sinh(nπb/a)）'],
        method: ['把非齐次边界放到最后一条边，其余边取零'],
        link: ['同类方法可解圆域（贝塞尔/勒让德展开），思路完全一致。']
      }
    },
    {
      id: '2.3', title: '分离变量法小结与推广', ppt: [371, 830], pptFile: '数学物理方程 第二章_数学物理方法2.pdf',
      intro: '把方法抽象成可复用的四条规则，遇到新问题照着套。',
      goals: ['总结分离变量法的适用条件', '会处理非齐次边界与非齐次方程', '知道方法失效的情形'],
      points: [
        {
          id: 'a', title: '四条规则与常见变形', level: 'key', stars: 4, role: '主要',
          tags: ['方法', '总结'], ppt: 371,
          body: `${tbl({ head: ['情形', '处理办法'], rows: [
            ['齐次方程 + 齐次边界', '直接分离变量，本征函数由边界定'],
            ['齐次方程 + 非齐次边界', '先找 <i>w</i> 满足边界（通常取线性函数），令 <i>u</i> = <i>v</i> + <i>w</i>'],
            ['非齐次方程（有源项）', '把源项按本征函数展开，再逐个求 <i>T<sub>n</sub></i>（常数变易法）'],
            ['非齐次初始条件', '直接由傅里叶系数吸收，不影响本征函数'],
            ['边界含时间（如 <i>u</i>(0,<i>t</i>) = <i>f</i>(<i>t</i>)）', '把边界值也按本征函数展开，或先做齐次化']
          ], caption: '表 8-1 分离变量法的情形与对策' })}
          ${box('warn', '三个「不能直接套」的情形', '<p>① 区域不是矩形/圆等「可分离」形状（需换坐标或数值方法）；</p>'
            + '<p>② 方程含变系数（如 <i>x</i><sup>2</sup><i>u<sub>xx</sub></i>，需用贝塞尔/勒让德方程）；</p>'
            + '<p>③ 边界条件含耦合（如 <i>u<sub>x</sub></i>(0,<i>t</i>) = <i>u</i>(0,<i>t</i>) 混合型）时，本征值问题不再是简单的 <i>λ<sub>n</sub></i> = (<i>n</i>π/<i>l</i>)<sup>2</sup>，但方法仍适用（需解超越方程）。</p>')}
          ${box('ex', '例 8-5　非齐次边界的完整流程', '<p>求解 <i>u<sub>t</sub></i> = <i>a</i><sup>2</sup><i>u<sub>xx</sub></i>，<i>u</i>(0,<i>t</i>) = 0，<i>u</i>(1,<i>t</i>) = 1，<i>u</i>(<i>x</i>,0) = 0。</p>'
            + '<p><b>解</b>：取 <i>w</i>(<i>x</i>) = <i>x</i>（满足 <i>w</i>(0)=0，<i>w</i>(1)=1，<i>w<sub>xx</sub></i> = 0），令 <i>u</i> = <i>v</i> + <i>x</i>。</p>'
            + '<p>则 <i>v<sub>t</sub></i> = <i>a</i><sup>2</sup><i>v<sub>xx</sub></i>，<i>v</i>(0,<i>t</i>) = <i>v</i>(1,<i>t</i>) = 0，<i>v</i>(<i>x</i>,0) = −<i>x</i>。</p>'
            + '<p>按例 8-3 的流程，把 −<i>x</i> 展成正弦级数：<i>c<sub>n</sub></i> = <span class="frac"><span class="num">−2(−1)<sup><i>n</i>+1</sup></span><span class="den"><i>n</i>π</span></span> = <span class="frac"><span class="num">2(−1)<sup><i>n</i></sup></span><span class="den"><i>n</i>π</span></span>，</p>'
            + '<p>故 <i>v</i> = Σ <span class="frac"><span class="num">2(−1)<sup><i>n</i></sup></span><span class="den"><i>n</i>π</span></span> e<sup>−<i>n</i>²π²<i>a</i>²<i>t</i></sup> sin(<i>n</i>π<i>x</i>)，<i>u</i> = <i>v</i> + <i>x</i>。</p>'
            + '<p><b>检验</b>：<i>t</i> → ∞ 时 <i>v</i> → 0，<i>u</i> → <i>x</i>，正是稳态解（线性温度分布）✓。</p>')}`
        }
      ],
      summary: {
        must: ['齐次边界定本征函数，初始条件定系数', '非齐次边界先齐次化', '非齐次方程按本征函数展开'],
        pit: ['齐次化后忘记修改初始条件', '对不可分离区域硬套'],
        method: ['先分类（方程是否齐次、边界是否齐次），再选对策'],
        link: ['后续课程会用贝塞尔函数、勒让德多项式处理圆域与球域，方法仍是「分离变量 + 本征展开」。']
      }
    }
  ],

  quiz: [
    { id: 'Q01', sec: '2.1', type: 'calc', diff: 2, src: '课件 2.1', ppt: 371, pptFile: '数学物理方程 第一章_数学物理方法1.2-2.pdf',
      q: '写出 <i>X</i>″ + <i>λX</i> = 0，<i>X</i>(0) = <i>X</i>(<i>l</i>) = 0 的全部本征值与对应的本征函数。',
      ans: '<i>λ<sub>n</sub></i> = (<i>n</i>π/<i>l</i>)<sup>2</sup>，<i>X<sub>n</sub></i> = sin(<i>n</i>π<i>x</i>/<i>l</i>)，<i>n</i> = 1,2,…',
      sol: '<p><i>λ</i> &gt; 0 时通解为 cos/sin 组合，由 <i>X</i>(0)=0 去掉 cos，由 <i>X</i>(<i>l</i>)=0 得 sin(√<i>λ</i><i>l</i>) = 0，故 √<i>λ</i> = <i>n</i>π/<i>l</i>。<i>λ</i> ≤ 0 只有零解。</p>' },
    { id: 'Q02', sec: '2.1', type: 'calc', diff: 3, src: '课件 2.1 例1', ppt: 637, pptFile: '数学物理方程 第一章_数学物理方法1.2-2.pdf',
      q: '求解 <i>u<sub>tt</sub></i> = <i>a</i><sup>2</sup><i>u<sub>xx</sub></i>（0&lt;<i>x</i>&lt;π），<i>u</i>(0,<i>t</i>)=<i>u</i>(π,<i>t</i>)=0，<i>u</i>(<i>x</i>,0) = sin 2<i>x</i>，<i>u<sub>t</sub></i>(<i>x</i>,0) = 0。',
      ans: '<i>u</i> = cos(2<i>at</i>) sin 2<i>x</i>',
      sol: '<p><i>l</i> = π，本征函数 sin <i>nx</i>。初始位移恰为 <i>n</i> = 2 的本征函数，故只有 <i>A</i><sub>2</sub> = 1；初始速度为 0 故所有 <i>B<sub>n</sub></i> = 0。</p>'
        + '<p>得 <i>u</i> = cos(2<i>at</i>)sin 2<i>x</i>。验算：<i>u<sub>tt</sub></i> = −4<i>a</i><sup>2</sup>cos sin，<i>a</i><sup>2</sup><i>u<sub>xx</sub></i> = −4<i>a</i><sup>2</sup>cos sin ✓。</p>' },
    { id: 'Q03', sec: '2.1', type: 'calc', diff: 3, src: '自编·系数公式', ppt: 522, pptFile: '数学物理方程 第一章_数学物理方法1.2-2.pdf',
      q: '设 <i>u<sub>tt</sub></i> = <i>a</i><sup>2</sup><i>u<sub>xx</sub></i>，<i>u</i>(0,<i>t</i>)=<i>u</i>(<i>l</i>,<i>t</i>)=0，<i>u</i>(<i>x</i>,0)=0，<i>u<sub>t</sub></i>(<i>x</i>,0) = sin(π<i>x</i>/<i>l</i>)。求 <i>u</i>。',
      ans: '<i>u</i> = (<i>l</i>/(π<i>a</i>)) sin(π<i>at</i>/<i>l</i>) sin(π<i>x</i>/<i>l</i>)',
      sol: '<p>此时所有 <i>A<sub>n</sub></i> = 0，而 <i>B<sub>n</sub></i> = <span class="frac"><span class="num">2</span><span class="den"><i>n</i>π<i>a</i></span></span>∫<sub>0</sub><sup><i>l</i></sup> sin(π<i>x</i>/<i>l</i>)sin(<i>n</i>π<i>x</i>/<i>l</i>)d<i>x</i>。</p>'
        + '<p>由正交性，积分 = (<i>l</i>/2)δ<sub><i>n</i>1</sub>，故 <i>B</i><sub>1</sub> = <span class="frac"><span class="num">2</span><span class="den">π<i>a</i></span></span>·<span class="frac"><span class="num"><i>l</i></span><span class="den">2</span></span> = <span class="frac"><span class="num"><i>l</i></span><span class="den">π<i>a</i></span></span>，其余 <i>B<sub>n</sub></i> = 0。</p>'
        + '<p>故 <i>u</i> = (<i>l</i>/(π<i>a</i>))sin(π<i>at</i>/<i>l</i>)sin(π<i>x</i>/<i>l</i>)。</p>'
        + '<p><b>验算</b>：<i>u<sub>t</sub></i>(<i>x</i>,0) = cos 0 · sin(π<i>x</i>/<i>l</i>) = sin(π<i>x</i>/<i>l</i>) ✓。</p>' },
    { id: 'Q04', sec: '2.2', type: 'calc', diff: 3, src: '课件 2.2 例1', ppt: 13, pptFile: '数学物理方程 第二章_数学物理方法2.pdf',
      q: '矩形域 Laplace 方程中，若 <i>x</i> 方向边界 <i>u</i>(0,<i>y</i>) = <i>u</i>(<i>a</i>,<i>y</i>) = 0，则 <i>Y</i>(<i>y</i>) 满足的方程与通解是什么？',
      ans: '<i>Y</i>″ − (<i>n</i>π/<i>a</i>)²<i>Y</i> = 0，<i>Y</i> = <i>C</i><sub>1</sub>cosh(<i>n</i>π<i>y</i>/<i>a</i>) + <i>C</i><sub>2</sub>sinh(<i>n</i>π<i>y</i>/<i>a</i>)',
      sol: '<p>分离后 <i>X</i>″/<i>X</i> = −<i>Y</i>″/<i>Y</i> = −<i>λ</i>，得 <i>Y</i>″ − <i>λY</i> = 0。<i>λ<sub>n</sub></i> = (<i>n</i>π/<i>a</i>)<sup>2</sup> &gt; 0，故解为双曲函数。</p>' },
    { id: 'Q05', sec: '2.3', type: 'judge', diff: 2, src: '自编·方法适用性', ppt: 371, pptFile: '数学物理方程 第二章_数学物理方法2.pdf',
      q: '判断：分离变量法要求方程与边界条件都是齐次的，否则不能使用。',
      ans: '错误',
      sol: '<p>非齐次边界可通过找 <i>w</i> 齐次化，非齐次方程可按本征函数展开，方法仍然可用。真正要求的是：<b>区域可分离 + 边界条件为齐次（或可齐次化）</b>。</p>' }
  ]
});
