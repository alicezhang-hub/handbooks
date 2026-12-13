/* ============================================================
   第二部分 矢量与场
   课件：矢量与场/矢量分析1、2、3.pdf（§1.1 ~ §1.8）
   ============================================================ */
KB.chapters.push({
  id: 'ch6', part: 'vector', num: '第一章', label: '第一章', title: '矢量分析与场论',
  sub: '标量场与矢量场 → 通量与散度 → 高斯定理 → 环流与旋度 → 斯托克斯定理 → 梯度 → 亥姆霍兹定理',
  desc: '这一章建立「场」的语言：用通量刻画「源」，用环流刻画「旋」，用梯度刻画「变化最快的方向」。三条微分运算（grad、div、curl）与三条积分定理（高斯、斯托克斯）是数学物理方法的语法基础，后面的方程推导全靠它。',
  glyph: '矢',
  ppt: { f: '矢量与场_矢量分析1.pdf', pages: 41 },
  lede: '一句话概括本章：<b>梯度是「标量场的变化率」，散度是「矢量场的源密度」，旋度是「矢量场的涡旋密度」</b>；而<b>高斯定理把曲面积分换成体积分，斯托克斯定理把曲线积分换成曲面积分</b>。所有公式都用 <i>∇</i>（哈密顿算子）写，最省记忆。',
  map: [
    { t: '场与矢量运算', s: '1.1', p: 20, kids: ['标量场/矢量场', '点积与叉积', '混合积', '坐标分量运算'] },
    { t: '通量与散度', s: '1.2', p: 385, kids: ['通量 Φ=∬A·dS', '散度 div A = ∇·A', 'div r = 3', 'div(r/r³)=0'] },
    { t: '高斯定理', s: '1.3', p: 20, kids: ['∬_S A·dS = ∭_V ∇·A dV', '散度定理', '点电荷通量 4πq'] },
    { t: '环流与旋度', s: '1.4', p: 227, kids: ['环流 ∮A·dl', '旋度 curl A = ∇×A', 'curl r = 0', '旋度与涡旋'] },
    { t: '斯托克斯定理', s: '1.5', p: 518, kids: ['∮_C A·dl = ∬_S (∇×A)·dS', '环量面密度'] },
    { t: '梯度与方向导数', s: '1.6', p: 20, kids: ['方向导数 ∂u/∂l', 'grad u = ∇u', '梯度的性质', '等值面'] },
    { t: '亥姆霍兹定理', s: '1.7', p: 294, kids: ['无旋场 ⇔ 有势', '无源场 ⇔ 有矢势', '场的唯一性'] }
  ],
  sections: [
    {
      id: '1.1', title: '标量场、矢量场与矢量运算', ppt: [20, 380], pptFile: '矢量与场_矢量分析1.pdf',
      intro: '先明确研究对象：场是「空间每点对应一个量」的映射；再复习矢量的三种乘积。',
      goals: ['区分标量场与矢量场', '熟练计算点积、叉积、混合积', '会用坐标分量做矢量运算'],
      points: [
        {
          id: 'a', title: '场与三种矢量乘法', level: 'core', stars: 4, role: '主要',
          tags: ['定义', '公式'], ppt: 20,
          body: `<p><b>标量场</b>：空间每点对应一个数，如温度 <i>T</i>(<i>M</i>)、电位 <i>φ</i>(<i>M</i>)；<b>矢量场</b>：每点对应一个矢量，如流速 <b>v</b>(<i>M</i>)、电场 <b>E</b>(<i>M</i>)。</p>
          ${fm('<b>A</b>·<b>B</b> = |<b>A</b>||<b>B</b>|cos <i>θ</i> = <i>A<sub>x</sub>B<sub>x</sub></i> + <i>A<sub>y</sub>B<sub>y</sub></i> + <i>A<sub>z</sub>B<sub>z</sub></i>')}
          ${fm('<b>A</b>×<b>B</b> = |<b>A</b>||<b>B</b>|sin <i>θ</i> · <b>e</b><sub><i>n</i></sub>（右手系）')}
          ${fm('[<b>A</b> <b>B</b> <b>C</b>] = <b>A</b>·(<b>B</b>×<b>C</b>) = 以三矢量为棱的平行六面体体积')}
          ${box('tip', '几何意义速记', '<p><b>A</b>·<b>B</b> = 0 ⇔ 垂直；<b>A</b>×<b>B</b> = <b>0</b> ⇔ 平行；[<b>A</b> <b>B</b> <b>C</b>] = 0 ⇔ 共面。</p>'
            + '<p>叉积的坐标计算用行列式：<b>A</b>×<b>B</b> = |<b>e</b><sub><i>x</i></sub> <b>e</b><sub><i>y</i></sub> <b>e</b><sub><i>z</i></sub>; <i>A<sub>x</sub> A<sub>y</sub> A<sub>z</sub></i>; <i>B<sub>x</sub> B<sub>y</sub> B<sub>z</sub></i>|。</p>')}
          ${box('ex', '例 6-1　叉积与面积', '<p>设 <b>A</b> = (1, 2, 3)，<b>B</b> = (4, 5, 6)，求 <b>A</b>×<b>B</b> 与由二者张成的平行四边形面积。</p>'
            + '<p><b>解</b>：<b>A</b>×<b>B</b> = (2·6 − 3·5, 3·4 − 1·6, 1·5 − 2·4) = (−3, 6, −3)。</p>'
            + '<p>面积 = |<b>A</b>×<b>B</b>| = √(9+36+9) = 3√6 ≈ 7.348。</p>')}`
        }
      ],
      summary: {
        must: ['点积为标量、叉积为矢量、混合积为体积', 'A·B = 0 ⇔ 垂直，A×B = 0 ⇔ 平行'],
        pit: ['叉积方向搞反（右手系）', '把点积与叉积的几何意义混用'],
        method: ['叉积用行列式展开；面积/体积用叉积/混合积的模'],
        link: ['下一节用面积分定义通量，这是散度的来源。']
      }
    },
    {
      id: '1.2', title: '通量与散度', ppt: [385, 650], pptFile: '矢量与场_矢量分析1.pdf',
      intro: '通量度量「穿过曲面的量」，散度是「单位体积的通量源密度」。',
      goals: ['写出通量的定义与计算', '写出散度的定义与直角坐标表达式', '会算常见场的散度'],
      points: [
        {
          id: 'a', title: '通量与散度', level: 'core', stars: 5, role: '主要',
          tags: ['定义', '公式', '必考'], ppt: 385,
          body: `${fm('Φ = ∬<sub><i>S</i></sub> <b>A</b>·d<b>S</b> = ∬<sub><i>S</i></sub> <b>A</b>·<b>e</b><sub><i>n</i></sub> d<i>S</i>')}
          ${box('def', '散度', '<p>div <b>A</b> = lim<sub>Δ<i>V</i>→0</sub> <span class="frac"><span class="num">∬<sub><i>S</i></sub> <b>A</b>·d<b>S</b></span><span class="den">Δ<i>V</i></span></span>，即「单位体积的通量」，记作 ∇·<b>A</b>。</p>')}
          ${fm('div <b>A</b> = <span class="frac"><span class="num">∂<i>A<sub>x</sub></i></span><span class="den">∂<i>x</i></span></span> + <span class="frac"><span class="num">∂<i>A<sub>y</sub></i></span><span class="den">∂<i>y</i></span></span> + <span class="frac"><span class="num">∂<i>A<sub>z</sub></i></span><span class="den">∂<i>z</i></span></span>')}
          ${box('tip', '物理意义', '<p>div <b>A</b> &gt; 0：该点是「源」；&lt; 0：是「汇」；= 0：无源（如不可压缩流体的速度场）。</p>')}
          ${box('ex', '例 6-2　几个必须记住的散度', '<p>(1) <b>A</b> = <b>r</b> = (<i>x</i>,<i>y</i>,<i>z</i>)，求 div <b>r</b>；(2) <b>E</b> = <b>r</b>/<i>r</i><sup>3</sup>，求 div <b>E</b>（<i>r</i> ≠ 0）。</p>'
            + '<p><b>解</b>：(1) div <b>r</b> = 1 + 1 + 1 = <b>3</b>。</p>'
            + '<p>(2) <b>E</b> = (<i>x</i>,<i>y</i>,<i>z</i>)/<i>r</i><sup>3</sup>，<i>r</i> = √(<i>x</i><sup>2</sup>+<i>y</i><sup>2</sup>+<i>z</i><sup>2</sup>)。</p>'
            + '<p>∂<i>E<sub>x</sub></i>/∂<i>x</i> = 1/<i>r</i><sup>3</sup> − 3<i>x</i><sup>2</sup>/<i>r</i><sup>5</sup>，三项相加得 div <b>E</b> = 3/<i>r</i><sup>3</sup> − 3<i>r</i><sup>2</sup>/<i>r</i><sup>5</sup> = <b>0</b>（<i>r</i> ≠ 0）。</p>'
            + '<p><b>注意</b>：在原点处 <b>E</b> 无定义，div <b>E</b> 有 δ 函数型的「点源」；这正是高斯定理要处理的情形。</p>')}`
        }
      ],
      summary: {
        must: ['通量 Φ = ∬A·dS', 'div A = ∂A_x/∂x + ∂A_y/∂y + ∂A_z/∂z', 'div r = 3', 'div(r/r³) = 0 (r≠0)'],
        pit: ['忘记 dS 有方向（外法线）', '把 div 当成对矢量求导的标量（它是标量结果）'],
        method: ['直接按分量求偏导相加；含 r 的场先写成 x,y,z 再求'],
        link: ['下一节把「曲面通量」与「体积分」用高斯定理联系起来。']
      }
    },
    {
      id: '1.3', title: '高斯定理（散度定理）', ppt: [20, 226], pptFile: '矢量与场_矢量分析2.pdf',
      intro: '高斯定理把闭曲面的通量换成体积内的散度积分——这是「场」的宏观与微观之间的桥梁。',
      goals: ['叙述高斯定理及其条件', '会用高斯定理由通量求散度、由散度求通量'],
      points: [
        {
          id: 'a', title: '定理与用法', level: 'core', stars: 5, role: '主要',
          tags: ['定理', '必考'], ppt: 20,
          body: `${box('thm', '高斯定理', '<p>若 <b>A</b> 在闭曲面 <i>S</i> 所围区域 <i>V</i> 内有连续一阶偏导，则</p>'
            + '<p>∬<sub><i>S</i></sub> <b>A</b>·d<b>S</b> = ∭<sub><i>V</i></sub> div <b>A</b> d<i>V</i>（<i>S</i> 取外法线方向）。</p>')}
          ${box('ex', '例 6-3　球面的通量（课件 1-4 例3）', '<p>计算 <b>A</b> = <b>r</b> 通过球心在原点、半径 <i>a</i> 的球面的通量。</p>'
            + '<p><b>解</b>：div <b>r</b> = 3，故通量 = ∭3d<i>V</i> = 3·<span class="frac"><span class="num">4</span><span class="den">3</span></span>π<i>a</i><sup>3</sup> = <b>4π<i>a</i><sup>3</sup></b>。</p>'
            + '<p><b>验算</b>：<b>r</b>·<b>e</b><sub><i>n</i></sub> = <i>a</i>（球面上），通量 = <i>a</i>·4π<i>a</i><sup>2</sup> = 4π<i>a</i><sup>3</sup> ✓。</p>')}
          ${box('ex', '例 6-4　点电荷的通量', '<p><b>D</b> = <i>q</i><b>r</b>/(4π<i>r</i><sup>3</sup>)，求通过任意包围原点的闭曲面的通量。</p>'
            + '<p><b>解</b>：div <b>D</b> = 0（<i>r</i>≠0），但原点有奇点，不能直接用高斯定理对整个体积积分。改取小球面 <i>r</i> = <i>ε</i>：<b>D</b>·<b>e</b><sub><i>n</i></sub> = <i>q</i>/(4π<i>ε</i><sup>2</sup>)，通量 = <i>q</i>/(4π<i>ε</i><sup>2</sup>)·4π<i>ε</i><sup>2</sup> = <b><i>q</i></b>。</p>'
            + '<p>由高斯定理的推广（挖去奇点），通过任意包围原点的闭曲面通量都是 <i>q</i>。</p>')}`
        }
      ],
      summary: {
        must: ['∬_S A·dS = ∭_V div A dV', 'S 取外法线'],
        pit: ['闭合曲面方向取错（应外法线）', '场在内部有奇点时直接套用'],
        method: ['通量难算 → 用散度体积分；散度难算 → 用通量'],
        link: ['与斯托克斯定理一起，构成本章的两大积分定理。']
      }
    },
    {
      id: '1.4', title: '环流量与旋度', ppt: [227, 520], pptFile: '矢量与场_矢量分析2.pdf',
      intro: '环流量度量「沿闭合路径的旋转趋势」，旋度是「单位面积的环量密度」。',
      goals: ['写出环流与旋度的定义', '掌握旋度在直角坐标下的行列式算法', '会判断场是否无旋'],
      points: [
        {
          id: 'a', title: '环流与旋度', level: 'core', stars: 5, role: '主要',
          tags: ['定义', '公式', '必考'], ppt: 227,
          body: `${fm('环流 Γ = ∮<sub><i>C</i></sub> <b>A</b>·d<b>l</b>，&nbsp; (curl <b>A</b>)<sub><i>n</i></sub> = lim<sub>Δ<i>S</i>→0</sub> <span class="frac"><span class="num">∮<sub><i>C</i></sub> <b>A</b>·d<b>l</b></span><span class="den">Δ<i>S</i></span></span>')}
          ${fm('curl <b>A</b> = ∇×<b>A</b> = |<b>e</b><sub><i>x</i></sub> <b>e</b><sub><i>y</i></sub> <b>e</b><sub><i>z</i></sub>; <span class="frac"><span class="num">∂</span><span class="den">∂<i>x</i></span></span> <span class="frac"><span class="num">∂</span><span class="den">∂<i>y</i></span></span> <span class="frac"><span class="num">∂</span><span class="den">∂<i>z</i></span></span>; <i>A<sub>x</sub> A<sub>y</sub> A<sub>z</sub></i>|')}
          <p>即 curl <b>A</b> = (<span class="frac"><span class="num">∂<i>A<sub>z</sub></i></span><span class="den">∂<i>y</i></span></span> − <span class="frac"><span class="num">∂<i>A<sub>y</sub></i></span><span class="den">∂<i>z</i></span></span>)<b>e</b><sub><i>x</i></sub> + (<span class="frac"><span class="num">∂<i>A<sub>x</sub></i></span><span class="den">∂<i>z</i></span></span> − <span class="frac"><span class="num">∂<i>A<sub>z</sub></i></span><span class="den">∂<i>x</i></span></span>)<b>e</b><sub><i>y</i></sub> + (<span class="frac"><span class="num">∂<i>A<sub>y</sub></i></span><span class="den">∂<i>x</i></span></span> − <span class="frac"><span class="num">∂<i>A<sub>x</sub></i></span><span class="den">∂<i>y</i></span></span>)<b>e</b><sub><i>z</i></sub>。</p>
          ${box('tip', '物理意义', '<p>curl <b>A</b> ≠ 0：场有「涡旋」（如旋转流体、磁场）；curl <b>A</b> = <b>0</b>：<b>无旋场</b>（保守场），此时可引入势函数。</p>')}
          ${box('ex', '例 6-5　求旋度（课件 1-5 例4）', '<p>求 <b>A</b> = (<i>y</i> − <i>z</i>)<b>e</b><sub><i>x</i></sub> + (<i>z</i> − <i>x</i>)<b>e</b><sub><i>y</i></sub> + (<i>x</i> − <i>y</i>)<b>e</b><sub><i>z</i></sub> 的旋度。</p>'
            + '<p><b>解</b>：(curl <b>A</b>)<sub><i>x</i></sub> = ∂<i>A<sub>z</sub></i>/∂<i>y</i> − ∂<i>A<sub>y</sub></i>/∂<i>z</i> = (−1) − (1) = −2。</p>'
            + '<p>同理两个分量也都是 −2，故 curl <b>A</b> = −2(<b>e</b><sub><i>x</i></sub> + <b>e</b><sub><i>y</i></b> + <b>e</b><sub><i>z</i></sub>)。</p>'
            + '<p><b>要点</b>：三项都是常数，说明该场「均匀旋转」。</p>')}
          ${box('ex', '例 6-6　无旋场与有势场', '<p>证明 <b>A</b> = <i>y</i><b>e</b><sub><i>x</i></sub> + <i>x</i><b>e</b><sub><i>y</i></sub> 无旋，并求其势函数。</p>'
            + '<p><b>解</b>：curl <b>A</b> 的三个分量：∂<i>A<sub>z</sub></i>/∂<i>y</i> − ∂<i>A<sub>y</sub></i>/∂<i>z</i> = 0；∂<i>A<sub>x</sub></i>/∂<i>z</i> − ∂<i>A<sub>z</sub></i>/∂<i>x</i> = 0；∂<i>A<sub>y</sub></i>/∂<i>x</i> − ∂<i>A<sub>x</sub></i>/∂<i>y</i> = 1 − 1 = 0。故无旋。</p>'
            + '<p>由 <b>A</b> = ∇<i>u</i>：∂<i>u</i>/∂<i>x</i> = <i>y</i> ⟹ <i>u</i> = <i>xy</i> + <i>f</i>(<i>y</i>,<i>z</i>)；∂<i>u</i>/∂<i>y</i> = <i>x</i> 一致；∂<i>u</i>/∂<i>z</i> = 0。故 <i>u</i> = <b><i>xy</i> + <i>C</i></b>。</p>')}`
        }
      ],
      summary: {
        must: ['环流 Γ = ∮A·dl', 'curl A 用行列式算', 'curl r = 0；无旋场 ⇔ 有势'],
        pit: ['行列式展开时符号错（第二项为负）', '把旋度当标量'],
        method: ['按行列式逐分量展开；判断无旋看三个分量是否全为 0'],
        link: ['下一节斯托克斯定理把环流与旋度的面积分联系起来。']
      }
    },
    {
      id: '1.5', title: '斯托克斯定理', ppt: [518, 860], pptFile: '矢量与场_矢量分析2.pdf',
      intro: '斯托克斯定理是「环流」版的格林公式：把沿闭曲线的积分换成沿所张曲面的旋度积分。',
      goals: ['叙述斯托克斯定理', '会用定理在曲线积分与曲面积分之间转换'],
      points: [
        {
          id: 'a', title: '定理与典型用法', level: 'core', stars: 5, role: '主要',
          tags: ['定理', '必考'], ppt: 518,
          body: `${box('thm', '斯托克斯定理', '<p>若 <b>A</b> 在曲面 <i>S</i>（含边界 <i>C</i>）上有连续一阶偏导，则</p>'
            + '<p>∮<sub><i>C</i></sub> <b>A</b>·d<b>l</b> = ∬<sub><i>S</i></sub> (curl <b>A</b>)·d<b>S</b>，</p>'
            + '<p>其中 <i>C</i> 的方向与 <i>S</i> 的法线方向成右手系。</p>')}
          ${box('ex', '例 6-7　用斯托克斯定理算环流', '<p>计算 ∮<sub><i>C</i></sub> <b>A</b>·d<b>l</b>，<b>A</b> = −<i>y</i><b>e</b><sub><i>x</i></sub> + <i>x</i><b>e</b><sub><i>y</i></sub>，<i>C</i> 为 <i>x</i><sup>2</sup>+<i>y</i><sup>2</sup> = 1，<i>z</i> = 0 的圆（逆时针）。</p>'
            + '<p><b>解</b>：curl <b>A</b> = (0, 0, ∂<i>A<sub>y</sub></i>/∂<i>x</i> − ∂<i>A<sub>x</sub></i>/∂<i>y</i>) = (0,0,2)。</p>'
            + '<p>取平面圆盘 <i>S</i>（法线 +<b>e</b><sub><i>z</i></sub>），∬2d<i>S</i> = 2π。</p>'
            + '<p><b>验算</b>：直接参数化 <b>A</b>·d<b>l</b> = (−sin<i>θ</i>, cos<i>θ</i>)·(−sin<i>θ</i>, cos<i>θ</i>)d<i>θ</i> = d<i>θ</i>，积分得 2π ✓。</p>')}`
        }
      ],
      summary: {
        must: ['∮_C A·dl = ∬_S (∇×A)·dS', 'C 与 S 法线成右手系'],
        pit: ['方向不匹配（右手系）', '曲面选得不便计算'],
        method: ['环流难算 → 用旋度的面积分；反之亦然'],
        link: ['梯度、散度、旋度 + 高斯、斯托克斯，就构成亥姆霍兹定理的全部素材。']
      }
    },
    {
      id: '1.6', title: '方向导数与梯度', ppt: [20, 296], pptFile: '矢量与场_矢量分析3数学物理方法1.pdf',
      intro: '梯度回答一个问题：沿哪个方向，标量场增加得最快？',
      goals: ['计算方向导数', '写出梯度的定义与坐标表达式', '理解梯度垂直于等值面'],
      points: [
        {
          id: 'a', title: '方向导数与梯度', level: 'core', stars: 5, role: '主要',
          tags: ['定义', '公式', '必考'], ppt: 20,
          body: `${fm('<span class="frac"><span class="num">∂<i>u</i></span><span class="den">∂<i>l</i></span></span> = <span class="frac"><span class="num">∂<i>u</i></span><span class="den">∂<i>x</i></span></span>cos <i>α</i> + <span class="frac"><span class="num">∂<i>u</i></span><span class="den">∂<i>y</i></span></span>cos <i>β</i> + <span class="frac"><span class="num">∂<i>u</i></span><span class="den">∂<i>z</i></span></span>cos <i>γ</i>')}
          ${fm('grad <i>u</i> = ∇<i>u</i> = <span class="frac"><span class="num">∂<i>u</i></span><span class="den">∂<i>x</i></span></span><b>e</b><sub><i>x</i></sub> + <span class="frac"><span class="num">∂<i>u</i></span><span class="den">∂<i>y</i></span></span><b>e</b><sub><i>y</i></sub> + <span class="frac"><span class="num">∂<i>u</i></span><span class="den">∂<i>z</i></span></span><b>e</b><sub><i>z</i></sub>')}
          ${box('tip', '三条性质', '<p>① ∇<i>u</i> 指向 <i>u</i> 增加最快的方向；② |∇<i>u</i>| 等于最大变化率；③ ∇<i>u</i> 垂直于等值面 <i>u</i> = <i>C</i>，且 <span class="frac"><span class="num">∂<i>u</i></span><span class="den">∂<i>l</i></span></span> = ∇<i>u</i>·<b>e</b><sub><i>l</i></sub>。</p>')}
          ${box('ex', '例 6-8　方向导数（课件 1-7 例1）', '<p>求 <i>u</i> = <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> + <i>z</i><sup>2</sup> 在点 <i>M</i>(1, 1, 1) 处沿 <b>l</b> = (1, 1, 1) 方向的方向导数。</p>'
            + '<p><b>解</b>：∇<i>u</i> = (2<i>x</i>, 2<i>y</i>, 2<i>z</i>)，在 <i>M</i> 处为 (2,2,2)。</p>'
            + '<p><b>e</b><sub><i>l</i></sub> = (1,1,1)/√3，故 <span class="frac"><span class="num">∂<i>u</i></span><span class="den">∂<i>l</i></span></span> = (2+2+2)/√3 = <b>2√3 ≈ 3.464</b>。</p>'
            + '<p><b>对照</b>：沿径向 <b>e</b><sub><i>r</i></sub> = (1,1,1)/√3 恰是 <i>u</i> 增加最快的方向（因 <i>u</i> = <i>r</i><sup>2</sup>），|∇<i>u</i>| = 2√3 ✓ 一致。</p>')}`
        }
      ],
      summary: {
        must: ['∂u/∂l = ∇u·e_l', 'grad u = (u_x, u_y, u_z)', '梯度垂直等值面、指向增加最快方向'],
        pit: ['方向向量忘记单位化', '把梯度当标量'],
        method: ['先算 ∇u 在点的值，再与单位方向点积'],
        link: ['无旋场必可写成梯度（势场），这正是下一节亥姆霍兹定理的内容。']
      }
    },
    {
      id: '1.7', title: '亥姆霍兹定理与算子恒等式', ppt: [294, 370], pptFile: '矢量与场_矢量分析3数学物理方法1.pdf',
      intro: '亥姆霍兹定理说：一个矢量场由它的散度和旋度（加边界条件）唯一确定。这是整个电磁场与流体理论的基石。',
      goals: ['说出亥姆霍兹定理的内容', '记住 ∇×(∇u) = 0 与 ∇·(∇×A) = 0', '理解无旋⇒有势、无源⇒有矢势'],
      points: [
        {
          id: 'a', title: '亥姆霍兹定理', level: 'key', stars: 4, role: '主要',
          tags: ['定理', '理解'], ppt: 331,
          body: `${box('thm', '亥姆霍兹定理', '<p>在有限区域 <i>V</i> 内，一个矢量场 <b>A</b> 由它的<b>散度</b>、<b>旋度</b>以及边界上的法向分量唯一确定：</p>'
            + '<p><b>A</b> = −∇<i>φ</i> + ∇×<b>C</b>（无旋部分 + 无源部分）。</p>')}
          ${box('thm', '两个恒等式（必背）', '<p>∇×(∇<i>u</i>) = <b>0</b>（梯度场无旋）；&nbsp; ∇·(∇×<b>A</b>) = <b>0</b>（旋度场无源）。</p>'
            + '<p>反之（在单连通区域内）也成立：无旋 ⇒ 是某个标量场的梯度；无源 ⇒ 是某个矢量场的旋度。</p>')}
          ${tbl({ head: ['场的类型', '条件', '结论', '例子'], rows: [
            ['无旋场（保守场）', '∇×<b>A</b> = 0', '<b>A</b> = ∇<i>u</i>，有标量势', '静电场'],
            ['无源场（管形场）', '∇·<b>A</b> = 0', '<b>A</b> = ∇×<b>C</b>，有矢量势', '稳恒磁场'],
            ['调和场', '∇·<b>A</b> = 0 且 ∇×<b>A</b> = 0', '<b>A</b> = ∇<i>u</i>，<i>u</i> 调和', '无源区域静电场']
          ], caption: '表 6-1 三类特殊场' })}
          ${box('ex', '例 6-9　验证恒等式', '<p>设 <i>u</i> = <i>x</i><sup>2</sup><i>y</i> + <i>yz</i><sup>2</sup>，验证 ∇×(∇<i>u</i>) = <b>0</b>。</p>'
            + '<p><b>解</b>：∇<i>u</i> = (2<i>xy</i>, <i>x</i><sup>2</sup>+<i>z</i><sup>2</sup>, 2<i>yz</i>)。</p>'
            + '<p>(curl ∇<i>u</i>)<sub><i>x</i></sub> = ∂(2<i>yz</i>)/∂<i>y</i> − ∂(<i>x</i><sup>2</sup>+<i>z</i><sup>2</sup>)/∂<i>z</i> = 2<i>z</i> − 2<i>z</i> = 0。</p>'
            + '<p>同理另两个分量也为 0，故 ∇×(∇<i>u</i>) = <b>0</b> ✓。</p>'
            + '<p><b>要点</b>：这是「二阶偏导连续 ⇒ 混合偏导相等」的直接推论。</p>')}`
        }
      ],
      summary: {
        must: ['场由散度 + 旋度 + 边界条件唯一确定', '∇×(∇u)=0，∇·(∇×A)=0', '无旋 ⇔ 有势；无源 ⇔ 有矢势'],
        pit: ['认为只需散度即可确定场（还要旋度和边界）', '把两个恒等式方向记反'],
        method: ['证明无旋：算 curl；证明无源：算 div；求势：积分再定常数'],
        link: ['下一板块的数学物理方程，就是用散度/旋度/梯度把物理定律写成偏微分方程。']
      }
    }
  ],

  quiz: [
    { id: 'Q01', sec: '1.1', type: 'calc', diff: 1, src: '自编·矢量运算', ppt: 96, pptFile: '矢量与场_矢量分析1.pdf',
      q: '设 <b>A</b> = (2, −1, 3)，<b>B</b> = (1, 4, −2)，求 <b>A</b>·<b>B</b> 与 <b>A</b>×<b>B</b>。',
      ans: '<b>A</b>·<b>B</b> = −8；<b>A</b>×<b>B</b> = (−10, 7, 9)',
      sol: '<p>点积：2·1 + (−1)·4 + 3·(−2) = 2 − 4 − 6 = −8。</p>'
        + '<p>叉积：(−1·(−2) − 3·4, 3·1 − 2·(−2), 2·4 − (−1)·1) = (2−12, 3+4, 8+1) = (−10, 7, 9)。</p>' },
    { id: 'Q02', sec: '1.2', type: 'calc', diff: 2, src: '课件 1-3 例7', ppt: 546, pptFile: '矢量与场_矢量分析1.pdf',
      q: '求位置矢量 <b>r</b> = <i>x</i><b>e</b><sub><i>x</i></sub> + <i>y</i><b>e</b><sub><i>y</i></sub> + <i>z</i><b>e</b><sub><i>z</i></sub> 的散度。',
      ans: 'div <b>r</b> = 3',
      sol: '<p>div <b>r</b> = ∂<i>x</i>/∂<i>x</i> + ∂<i>y</i>/∂<i>y</i> + ∂<i>z</i>/∂<i>z</i> = 1+1+1 = 3。</p>' },
    { id: 'Q03', sec: '1.2', type: 'calc', diff: 3, src: '课件 1-3 例9', ppt: 594, pptFile: '矢量与场_矢量分析1.pdf',
      q: '求 <b>E</b> = <b>r</b>/<i>r</i><sup>3</sup> 的散度（<i>r</i> ≠ 0）。',
      ans: 'div <b>E</b> = 0',
      sol: '<p>∂/∂<i>x</i>[<i>x</i>/<i>r</i><sup>3</sup>] = 1/<i>r</i><sup>3</sup> − 3<i>x</i><sup>2</sup>/<i>r</i><sup>5</sup>，三项相加：3/<i>r</i><sup>3</sup> − 3<i>r</i><sup>2</sup>/<i>r</i><sup>5</sup> = 0。</p>' },
    { id: 'Q04', sec: '1.3', type: 'calc', diff: 3, src: '课件 1-4 例3', ppt: 185, pptFile: '矢量与场_矢量分析2.pdf',
      q: '用高斯定理计算 <b>A</b> = <b>r</b> 通过球心在原点、半径 <i>a</i> 的球面的通量。',
      ans: '4π<i>a</i><sup>3</sup>',
      sol: '<p>div <b>r</b> = 3，通量 = ∭3d<i>V</i> = 3·(4/3)π<i>a</i><sup>3</sup> = 4π<i>a</i><sup>3</sup>。</p>' },
    { id: 'Q05', sec: '1.4', type: 'calc', diff: 2, src: '课件 1-5 例4', ppt: 441, pptFile: '矢量与场_矢量分析2.pdf',
      q: '求 <b>A</b> = (<i>y</i>−<i>z</i>)<b>e</b><sub><i>x</i></sub> + (<i>z</i>−<i>x</i>)<b>e</b><sub><i>y</i></sub> + (<i>x</i>−<i>y</i>)<b>e</b><sub><i>z</i></sub> 的旋度。',
      ans: '−2(<b>e</b><sub><i>x</i></sub> + <b>e</b><sub><i>y</i></sub> + <b>e</b><sub><i>z</i></sub>)',
      sol: '<p>(curl <b>A</b>)<sub><i>x</i></sub> = ∂<i>A<sub>z</sub></i>/∂<i>y</i> − ∂<i>A<sub>y</sub></i>/∂<i>z</i> = (−1) − (1) = −2；由对称性另两个分量也都是 −2。</p>' },
    { id: 'Q06', sec: '1.4', type: 'judge', diff: 2, src: '自编·无旋场', ppt: 499, pptFile: '矢量与场_矢量分析2.pdf',
      q: '判断：若矢量场 <b>A</b> 在单连通区域内处处无旋（∇×<b>A</b> = <b>0</b>），则存在标量函数 <i>u</i> 使 <b>A</b> = ∇<i>u</i>。',
      ans: '正确',
      sol: '<p>这正是「无旋场必有势」的结论（亥姆霍兹定理的无旋情形）。在单连通区域内，环流恒为零，故线积分与路径无关，可定义势函数。</p>' },
    { id: 'Q07', sec: '1.5', type: 'calc', diff: 3, src: '课件 1-6 例8', ppt: 632, pptFile: '矢量与场_矢量分析2.pdf',
      q: '用斯托克斯定理计算 ∮<sub><i>C</i></sub> <b>A</b>·d<b>l</b>，<b>A</b> = −<i>y</i><b>e</b><sub><i>x</i></sub> + <i>x</i><b>e</b><sub><i>y</i></sub>，<i>C</i> 为 <i>x</i><sup>2</sup>+<i>y</i><sup>2</sup>=1，<i>z</i>=0 的逆时针圆。',
      ans: '2π',
      sol: '<p>curl <b>A</b> = (0,0,2)，取圆盘 <i>S</i> 法向 +<b>e</b><sub><i>z</i></sub>，∬2d<i>S</i> = 2·π = 2π。</p>' },
    { id: 'Q08', sec: '1.6', type: 'calc', diff: 2, src: '课件 1-7 例1', ppt: 79, pptFile: '矢量与场_矢量分析3数学物理方法1.pdf',
      q: '求 <i>u</i> = <i>x</i><sup>2</sup>+<i>y</i><sup>2</sup>+<i>z</i><sup>2</sup> 在 <i>M</i>(1,1,1) 处沿 <b>l</b> = (1,1,1) 方向的方向导数。',
      ans: '2√3 ≈ 3.464',
      sol: '<p>∇<i>u</i> = (2<i>x</i>,2<i>y</i>,2<i>z</i>)，在 <i>M</i> 为 (2,2,2)；单位方向 (1,1,1)/√3；点积 = 6/√3 = 2√3。</p>' },
    { id: 'Q09', sec: '1.6', type: 'calc', diff: 3, src: '课件 1-7 例3', ppt: 268, pptFile: '矢量与场_矢量分析3数学物理方法1.pdf',
      q: '求 <i>u</i> = <i>xyz</i> 在点 (1, 2, 3) 处的梯度，以及沿方向 (2, 1, 2) 的方向导数。',
      ans: '∇<i>u</i> = (6, 3, 2)；方向导数 = 19/3',
      sol: '<p>∇<i>u</i> = (<i>yz</i>, <i>xz</i>, <i>xy</i>)，在 (1,2,3) 为 (6,3,2)。</p>'
        + '<p>方向单位向量 (2,1,2)/3，方向导数 = (12+3+4)/3 = 19/3 ≈ 6.333。</p>' },
    { id: 'Q10', sec: '1.7', type: 'judge', diff: 3, src: '自编·亥姆霍兹', ppt: 331, pptFile: '矢量与场_矢量分析3数学物理方法1.pdf',
      q: '判断：若一个矢量场在区域内无源（∇·<b>A</b> = 0）且无旋（∇×<b>A</b> = <b>0</b>），则该场必为常矢量。',
      ans: '错误',
      sol: '<p>无源无旋只说明 <b>A</b> = ∇<i>u</i> 且 <i>u</i> 满足拉普拉斯方程 ∇<sup>2</sup><i>u</i> = 0，<i>u</i> 有无穷多个解。</p>'
        + '<p>反例：<i>u</i> = <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup>，则 <b>A</b> = ∇<i>u</i> = (2<i>x</i>, −2<i>y</i>, 0)。</p>'
        + '<p>div <b>A</b> = 2 − 2 = 0 ✓；curl <b>A</b> = (0,0,0) ✓（梯度场必无旋）。但 <b>A</b> 显然不是常矢量。</p>'
        + '<p><b>结论</b>：要唯一确定场，还需要边界条件——这正是亥姆霍兹定理中「加边界条件」的意义。</p>' }
  ]
});
