// 同心导体模型的长度单位为 cm，电荷取 nC，界面仅显示电荷与归一化电势。
function models(){
  const problemLink=term=>'#problem-'+(examples.findIndex(e=>e[1].includes(term))+1);
  return `<p class="eyebrow">专项复习　 /　第一至三章</p><h1>电磁学怎样列式</h1>
  <p class="lead">先圈定场源和边界，再选积分对象。求电荷时，先区分总量与分布。</p>
  <div class="links"><a href="#shell">感应电荷演示</a><a href="#compare">四面电荷与极化</a><a href="#integrals">积分拆解</a></div>
  <section id="shell"><h2>同心球两次接地，哪一步变了？</h2>
  <p>真空中，内球 A 半径 a = 1 cm，球壳 B 的内外半径 b = 2 cm、c = 4 cm。最初 A 带 q，B 中性，外界无其他电荷。无穷远取零势。</p>
  <div class="steps">${['两者孤立','B 接地','断开 B','再接地 A'].map((s,i)=>'<button data-step="'+i+'">'+(i+1)+'　'+s+'</button>').join('')}</div>
  <div class="shell-grid"><div><svg viewBox="0 0 320 260" role="img" aria-label="同心球与壳的剖面，三个箭头分别标出内球、壳内壁与壳外壁总电荷">
    <circle cx="116" cy="126" r="105" fill="#e4dff2" stroke="#716096" stroke-width="2"/>
    <circle cx="116" cy="126" r="59" fill="white" stroke="#716096" stroke-width="2"/>
    <circle cx="116" cy="126" r="30" fill="#f8e6cc" stroke="#b07943" stroke-width="2"/>
    <circle cx="116" cy="126" r="79" fill="none" stroke="#88749f" stroke-dasharray="4 5"/>
    <g stroke="#685886" fill="none"><path d="M199 61 L223 29 H307"/><path d="M166 95 L224 83 H307"/><path d="M145 126 L224 143 H307"/></g>
    <g font-size="14" fill="#42325f"><text x="111" y="131">A</text><text x="111" y="37">B</text>
    <text x="228" y="24">外壁</text><text x="228" y="78">内壁</text><text x="228" y="138">球面</text>
    <g id="chargeLabels" font-weight="700"></g><text x="26" y="253">虚线为金属内的高斯面</text></g></svg>
    <label>初始电荷 q　<select id="charge"><option>+6</option><option>+3</option><option>−3</option><option>−6</option></select> nC</label></div>
    <div id="reason" aria-live="polite"></div></div>
  <details open><summary>为什么高斯面能定内壁，却不能直接定外壁？</summary>
    <p>金属中 E = 0，所以虚线包围的总电荷为零。若球上当前电荷为 x，内壁必为 −x。这一步对偏心空腔也成立，但偏心时一般不能再用总量除面积求局部密度。</p>
    <p>令壳外壁电荷为 y。由内到外，四段径向电场依次为 0、kx/r²、0、ky/r²。在无穷远到壳外表面、壳内表面到球面的两段真空中积分，得到</p>
    <p class="eq">Uᴮ = ky/c　　Uᴬ = Uᴮ + kx(1/a − 1/b)</p>
    <p>接地固定电势。只有本题外部没有其他场源，才由 Uᴮ = 0 推出 y = 0。若有外部带电体，接地壳外壁仍可能感应出电荷。</p>
  </details>
  <div class="links"><a href="${problemLink('两次接地')}">原题与符号解</a><a href="#k-conductor">回看静电平衡</a></div></section>
  <section id="compare"><h2>三种“感应”，分别数什么？</h2>
  <table><thead><tr><th>对象</th><th>先写约束</th><th>能得出的结论</th></tr></thead><tbody>
  <tr><td>空腔内有 q</td><td>高斯面取在金属中，包围净电荷为零。</td><td>内壁合计 −q。孤立壳总量 Q 不变，外壁合计 Q + q。</td></tr>
  <tr><td>空腔无电荷，外面放点电荷</td><td>封闭腔壁等势，腔内无源。</td><td>腔内电势处处相同，内壁每处面密度为零。外壁可以不均匀。</td></tr>
  <tr><td>介质包裹带电球</td><td>D 数自由电荷，P 的法向投影给束缚面电荷。</td><td>正球向外极化，介质内表面带负、外表面带正，来自局部电偶极子取向。</td></tr></tbody></table>
  <details><summary>两块平行导体板，四个面为什么只需两条额外条件？</summary>
  <p>两块等面积大板，忽略边缘且无外加场，从左到右四面电荷记为 q₁ 到 q₄。孤立板给 q₁+q₂ = Qₐ，q₃+q₄ = Qᵦ。每一薄面在右侧贡献 qᵢ/(2ε₀S)，左侧取相反数。</p>
  <p class="eq">A 内　q₁ − q₂ − q₃ − q₄ = 0<br>B 内　q₁ + q₂ + q₃ − q₄ = 0</p>
  <p>两式相减得相对面等量异号，相加得两外面同量。因此 q₁ = q₄ = (Qₐ+Qᵦ)/2，q₂ = −q₃ = (Qₐ−Qᵦ)/2。令两板等量异号检查，外侧电荷应消失。</p><a href="${problemLink('两块近距离')}">做四面电荷题</a></details>
  <details><summary>介质球壳为何内负外正，体内却可没有束缚电荷？</summary>
  <p>中心有自由正电荷 Q，外包均匀线性介质 a &lt; r &lt; b。先写 4πr²D = Q，再求 E = D/ε 和 P = D − ε₀E。令 K = (1−1/εᵣ)Q/(4π)，就有 Pᵣ = K/r²。</p>
  <p class="eq">ρ束 = −(1/r²) d(r²Pᵣ)/dr = 0<br>σ内 = −K/a²　　σ外 = K/b²</p>
  <p>法向取介质自身的外法向。各自乘 4πr² 后得到 −4πK 和 +4πK，恰好抵消。导体内壁的 −q 来自金属场为零，介质内表面一般只抵消一部分自由电荷。</p><a href="${problemLink('外包电介质')}">做介质球壳题</a></details></section>
  <section id="integrals"><h2>从题图到积分式</h2><p>看见对称先问两件事。它能否消去某个分量？能否让剩余分量在整个积分面或路径上等大？只满足前一条，通常还要积分。</p>
  ${integrals.map(([title,key,...steps])=>'<details><summary>'+title+'</summary><ol>'+steps.map(x=>'<li>'+x+'</li>').join('')+'</ol><a href="#k-'+key+'">回看知识与例题 →</a></details>').join('')}</section>`;
}
const integrals=[
 ['均匀圆盘轴上求场　·　为什么要再乘一个余弦？','electric',
 '半径 R，面密度 σ，场点高度 z > 0。绕轴对称只能消去横向分量，有限圆盘没有平移对称。取半径 r 的细环，dq = 2πσr dr。',
 '源元到场点距离 s = √(r²+z²)。每个源元沿轴投影再乘 z/s，所以 dE_z = 2πkσzr dr/(r²+z²)³ᐟ²。',
 '令 w = r²+z²，dw = 2r dr。上下限由 0、R 变为 z²、R²+z²。原函数为 −2πkσz/√w。',
 'E_z = σ[1−z/√(R²+z²)]/(2ε₀)。取 R 趋于无穷应回到无限薄面，远场应近似点电荷。'],
 ['非均匀带电球　·　积分上限为什么会变？','gauss',
 '半径 R，ρ(r) = ρ₀r/R。场点半径 r 固定，源积分另用 s。球对称给 4πr²E = Q内/ε₀。',
 'Q内 = ∫ 4πs²ρ(s) ds，从 0 积到 min(r,R)，得 πρ₀ min(r,R)⁴/R。',
 '球内 E = ρ₀r²/(4ε₀R)，球外 E = ρ₀R³/(4ε₀r²)。在 R 处连续。求内点势从 r 到 R 积内场，再加从 R 到无穷远的外场积分。'],
 ['有限直导线　·　毕奥–萨伐尔的角从哪里来？','biot',
 '电流沿 +x 从 −ℓ 到 +ℓ，场点 (0,a)，a > 0。有限段沿线不具平移对称，不能套无限长线结果。',
 'dl × r̂ 的大小是 a dx/√(x²+a²)，方向垂直纸面向外。B = μ₀I/(4π) ∫ a dx/(x²+a²)³ᐟ²。',
 '原函数为 x/[a√(x²+a²)]，代入 ±ℓ 得 μ₀Iℓ/[2πa√(ℓ²+a²)]。ℓ 趋于无穷回到 μ₀I/(2πa)。'],
 ['直导线旁移动矩形框　·　先积磁通再求导','faraday',
 '长直导线电流 I 恒定。单匝矩形框平行导线的一边长 ℓ，框宽 w，近边距离 a 随时间增加。选法向与原磁场同向。',
 '同一距离 r 上磁场等大，用长条 dS = ℓ dr。Φ = μ₀Iℓ/(2π) ∫ dr/r，积分从 a 到 a+w。',
 'Φ = μ₀Iℓ ln[(a+w)/a]/(2π)。令 v = da/dt，ℰ = μ₀Iℓv[1/a − 1/(a+w)]/(2π)。正号表示感应磁场补偿原磁通的减少。'],
 ['磁场限于圆柱内　·　柱外为什么还有感生电场？','induced',
 '轴向匀强 B(t) 限于半径 R 的长圆柱内。以轴为中心取半径 r 的环路，正方向按轴向右手定则。',
 '左边是完整环长 2πr 乘 E切，右边仅计算被环路包住且有磁场的面积，即 −π min(r,R)² dB/dt。',
 '柱内 E切 = −(r/2)dB/dt，柱外 E切 = −R²/(2r) dB/dt。两式在边界一致。柱外局部 B 为零，环路包围的磁通仍在变。']
];
function setShell(step){
  const q=Number($('charge').value.replace('−','-'));
  const x=step===3?q/3:q, y=step===0?q:step===3?x-q:0;
  const signed=v=>(v>0?'+':'')+v+' nC';
  $('chargeLabels').innerHTML=[y,-x,x].map((v,i)=>'<text x="228" y="'+[46,100,161][i]+'">'+signed(v)+'</text>').join('');
  document.querySelectorAll('[data-step]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.step===step)));
  $('reason').innerHTML='<h3>'+['B 的总电荷为零','B 的电势为零','B 的总电荷锁定为 −q','A 的电势为零，B 仍孤立'][step]+'</h3><p>'+
  ['A 保持 q，内壁必须有 −q。孤立壳保持中性，外壁补上 q。','大地可和 B 交换电荷。球与内壁对壳的电势贡献抵消，剩下外壁一项 ky/c，故 y = 0。','刚断开时电荷不跳变。以后 B 不能再与大地交换电荷，守住的是断开时的总电荷，不保证电势为零。','令 A 现带 x，B 内壁为 −x，外壁为 x−q。由 Uᴬ = 0 得 (x−q)/c + x(1/a−1/b) = 0。代入半径，x = q/3，接地球仍可带电。'][step]+
  '</p><p class="eq">B 合计　'+signed(y-x)+'<br>整组导体　'+signed(y)+'</p>';typeset.render($('reason'));
}
