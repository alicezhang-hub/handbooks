const num=n=>String(n).padStart(2,'0');
const short=['静电场','稳恒磁场','变化场','振动','波动','干涉','衍射','偏振'];
const units=['电磁学','振动与波动','波动光学'];
const groupOf=i=>i<3?0:i<5?1:2;
function navigation(){
 return '<div class="tool-nav">'+[['overview','全册关系图'],['models','电磁学建模'],['formulas','场景公式表'],['recall','公式自测']].map(([k,n])=>'<a href="#'+k+'">'+n+'</a>').join('')+'</div>'+
 chapters.map(([title,start,end],i)=>([0,3,5].includes(i)?'<div class="unit">'+units[groupOf(i)]+'</div>':'')+
 '<details class="unit-nav" id="toc-'+i+'"><summary><span>'+num(i+1)+'</span>'+title+'</summary><a href="#chapter-'+i+'">章节导图</a>'+
 topics.slice(start,end).map(([key,,name],j)=>'<a href="#k-'+key+'">'+(i+1)+'.'+(j+1)+'　'+name+'</a>').join('')+
 '<a href="#review-'+i+'">小结</a><a href="#practice-'+i+'">章末练习</a></details>').join('')+'<a href="#all">全部章节连续阅读</a>';
}
function overview(){
 const jump=(id,s)=>'<a href="#k-'+id+'">'+s+'</a>';
 const path=(i,rule,s)=>'<a class="flow-node" href="#chapter-'+i+'"><small>'+num(i+1)+'　'+rule+'</small><b>'+chapters[i][0]+'</b><span>'+s+'</span></a>';
 return `<div class="intro"><p class="eyebrow">大学物理 B 下　 /　全册关系图</p><h1>从电磁场到光</h1><p>场如何产生、如何随时间变化，又怎样向远处传播？</p>
 <svg viewBox="0 0 260 105" aria-hidden="true"><path d="M0 53H260" stroke-dasharray="3 5"/>${Array.from({length:11},(_,j)=>'<path d="M0 53 Q32 '+(j*8-26)+' 65 53 T130 53 T195 53 T260 53" opacity="'+(.35+.05*j)+'"/>').join('')}</svg></div>
 <div class="links"><a href="#models">拆解感应电荷与积分 →</a><a href="#formulas">按场景找公式 →</a><a href="#recall">抽卡自测 →</a></div>
 <div class="flow">
 <div class="pair">${path(0,'电荷 → 电场','高斯面数电荷，沿路径积分求电势')}${path(1,'电流 → 磁场','安培环路数穿过的电流，磁力改变运动方向')}</div>
 <div class="bridge">磁场变化激发电场　·　电位移变化也能激发磁场</div>
 ${path(2,'电场 ⇄ 磁场','法拉第定律与位移电流合入麦克斯韦方程组')}
 <div class="pair"><div><div class="bridge">局域储能　↓　电容与电感交换能量</div>${path(3,'在一点看时间','弹簧振子与 LC 回路同形，ω 决定变化快慢')}</div>
 <div><div class="bridge">空间传播　↓　变化的场可形成电磁波</div>${path(4,'在多点看相位','各点振动有传播延迟，行波相位出现 ±kx')}</div></div>
 <div class="bridge">用振幅与相位描述光的电场　·　光是横向电磁波</div>
 <div class="trio">${path(5,'两路相干','比较光程差与反射相变')}${path(6,'孔径内连续叠加','先算单缝包络，再看多缝主峰')}${path(7,'横向矢量分解','改变分量振幅或相对相位')}</div></div>
 <h2>跨章时，哪些方法能直接用？</h2>
 <div class="transfer"><p>${jump('shm','弹簧振子')} → ${jump('lc','LC 振荡')}　把位移 x 换成电荷 q，质量 m 换成电感 L，劲度 k 换成 1/C。弹性势能和动能对应电场能和磁场能。</p>
 <p>${jump('emwave','麦克斯韦方程')} → ${jump('waveequation','波动方程')}　无源真空中，电场和磁场都满足波动方程。机械波依赖介质，电磁波可以在真空中传播。</p>
 <p>${jump('synthesis','同向振动合成')} → ${jump('young','双缝')} → ${jump('grating','光栅')}　两根旋转矢量求和推广到 N 根。每条缝还有有限宽度，所以多缝主峰也可能消失。</p>
 <p>${jump('lissajous','正交振动合成')} → ${jump('plate','波片')}　相位差决定椭圆形状。波片改变相差，偏振片改变投影振幅。</p></div>
 <h2>章节目录</h2><div class="contents">${chapters.map(([title,a,b],i)=>'<div><a href="#chapter-'+i+'"><small>'+num(i+1)+'</small>'+title+'</a><span>'+ (b-a)+' 节</span><a href="#k-'+topics[a][0]+'">正文</a><a href="#practice-'+i+'">习题</a></div>').join('')}</div>`;
}
function tree(i){
 return '<div class="tree"><strong>'+short[i]+'</strong><div>'+routes[i].map(([name,list])=>'<section><b>'+name+'</b><div>'+list.split(' ').map(k=>{
  const item=catalog.find(r=>r.key===k), t=topics.find(t=>t[0]===k);
  return '<a href="#k-'+k+'"><div><b>'+t[2]+'</b><span>'+esc(item.scene)+'　→　'+esc(item.eq.split('；')[0])+'</span></div><small>P'+pageBy[k]+'</small></a>';
 }).join('')+'</div></section>').join('')+'</div></div>';
}
function switches(i){
 return '<div class="links"><a href="#k-'+topics[chapters[i][1]][0]+'">分节知识</a><a href="#review-'+i+'">小结</a><a href="#practice-'+i+'">习题</a><a href="#formulas-'+i+'">本章公式</a><a href="#recall-'+i+'">自测</a></div>';
}
function assist(key,i){
 const model=['conductor','dielectric'].includes(key)?(key==='conductor'?'shell':'compare'):'integrals';
 return '<div class="links">'+(i<3?'<a href="#'+model+'">电磁学建模</a>':'')+'<a href="#card-'+key+'">场景与公式</a><a href="#recall-'+i+'">本章自测</a></div>';
}
const savedKey='physics-recall-1';
let weak=new Set();
try{weak=new Set(JSON.parse(localStorage.getItem(savedKey)||'[]'))}catch{}
let deck=[],pos=0,missed=[],section='waves',testing=false;
function marked(row){return weak.has(row.scene)}
function assign(row,status){
 if(status)weak.add(row.scene);else weak.delete(row.scene);
 try{localStorage.setItem(savedKey,JSON.stringify([...weak]))}catch{$('saveStatus').textContent='本轮记录未能保存到浏览器'}
}
function formulas(quiz,scope){
 testing=quiz;section=scope;
 return `<p class="eyebrow">复习工具　 /　${quiz?'主动回忆':'按题型查找'}</p><h1>${quiz?'看到题面，想起公式':'场景公式表'}</h1>
 <p class="lead">${quiz?'先说出公式和成立条件，再翻面核对。答错的卡片会留在本机的「待复习」里。':'先辨物理对象，再看已知量和所求量。每组按解题任务排列，点页码回到对应知识。'}</p>
 <div class="chooser"><select aria-label="选择公式范围" id="scope">${[['waves','振动、波动与光学'],['em','电磁学'],['all','全部章节'],['weak','待复习'],...short.map((s,i)=>[String(i),num(i+1)+' '+s])].map(([id,s])=>'<option value="'+id+'" '+(scope===id?'selected':'')+'>'+s+'</option>').join('')}</select>
 ${quiz?'<button id="shuffle">重新抽取</button>':'<input id="findEq" type="search" placeholder="查场景、物理量、公式或条件" aria-label="检索场景公式">'}
 <a id="swapMode" href="#${quiz?'formulas':'recall'}-${scope}">${quiz?'看公式表':'开始自测'} →</a></div>
 <div id="cardArea"></div>`;
}
function rangeRows(){
 return catalog.filter(x=>section==='waves'?x.ch>=3:section==='em'?x.ch<3:section==='all'?true:section==='weak'?marked(x):String(x.ch)===section);
}
function back(row){
 return '<div class="eq">'+row.eq.split('；').map(s=>'<div>'+esc(s)+'</div>').join('')+'</div><p>'+typeset.text(row.tip)+'</p><a href="#k-'+row.key+'">P'+pageBy[row.key]+' · '+topics.find(t=>t[0]===row.key)[2]+' ↗</a>';
}
function refreshDeck(){
 deck=rangeRows();pos=0;missed=[];
 if(testing){
  for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
  askCard();
 }else listCards();
}
function listCards(){makeList();typeset.render($("cardArea"))}
function makeList(){
 const q=$('findEq').value.trim().toLowerCase();
 let last=-1,rows=rangeRows().filter(r=>[r.scene,r.eq,r.tip,topics.find(t=>t[0]===r.key)[2]].join(' ').toLowerCase().includes(q));
 $('cardArea').innerHTML='<p class="counter">'+rows.length+' 个场景　·　待复习 '+weak.size+'</p>'+rows.map(r=>{
  let heading=r.ch===last?'':'<h2>'+num(r.ch+1)+'　'+chapters[r.ch][0]+'</h2>';last=r.ch;
  return heading+'<div class="formula-row" id="formula-'+r.id+'"><div><b>'+esc(r.scene)+'</b><button data-weak="'+r.id+'" aria-pressed="'+marked(r)+'">'+(marked(r)?'已加入待复习':'加入待复习')+'</button></div><div>'+back(r)+'</div></div>';
 }).join('')+(rows.length?'':'<p>这个范围内没有匹配的场景。可以清空关键词或切换范围。</p>');
}
function askCard(){makeCard();typeset.render($("cardArea"))}
function makeCard(){
 const r=deck[pos];
 $('cardArea').innerHTML=!r?'<div class="quiz"><h2>'+(deck.length?'本轮已完成':'暂无待复习卡片')+'</h2><p>本轮共 '+deck.length+' 张，需再练 '+missed.length+' 张。</p>'+(missed.length?'<button id="retry">只练本轮错卡</button>':'<a href="#recall">练习振动、波动与光学</a>')+'</div>':
 '<div class="quiz"><div class="counter">'+short[r.ch]+'　 /　'+(pos+1)+' / '+deck.length+'</div><progress max="'+deck.length+'" value="'+pos+'"></progress><h2>'+esc(r.scene)+'</h2><p>写出关系式。题目少了哪个条件，就不能直接用？</p><button class="primary" id="flip">核对公式和条件</button><div hidden id="solution">'+back(r)+'<div class="links"><button id="again">还要练</button><button class="primary" id="correct">记住了，下一张</button></div></div></div>';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.step!=null)setShell(+b.dataset.step);
 if(b.dataset.weak!=null){const r=catalog[+b.dataset.weak];assign(r,!marked(r));listCards()}
 if(b.id==='shuffle')refreshDeck();
 if(b.id==='flip'){b.hidden=true;$('solution').hidden=false}
 if(b.id==='retry'){deck=missed;pos=0;missed=[];askCard()}
 if(b.id==='again'||b.id==='correct'){
  const r=deck[pos++];assign(r,b.id==='again');if(b.id==='again')missed.push(r);askCard();
 }
});
function toolPage(id){
 const [view,scope]=id.split('-');
 const model=['models','shell','compare','integrals'].includes(view);
 if(model){$('tools').innerHTML=models();setShell(0);$('charge').onchange=()=>setShell(+document.querySelector('[data-step][aria-pressed=true]').dataset.step)}
 else if(['recall','formulas','card'].includes(view)){
  const row=view==='card'?catalog.find(r=>r.key===scope):null;
  $('tools').innerHTML=formulas(view==='recall',row?String(row.ch):scope||'waves');
  $('scope').onchange=()=>go((testing?'recall':'formulas')+'-'+$('scope').value);
  if($('findEq'))$('findEq').oninput=listCards;
  refreshDeck();
  if(row) $('formula-'+row.id).scrollIntoView({block:'center'});
 }else $('tools').innerHTML=overview();
 typeset.render($("tools"));const label=model?'电磁学建模':view==='recall'?'公式自测':view==='overview'?'全册关系图':'场景公式表';
 document.querySelectorAll('.tool-nav a').forEach(a=>a.classList.toggle('selected',a.textContent===label));
 $('locationText').textContent=label;$('resultStatus').textContent='';
 if(view!=='card'){if(model&&id!=='models')$(id).scrollIntoView();else window.scrollTo(0,0)}
}
