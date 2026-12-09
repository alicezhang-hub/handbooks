window.PHYSICS_SOURCE_PAGES={"2": [5, 10], "3": [2, 9, 15, 23, 26], "4": [2, 12, 26], "5": [2, 7, 11, 17, 23, 25], "6": [2, 13, 16, 18, 22], "7": [2], "8": [2, 15, 18, 22], "9": [2, 15, 25, 31, 35, 38, 41, 49, 52], "14": [2, 9, 13], "10": [2, 4, 16], "11": [5, 12, 16, 19, 24, 31, 35], "12": [2, 12, 20, 24, 28, 30, 31], "15": [2, 14, 22, 23, 28, 33], "13": [2, 6, 8, 14, 15, 20, 27], "16": [2, 8, 9, 13, 17, 19, 21, 24, 35, 41, 43, 47, 49], "17": [5, 6, 8, 11, 15, 18, 22, 27, 33, 35, 42, 48], "18": [4, 6, 10, 20, 34], "19": [2, 10, 16], "20": [3, 18, 23, 32, 35, 38], "21": [8, 17, 24], "22": [2, 12, 24, 29, 38, 44], "23": [2], "24": [2, 3, 9, 19], "25": [3, 15, 21, 30, 43, 49]};

'use strict';
const {topics,examples,files,lecture}=window.PHYSICS_DATA;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));


const mathData=window.PHYSICS_MATH;
function mathRow(parts,label,note){
 const terms=parts.map(part=>'<div class="math-scroll">'+part+'</div>').join('');
 return '<div class="math-card"><div class="math-row" role="group" aria-label="'+label+'">'+terms+'</div><div class="math-overflow" hidden>公式较长，可左右滑动查看。</div><dl class="math-notes"><div><dt>符号</dt><dd>'+formatMath(note[0])+'</dd></div><div><dt>适用条件</dt><dd>'+formatMath(note[1])+'</dd></div></dl></div>';
}
function checkFormulaOverflow(){
 document.querySelectorAll('.math-card').forEach(card=>{
  if(!card.getClientRects().length)return;
  let hasOverflow=false;
  card.querySelectorAll('.math-scroll').forEach(box=>{
   const overflows=box.scrollWidth>box.clientWidth+1;
   if(overflows){
    box.tabIndex=0;
    box.setAttribute('aria-label','较长公式，可左右滚动');
    hasOverflow=true;
   }else{
    box.removeAttribute('tabindex');
    box.removeAttribute('aria-label');
   }
  });
  card.querySelector('.math-overflow').hidden=!hasOverflow;
 });
}
window.addEventListener('resize',checkFormulaOverflow);
document.addEventListener('toggle',event=>{
 if(event.target.matches('details.answer')&&event.target.open)checkFormulaOverflow();
},true);
function formatMath(value) {
  const supers='⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ᐟ';
  const subs='₀₁₂₃₄₅₆₇₈₉ₐᵦₑᵢₙₚₛₜᵣ';
  const translate=(s,from,to)=>[...s].map(c=>to[from.indexOf(c)]).join('');
  return value.split(/([A-Za-zα-ωΑ-Ω][⃗̂]?(?:_[A-Za-z]+|[₀₁₂₃₄₅₆₇₈₉ₐᵦₑᵢₙₚₛₜᵣ]+)?[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ᐟ]*|[0-9][⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ᐟ]+)/g)
    .map((text,i)=>{
      if(i%2===0||text.length===1)return esc(text);
      const [,base,accent,sub,power]=text.match(/^(.)([⃗̂]?)(_?[A-Za-z]+|[₀₁₂₃₄₅₆₇₈₉ₐᵦₑᵢₙₚₛₜᵣ]+)?([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ᐟ]*)$/);
      const kind=/[0-9]/.test(base)?'mn':'mi';
      let math='<'+kind+'>'+esc(base)+'</'+kind+'>';
      if(accent)math='<mover accent="true">'+math+'<mo>'+(accent==='⃗'?'→':'^')+'</mo></mover>';
      if(sub)math='<msub>'+math+'<mtext>'+esc(sub.startsWith('_')?sub.slice(1):translate(sub,subs,'0123456789abeinpstr'))+'</mtext></msub>';
      if(power)math='<msup>'+math+'<mtext>'+esc(translate(power,supers,'0123456789+−/'))+'</mtext></msup>';
      return '<math xmlns="http://www.w3.org/1998/Math/MathML">'+math+'</math>';
    }).join('');
}
const knowledgeFigures={force:58,electric:5,gauss:56,potential:13,conductor:17,edipole:18,dielectric:20,cap:21,current:26,biot:29,bgauss:32,ampere:57,bforce:39,lorentz:40,magmat:43,hfield:44,faraday:46,motional:48,induced:51,inductance:53};
function problemDiagram(i,scope="q") {
 if(scope==="q"&&[56,57,58].includes(i))return "";
  const line=(x,y,X,Y,kind='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" class="'+kind+'"/>';
  const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'">'+formatLabel(t)+'</text>';
  const formatLabel=s=>esc(s);
  const dot=(x,y)=>'<circle class="dot" cx="'+x+'" cy="'+y+'" r="3"/>';
  const circle=(x,y,r,kind='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+kind+'"/>';
  const ellipse=(x,y,a,b,kind='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" class="'+kind+'"/>';
  const box=(x,y,w,h,kind='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" class="'+kind+'"/>';
  const path=(d,kind='')=>'<path d="'+d+'" class="'+kind+'"/>';
  const arr=(x,y,X,Y)=>line(x,y,X,Y,'arrow');
  const ring=(x,y,mark)=>circle(x,y,9)+label(x-4,y+4,mark);
  const plate=(x,y,h)=>line(x,y,x,y+h,'heavy');
  const axis=()=>arr(28,91,313,91)+label(312,109,'z');
  let art='',cap='';
  if(i===2){
    art=arr(31,100,310,100)+label(309,117,'x')+dot(91,100)+label(78,123,'−q')+dot(190,100)+label(178,123,'+q')+line(141,33,141,125,'dash')+dot(141,45)+label(150,44,'P′')+dot(264,100)+label(261,88,'P');
    cap='轴线场点 P 与中垂面上的场点 P′。';
  }
  if([3,27].includes(i)){
    art=arr(25,110,317,110)+label(314,127,'x')+line(68,110,282,110,'heavy')+label(61,132,'x₁')+label(274,132,'x₂')+arr(170,110,170,34)+label(180,76,'a')+dot(170,34)+label(179,32,'P')+dot(99,110)+line(99,110,170,34,'dash')+label(93,93,i===3?'dq':'I dl');
    cap='有限直线模型。P 到直线的垂距是 a，虚线连接源元与场点。';
  }
  if([4,5,14,29,31].includes(i)){
    art=axis()+ellipse(122,91,30,58,i===5||i===31?'shade':'')+dot(250,91)+label(248,80,'P')+line(122,91,122,34,'dash')+label(132,60,'R')+line(122,34,250,91,'dash');
    if(i===5||i===31)art+=ellipse(122,91,15,29,'dash')+label(79,119,'环带');
    cap=i===5||i===31?'把圆盘分成同心环带，P 在轴线上。':'圆环上的源元到轴线场点 P 等距。';
  }
  if([7,11,17,19,23].includes(i)){
    art=circle(124,82,23,'shade')+circle(124,82,44,i===7?'':'dash')+circle(124,82,65)+dot(124,82)+label(111,105,'O')+arr(124,82,255,82)+label(257,85,'r');
    if(i===7||i===11){art=circle(124,82,47,i===7?'shade':'')+circle(124,82,29,'dash')+circle(124,82,66,'dash')+dot(124,82)+arr(124,82,255,82)+label(258,85,'r')+label(149,120,'R');cap='虚线为内外两种同心高斯面，实线标出半径 R。';}
    else {art+=label(141,104,'a')+label(157,119,'b');if(i===17)art+=label(170,134,'c');else art=art.replace(circle(124,82,65),'');cap=i===17?'截面示意。a 为内球半径，b、c 分别为外壳的内外半径。':'截面示意。a、b 标出题目中的两个球面。';}
  }
  if([16,21,24].includes(i)){
    art=box(86,31,15,100,'shade')+box(238,31,15,100,'shade')+line(102,85,237,85,'dash')+label(151,79,'间隙 d')+label(79,151,i===16?'板 a':'+Q')+label(231,151,i===16?'板 b':'−Q');
    if(i===16)art+=label(62,25,'1')+label(102,25,'2')+label(223,25,'3')+label(255,25,'4');
    if(i===24)art+=box(103,37,134,88,'shade')+label(145,112,'介质');
    cap=i===16?'四个表面从左到右编号。':'忽略边缘效应时，只计算两板间的场。';
  }
  if(i===20||i===44){
    art=line(27,85,308,85)+line(170,16,170,148,'dash')+arr(123,139,170,85)+arr(170,85,247,34)+label(175,27,'法线')+label(37,123,'介质 1')+label(37,59,'介质 2')+label(153,116,'θ₁')+label(185,57,'θ₂');
    cap='角度从界面法线量起，图中偏折方向仅示意。';
  }
  if([22,34,45,54].includes(i)){
    art=circle(124,82,44,'shade')+circle(124,82,66,'dash')+ring(124,82,'·')+arr(124,82,239,82)+label(246,86,'r')+label(149,120,i===34||i===45?'R':'a');
    if(i===22||i===54){art=circle(124,82,62,'shade')+circle(124,82,34,'')+dot(124,82)+arr(124,82,247,82)+label(153,108,'a')+label(172,129,'b')+label(250,87,'r');}
    cap=i===34||i===45?'沿轴线看圆柱。电流沿轴向，安培回路取同轴圆周。':'沿轴线看同轴圆筒。a、b 为内外半径。';
  }
  if(i===33){
    art=ellipse(144,86,91,57,'dash')+path('M75 51 Q131 5 198 45','arrow')+ring(104,90,'·')+label(94,117,'I')+ring(181,90,'×')+label(169,117,'2I')+ring(279,87,'·')+label(255,116,'环外');
    cap='从纸面看取逆时针为正。⊙ 表示出纸面，⊗ 表示入纸面。';
  }
  if(i===40){
    let d='M36 87';for(let k=1;k<=160;k++)d+=' L'+(36+k*1.61+11*Math.sin(k/8)).toFixed(1)+' '+(87-35*Math.sin(k/8)).toFixed(1);
    art=arr(29,87,316,87)+label(293,75,'B')+path(d)+dot(36,87);
    cap='螺旋轴平行于 B。平行速度决定螺距，垂直速度决定半径。';
  }
  if(i===48){
    art=path('M54 48 H288 M54 119 H288 M54 48 V69 M54 101 V119')+box(44,69,20,32,'shade')+label(21,90,'R')+line(199,48,199,119,'heavy')+label(208,81,'ℓ')+arr(211,107,276,107)+label(271,99,'v')+label(103,92,'×  B');
    cap='棒沿导轨向右运动，示意取 B 入纸面。';
  }
  if(i===49){
    art=circle(145,85,56,'dash')+dot(145,85)+line(145,85,245,62,'heavy')+label(128,104,'O')+label(213,53,'ℓ')+path('M112 40 Q146 13 177 40','arrow')+label(149,24,'ω')+ring(145,125,'·')+label(159,130,'B');
    cap='棒绕 O 转动，B 垂直纸面。棒上各点的速度随距转轴的距离改变。';
  }
  if(i===50){
    art=arr(67,139,67,19)+label(49,25,'I')+line(108,83,257,83,'heavy')+arr(222,92,222,139)+label(233,136,'v')+line(67,100,108,100,'dash')+label(85,118,'a')+label(176,74,'ℓ')+label(110,54,'×  B');
    cap='棒沿径向延伸，平移方向与直导线电流相反。';
  }
  if(i===51||i===52){
    art=circle(146,83,56,'shade')+dot(146,83)+label(135,98,'O')+label(187,50,'R');
    if(i===51)art+=circle(146,83,33,'dash')+ellipse(146,83,78,78,'dash')+label(228,86,'r')+label(120,60,'B(t)');
    else art+=line(100,51,192,51,'heavy')+line(100,51,146,83,'dash')+line(146,83,192,51,'dash')+label(90,47,'A')+label(192,46,'B')+line(146,83,146,51,'dash')+label(152,72,'h');
    cap=i===51?'实线以内有变化磁场。虚线表示管内与管外的固定积分回路。':'弦 AB 位于圆心上方。OA、OB 是补成闭路的径向辅助段。';
  }

  if(i===6||i===15){
    art=ellipse(139,84,75,51,'dash')+dot(113,76)+label(93,64,i===6?'+q':'腔内无电荷')+dot(263,79)+label(251,64,i===6?'−2q':'+Q');
    if(i===15)art=ellipse(139,84,92,65,'shade')+ellipse(139,84,60,44,'paper')+label(90,91,'腔内无电荷')+dot(263,79)+label(253,65,'+Q');
    cap=i===6?'虚线是闭合曲面，两个点电荷分居面内与面外。':'导体截面。外部点电荷在腔外，腔中无电荷。';
  }
  if([8,9,13].includes(i)){
    if(i===8){
      art=ellipse(143,51,51,17,'dash')+ellipse(143,121,51,17,'dash')+line(92,51,92,121,'dash')+line(194,51,194,121,'dash')+line(143,13,143,151,'heavy')+arr(145,84,193,84)+label(164,79,'r')+label(210,87,'高斯柱')+label(151,24,'λ');
      cap='取与带电直线同轴的高斯柱。';
    }else{
      art=plate(113,25,118)+label(91,24,i===9?'σ':'−σ')+arr(34,81,295,81)+label(292,101,'x');
      if(i===9)art+=box(82,55,65,57,'dash')+label(160,59,'高斯柱截面');
      else art+=plate(242,25,118)+label(237,24,'+σ')+label(101,154,'−a')+label(174,154,'0')+label(237,154,'a');
      cap=i===9?'高斯柱横跨无限带电面，两个端面的法向相反。':'两平面平行，x 轴垂直于两平面。';
    }
  }
  if(i===18||i===39||i===46){
    art=arr(31,95,303,95)+label(289,84,i===18?'E':'B')+arr(144,95,227,29)+label(234,28,i===18?'p':i===39?'m':'n')+path('M182 95 Q184 81 174 70')+label(188,76,'θ');
    if(i===18)art+=line(107,125,178,68,'heavy')+dot(107,125)+label(85,142,'−q')+dot(178,68)+label(163,58,'+q');
    else art+=path('M105 54 L156 116 L184 143 L133 81 Z','shade')+label(90,123,'线圈');
    cap=i===18?'电偶极矩 p 从负电荷指向正电荷。':'夹角 θ 从线圈法线方向量到 B 方向。';
  }
  if(i===26){
    art=path('M67 99 V44 H148 M198 44 H266 V122 H180 M158 122 H67 V99')+box(148,33,50,22,'shade')+label(166,29,'R')+line(158,111,158,133)+line(180,105,180,139)+label(143,151,'−')+label(179,151,'+')+arr(238,43,218,43)+label(227,33,'I');
    cap='电源内由负极移向正极，外电路由正极流向负极。';
  }
  if(i===30||i===35||i===53){
    art=axis()+path('M71 55 H251 M71 128 H251','dash');
    for(let x=71;x<=251;x+=18)art+=ellipse(x,91,12,37);
    art+=dot(193,91)+label(185,81,'P')+label(69,151,'z₁')+label(242,151,'z₂');
    cap=i===30?'把有限螺线管看作沿轴排列的圆电流。':'密绕螺线管沿轴线展开的示意图。';
  }
  if(i===36){
    art=ellipse(149,82,101,64,'shade')+ellipse(149,82,53,32,'paper')+ellipse(149,82,78,48,'dash')+arr(149,82,246,82)+label(202,75,'r')+label(189,108,'a')+label(235,120,'b');
    cap='俯视螺绕环。虚线是绕环中心所取的同心安培回路。';
  }
  if(i===38){
    art=arr(90,134,90,30)+arr(249,134,249,30)+label(73,27,'I₁')+label(234,27,'I₂')+line(90,117,249,117,'dash')+label(166,111,'d');
    cap='图中两根导线同向通电，相距 d。';
  }
  if(i===41){
    art=arr(19,83,100,83)+box(101,42,79,81,'shade')+label(111,31,'滤速区')+line(102,83,211,83,'dash')+path('M211 83 A43 32 0 0 1 297 83')+line(211,86,297,86,'dash')+label(238,105,'x')+label(230,43,'B₀ 区');
    cap='先经滤速区，再进入分析磁场。半圆的直径为 x。';
  }
  if(i===42){
    art=box(62,55,210,67,'shade')+arr(25,88,60,88)+label(24,80,'I')+line(163,55,163,23)+line(163,122,163,149)+label(173,27,'霍尔端 A')+label(173,151,'霍尔端 B')+ring(109,87,'·')+label(124,92,'B');
    cap='霍尔端子在横向两侧。图中磁场出纸面，厚度 d 沿磁场方向。';
  }
  if(i===32){
    art=circle(136,83,48,'dash')+dot(136,83)+arr(136,83,208,83)+arr(136,83,82,40)+arr(136,83,136,149)+label(213,88,'r̂');
    cap='假设 B 沿径向。球对称时同一球面上径向分量大小相同。';
  }
  if(i===43){
    art=ellipse(139,40,49,15)+ellipse(139,126,49,15)+line(90,40,90,126)+line(188,40,188,126)+arr(139,119,139,57)+label(146,73,'M')+path('M90 95 Q133 122 187 96','arrow')+label(200,104,'K');
    cap='均匀磁化方向沿柱轴，侧面磁化电流沿周向。';
  }
  if(i===56||i===57){
    art=arr(43,135,307,135)+arr(43,135,43,19)+label(310,140,'r/R')+label(69,22,i===56?'E / E(R)':'B / B(R)')+line(119,135,119,43,'dash')+label(112,153,'1')+path(i===56?'M43 135 L119 43 C142 88 181 115 286 127':'M43 135 L119 43 C157 74 210 100 286 111','heavy')+label(64,100,'∝ r')+label(199,84,i===56?'∝ 1/r²':'∝ 1/r');
    cap=i===56?'均匀带电实心球。球内线性上升，球外按距离平方反比衰减。':'均匀载流实心圆柱。柱内线性上升，柱外按距离反比衰减。';
  }


  if(i===28){
    art=path('M52 133 L220 133 L293 83 L125 83 Z','shade')+arr(85,120,213,120)+arr(109,104,237,104)+arr(134,88,262,88)+dot(172,25)+label(182,28,'P')+line(172,25,172,108,'dash')+label(178,63,'y')+line(127,76,51,126,'dash')+label(74,91,'b');
    cap='沿电流方向将带状薄板分成平行的长直电流丝。P 在宽度中心的正上方。';
  }
  if(i===37){
    art=path('M56 108 L242 108 L293 62 L107 62 Z','shade')+arr(101,94,209,94)+label(219,97,'K')+box(148,34,54,100,'dash')+label(207,50,'安培回路');
    cap='矩形安培回路跨过载流面，两条长边平行于磁场方向。';
  }
  if(i===47||i===55){
    if(i===47){
      art=circle(145,85,64)+ellipse(145,85,27,16,'shade')+line(145,12,145,153,'dash')+path('M121 30 Q145 12 171 30','arrow')+label(181,26,'ω')+label(179,109,'小线圈')+label(218,68,'大线圈');
      cap='两圆环同心。小线圈绕虚线所示的直径转动。';
    }else{
      art=axis()+path('M69 49 H270 M69 133 H270','dash');
      for(let x=69;x<=270;x+=25)art+=ellipse(x,91,13,42);
      for(let x=131;x<=203;x+=18)art+=ellipse(x,91,8,21,'heavy');
      art+=label(29,37,'原线圈')+label(149,155,'副线圈');
      cap='副线圈放在长螺线管内部，与原线圈共轴。';
    }
  }
  if(i===58){
    art=arr(30,105,310,105)+dot(91,105)+dot(243,105)+label(80,127,'q₁')+label(232,127,'q₂')+arr(103,83,232,83)+label(158,74,'r̂₁₂')+line(91,84,91,104,'dash')+line(243,84,243,104,'dash');
    cap='从源电荷 q₁ 指向受力电荷 q₂ 定义单位矢量。力的方向再由两电荷的符号决定。';
  }

  if(!art)return '';
  return '<figure class="problem-figure"><svg role="img" aria-label="'+esc(cap)+'" viewBox="0 0 340 170"><defs><marker id="da'+scope+i+'" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" class="tip"/></marker></defs><g style="--marker:url(#da'+scope+i+')">'+art+'</g></svg><figcaption>'+esc(cap)+'</figcaption></figure>';
}

const lecturePath=window.PHYSICS_LECTURE_PATH||"../sites/physics-review-1107/dist/lecture/";

function lecturePanel(i) {
 const pages=lecture[i-1]||[];
 return '<details class="lecture" data-lecture="'+i+'"><summary>原课件讲解 · '+pages.length+' 页</summary><div class="lecture-pages"></div></details>';
}
document.addEventListener('toggle',event=>{
 const panel=event.target;
 if(!panel.matches('.lecture[open]'))return;
 const content=panel.querySelector('.lecture-pages');
 if(content.childElementCount)return;
 content.innerHTML=lecture[Number(panel.dataset.lecture)-1].map(([file,page])=>{
  const src=lecturePath+file+'-'+page+'.webp';
  const caption=files[file-1].replace(/\.pdf$/i,'')+' · PDF 第 '+page+' 页';
  return '<figure><figcaption>'+esc(caption)+'</figcaption><a href="'+src+'" target="_blank" rel="noopener"><img loading="lazy" src="'+src+'" alt="'+esc(caption)+'"></a></figure>';
 }).join('');
},true);
function setupFormulaRoutes(){
 const equations=[["<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mover><mi>E</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x0003D;</mo><mfrac><mrow><mi>k</mi><mi>q</mi></mrow><mrow><msup><mi>r</mi><mn>2</mn></msup></mrow></mfrac><mover accent=\"true\"><mi>r</mi><mo>&#x0005E;</mo></mover></mrow></math>", "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mover><mi>E</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x0003D;</mo><mo>&#x0222B;</mo><mfrac><mrow><mi>k</mi><mspace width=\"0.167em\" /><mi>d</mi><mi>q</mi></mrow><mrow><msup><mi>r</mi><mn>2</mn></msup></mrow></mfrac><mover accent=\"true\"><mi>r</mi><mo>&#x0005E;</mo></mover></mrow></math>", "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><msub><mo>&#x0222F;</mo><mi>S</mi></msub><mover><mi>E</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x000B7;</mo><mi>d</mi><mover><mi>S</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mrow><mtext>内</mtext></mrow></msub></mrow><mrow><msub><mi>&#x003B5;</mi><mn>0</mn></msub></mrow></mfrac></mrow></math>", "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mtext>&#x000A0;</mtext><msub><mi>U</mi><mi>a</mi></msub><mo>&#x02212;</mo><msub><mi>U</mi><mi>b</mi></msub><mo>&#x0003D;</mo><msubsup><mo>&#x0222B;</mo><mi>a</mi><mi>b</mi></msubsup><mover><mi>E</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x000B7;</mo><mi>d</mi><mover><mi>l</mi><mo stretchy=\"true\">&#x02192;</mo></mover></mrow></math>"], ["<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>d</mi><mover><mi>B</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>&#x003BC;</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>4</mn><mi>&#x003C0;</mi></mrow></mfrac><mfrac><mrow><mi>d</mi><mover><mi>l</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x000D7;</mo><mover accent=\"true\"><mi>r</mi><mo>&#x0005E;</mo></mover></mrow><mrow><msup><mi>r</mi><mn>2</mn></msup></mrow></mfrac></mrow></math>", "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><msub><mo>&#x0222E;</mo><mi>L</mi></msub><mover><mi>B</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x000B7;</mo><mi>d</mi><mover><mi>l</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x0003D;</mo><msub><mi>&#x003BC;</mi><mn>0</mn></msub><msub><mi>I</mi><mrow><mtext>穿</mtext></mrow></msub></mrow></math>", "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>&#x003A6;</mi><mo>&#x0003D;</mo><msub><mo>&#x0222B;</mo><mi>S</mi></msub><mover><mi>B</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x000B7;</mo><mi>d</mi><mover><mi>S</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x0002C;</mo><mspace width=\"1em\" /><mi mathvariant=\"script\">E</mi><mo>&#x0003D;</mo><mo>&#x02212;</mo><mfrac><mrow><mi>d</mi><mi>&#x003A8;</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac></mrow></math>", "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>L</mi><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>&#x003A8;</mi><mrow><mtext>自</mtext></mrow></msub></mrow><mrow><mi>I</mi></mrow></mfrac><mo>&#x0002C;</mo><mspace width=\"1em\" /><mi>M</mi><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>&#x003A8;</mi><mrow><mn>21</mn></mrow></msub></mrow><mrow><msub><mi>I</mi><mn>1</mn></msub></mrow></mfrac></mrow></math>", "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><msub><mi>L</mi><mrow><mi>&#x000B1;</mi></mrow></msub><mo>&#x0003D;</mo><msub><mi>L</mi><mn>1</mn></msub><mo>&#x0002B;</mo><msub><mi>L</mi><mn>2</mn></msub><mi>&#x000B1;</mi><mn>2</mn><mi>M</mi></mrow></math>"], ["<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><msub><mi>W</mi><mi>e</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><mi>C</mi><msup><mi>U</mi><mn>2</mn></msup></mrow><mrow><mn>2</mn></mrow></mfrac><mo>&#x0003D;</mo><msub><mo>&#x0222B;</mo><mi>V</mi></msub><mfrac><mrow><mover><mi>E</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x000B7;</mo><mover><mi>D</mi><mo stretchy=\"true\">&#x02192;</mo></mover></mrow><mrow><mn>2</mn></mrow></mfrac><mi>d</mi><mi>V</mi></mrow></math>", "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mi>L</mi><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>&#x003A8;</mi><mrow><mtext>自</mtext></mrow></msub></mrow><mrow><mi>I</mi></mrow></mfrac></mrow></math>", "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><msub><mi>W</mi><mi>m</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><mi>L</mi><msup><mi>I</mi><mn>2</mn></msup></mrow><mrow><mn>2</mn></mrow></mfrac><mo>&#x0003D;</mo><msub><mo>&#x0222B;</mo><mi>V</mi></msub><mfrac><mrow><mover><mi>B</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x000B7;</mo><mover><mi>H</mi><mo stretchy=\"true\">&#x02192;</mo></mover></mrow><mrow><mn>2</mn></mrow></mfrac><mi>d</mi><mi>V</mi></mrow></math>"], ["<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mo>&#x02207;</mo><mo>&#x000D7;</mo><mover><mi>E</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x0003D;</mo><mo>&#x02212;</mo><mfrac><mrow><mo>&#x02202;</mo><mover><mi>B</mi><mo stretchy=\"true\">&#x02192;</mo></mover></mrow><mrow><mo>&#x02202;</mo><mi>t</mi></mrow></mfrac></mrow></math>", "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><msub><mover><mi>j</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mi>d</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><mo>&#x02202;</mo><mover><mi>D</mi><mo stretchy=\"true\">&#x02192;</mo></mover></mrow><mrow><mo>&#x02202;</mo><mi>t</mi></mrow></mfrac></mrow></math>", "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><mo>&#x02207;</mo><mo>&#x000D7;</mo><mover><mi>H</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x0003D;</mo><msub><mover><mi>j</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mi>f</mi></msub><mo>&#x0002B;</mo><mfrac><mrow><mo>&#x02202;</mo><mover><mi>D</mi><mo stretchy=\"true\">&#x02192;</mo></mover></mrow><mrow><mo>&#x02202;</mo><mi>t</mi></mrow></mfrac></mrow></math>", "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><mrow><msup><mo>&#x02207;</mo><mn>2</mn></msup><mover><mi>E</mi><mo stretchy=\"true\">&#x02192;</mo></mover><mo>&#x0003D;</mo><msub><mi>&#x003BC;</mi><mn>0</mn></msub><msub><mi>&#x003B5;</mi><mn>0</mn></msub><mfrac><mrow><msup><mo>&#x02202;</mo><mn>2</mn></msup><mover><mi>E</mi><mo stretchy=\"true\">&#x02192;</mo></mover></mrow><mrow><mo>&#x02202;</mo><msup><mi>t</mi><mn>2</mn></msup></mrow></mfrac></mrow></math>"]];
 const routes=[
 ['对称性与场',['force','electric','gauss','potential'],['库仑定律给出点电荷的场。连续分布拆成电荷元，投影后积分。','场有球、柱或平面对称时，可改用高斯面求场。','把求出的电场沿路径积分得到电势差；已知电势则取负梯度。','电势差的积分方向由起点 a 指向终点 b。']],
 ['磁场到电动势',['biot','ampere','faraday','inductance','coupling'],['有限线段或圆环用毕奥–萨伐尔定律求磁场。','长直线和理想螺绕环有足够对称性，可用安培环路直接求 B。','先把 B 对跨面积分，再对磁链取负的时间导数。','磁链除以源电流。同一回路得自感，另一回路得互感。','结合两个线圈的绕向，把两项互感磁链加或减。']],
 ['电能与磁能',['cap','inductance','magenergy'],['电容储能随电压平方变化，场能也可由电能密度对体积积分。','求线圈磁链与电流之比得到 L，再代入磁能公式。','已知场分布时可积分磁能密度，也可以用总磁能反求 L。']],
 ['从稳恒场到电磁波',['induced','displace','maxwell','emwave'],['变化的磁通给电场环流补上时间导数项。','变化的电位移给磁场环流补上位移电流项。','保留两个高斯式，并用两条推广后的环路式描述变化场。','在无源真空中联立两条旋度式，得到波动方程和真空波速。']]
 ];
 for(const [title,ids] of [['振动建模与合成',['shm','phase','venergy','synthesis']],['振动如何传播成波',['wavebasic','wavefunction','waveenergy','interference','standing']],['从光程到干涉测量',['coherentlight','opticalpath','young','wedge','newton','inclination','michelson']]]){
  routes.push([title,ids,ids.map(id=>topics.find(t=>t[0]===id)[6])]);
  equations.push(ids.map(id=>mathData.main[topics.findIndex(t=>t[0]===id)][0]));
 }
 const tabs=$('formula-tabs');
 const route=$('formula-route');
 function show(index){
  const [,ids,steps]=routes[index];
  [...tabs.children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
  route.innerHTML='<ol class="route-steps">'+ids.map((id,i)=>{
   const k=topics.findIndex(topic=>topic[0]===id);
   return '<li><a href="#knowledge" data-jump="'+id+'">'+esc(topics[k][2])+'</a><p>'+esc(steps[i])+'</p><div class="route-equation">'+equations[index][i]+'</div></li>';
  }).join('')+'</ol>';
 }
 routes.forEach(([title],index)=>{
  const button=document.createElement('button');
  button.type='button';
  button.textContent=title;
  button.addEventListener('click',()=>show(index));
  tabs.append(button);
 });
 show(0);
}

const groups=['电学','磁学','桥梁','变化场','振动','波动','光学'];
const desc={'电学':'静电场 · 导体 · 电介质','磁学':'稳恒磁场 · 磁力 · 磁介质','桥梁':'稳恒电流把电势差与磁场源连起来','变化场':'磁通变化 · 动生与感生 · 自感互感','振动':'模型 · 初相 · 能量 · 合成','波动':'波函数 · 能流 · 干涉 · 驻波','光学':'光程 · 双缝 · 薄膜 · 干涉仪'};
const pdfPath=window.PHYSICS_PDF_PATH||'../';
const ref=(s)=>s.split(',').map(spec=>{const [i,p]=spec.split(':');const file=files[+i-1];return '<a target="_blank" rel="noopener" href="'+pdfPath+'source-'+i+'-page-'+p.split('-')[0]+'.pdf'+'" title="'+esc(file)+'">'+esc(file.replace(/\.pdf$/i,''))+' · PDF '+p+' 页</a>'}).join('');
$('stats').textContent=topics.length+' 个知识点 / '+examples.length+' 道例题';
$('mapgrid').innerHTML=groups.map(g=>'<article class="branch"><h3>'+g+' <small class="muted">｜'+desc[g]+'</small></h3><div class="nodes">'+topics.filter(t=>t[1]===g).map(t=>'<a href="#k-'+t[0]+'" data-topic="'+t[0]+'" aria-pressed="false">'+esc(t[2])+'</a>').join('')+'</div></article>').join('');
$('sourceIndex').innerHTML=files.map((f,index)=>{const pages=window.PHYSICS_SOURCE_PAGES[index+1]||[];return '<li>'+esc(f.replace(/\.pdf$/i,''))+' · 选定原页：'+pages.map(p=>'<a target="_blank" rel="noopener" href="'+pdfPath+'source-'+(index+1)+'-page-'+p+'.pdf">'+p+'</a>').join('、')+'</li>'}).join('');
const compares=[
['通量与环流','静电场：有源、无旋','∯ E⃗·dS⃗=Q内/ε₀；∮ E⃗·dl⃗=0。电荷决定净通量，静电场可引入电势。','稳恒磁场：无源、可有环流','∯ B⃗·dS⃗=0；∮ B⃗·dl⃗=μ₀I穿。电流决定环流，磁通量守恒。','用右端来记：Q 对闭面，I 对闭线。零净通量或零环流，都不能推出局部场为零。','gauss','ampere'],
['微元叠加','电荷元 dq','dE⃗=k dq r̂/r²。r̂ 从电荷元指向场点，电场方向还取决于电荷正负。','电流元 I dl⃗','dB⃗=(μ₀/4π) I dl⃗×r̂/r²。磁场垂直于电流元与位矢张成的平面。','共同步骤：选元、画方向、投影、积分。均匀带电圆环的轴向 E 有 z 因子，载流圆环的轴向 B 在中心不为零。','electric','biot'],
['内外分段','均匀带电实心球','球面大小 ∝ r²，包围电荷在球内 ∝ r³，所以 E内 ∝ r，E外 ∝ 1/r²。','均匀载流实心圆柱','圆周长度 ∝ r，包围电流在圆柱内 ∝ r²，所以 B内 ∝ r，B外 ∝ 1/r。','共同步骤：先写内外两区的源项，再除以相应的面积或周长。在边界检查两段是否吻合。','gauss','ampere'],
['介质与边界','电极化 P 与电位移 D','D=ε₀E+P；D 的通量只计自由电荷。无自由面电荷时 Dₙ 连续，静电 Eₜ 连续。','磁化 M 与磁场强度 H','H=B/μ₀−M；H 的环流只计自由电流。无自由面电流时 Hₜ 连续，Bₙ 始终连续。','可以把 D 与 H 一起记成“把介质响应挪到定义里”的辅助量。D 进入高斯定理，H 进入安培环路定理。','dielectric','hfield'],
['力、转矩与能量','电场可以改变速率','F⃗=qE⃗，可做功。均匀电场中，电偶极矩 p 受 p×E 的力矩。','磁力使粒子转弯','F⃗磁=qv⃗×B⃗，对单粒子不做功。匀强磁场中，载流线圈磁矩 m 受 m×B 的力矩。','共同点：偶极矩趋向与外场平行。比较做功时先说清对象：单个粒子和通电导体整体的能量账不同。','edipole','bforce'],
['静电与感生','静电力沿闭路总功为零','源为静止电荷，∮ E⃗·dl⃗=0。两点间静电势差与选路无关。','变化磁场驱动感生电场','固定回路中 ∮ E⃗感·dl⃗=−dΦᵦ/dt。即使回路上 B=0，环路所包面积的磁通也可能变化。','先判断回路是否运动：固定回路看感生项；导体在稳恒磁场中运动看 v×B。两者共存时都计入。','potential','induced']
];
const methods=[['有限棒、圆环或圆盘','从微元叠加开始','electric'],['求总通量或球 / 柱 / 平面场强','先看闭面，再看对称性','gauss'],['已知 E 求 U，或给定 U 求 E','积分求势，负梯度反求场','potential'],['接地、空腔或平行导体板','静电平衡加电荷约束','conductor'],['电容、介质插入','先定 Q 或 U，再看场能','cap'],['有限电流线段、圆弧','叉乘后做毕萨积分','biot'],['长直电流、螺线管','按对称性选安培回路','ampere'],['粒子入磁场或经过滤速器','分解速度，先定受力方向','lorentz'],['介质界面','分清法向和切向条件','hfield'],['磁通变化或导体运动','先定正向，再选法拉第或线积分','faraday'],['自感、互感','求 B，再用磁链除以电流','inductance']];
methods.push(['位移与初速度','用两个初值选振幅与初相','phase'],['波形或参考点振动','定方向，再用传播延时','wavefunction'],['相干源与波程差','源相差加传播相差','interference'],['两列反向波与边界','合成驻波后找波节','standing'],['运动声源或回波','相对介质，两次处理反射','doppler'],['双缝或薄片','累计两路光程与反射相位','opticalpath'],['薄膜厚度、圆环','先分等厚与等倾','wedge'],['镜移、抽气、条纹计数','往返光程差变化除以波长','michelson']);
$('chooser').innerHTML=methods.map(([q,m,id])=>'<a href="#knowledge" data-jump="'+id+'"><b>'+q+'</b><small>'+m+' →</small></a>').join('');
$('tabs').innerHTML=compares.map((x,i)=>'<button aria-pressed="false" data-compare="'+i+'">'+x[0]+'</button>').join('');
function compare(i){const [,a,b,c,d,n,l,r]=compares[i];$('comparison').innerHTML='<div class="compare-grid"><article><h3>'+a+'</h3><p>'+formatMath(b)+'</p></article><article><h3>'+c+'</h3><p>'+formatMath(d)+'</p></article></div><p class="compare-note">'+n+'</p><a class="jump" href="#knowledge" data-jump="'+l+'">查看左侧知识 →</a><a class="jump" href="#knowledge" data-jump="'+r+'">查看右侧知识 →</a>';$('tabs').querySelectorAll('button').forEach((el,k)=>el.setAttribute('aria-pressed',String(i===k)))}
const topicBy=Object.fromEntries(topics.map(t=>[t[0],t]));
$('area').innerHTML='<option value="">全部模块</option>'+groups.map(g=>'<option>'+g+'</option>').join('');
function options(){const value=$('topic').value;const list=topics.filter(t=>!$('area').value||t[1]===$('area').value);$('topic').innerHTML='<option value="">全部题型</option>'+list.map(t=>'<option value="'+t[0]+'">'+esc(t[2])+'</option>').join('');if(list.some(t=>t[0]===value))$('topic').value=value}
const meta=window.PHYSICS_DATA.meta;
const storeKey='physics-book-v2';
let study={notes:{},stars:{},done:{}};
try{const s=JSON.parse(localStorage.getItem(storeKey)||'null');if(s)study={...study,...s}}catch(e){$('saveStatus').textContent='浏览器保存不可用，请用导出笔记备份。'}
function levelName(n){return ['','★ 了解拓展','★★ 重点理解','★★★ 核心掌握'][n]}
function saveStudy(){try{localStorage.setItem(storeKey,JSON.stringify(study));$('saveStatus').textContent='已保存笔记、收藏与已练状态。'}catch(e){$('saveStatus').textContent='保存失败，请立即导出笔记。'}}
document.addEventListener('input',e=>{if(e.target.dataset.note){study.notes[e.target.dataset.note]=e.target.value;saveStudy()}});
document.addEventListener('change',e=>{if(e.target.dataset.done){study.done[e.target.dataset.done]=e.target.checked;saveStudy()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-star]');if(b){const k=b.dataset.star;study.stars[k]=!study.stars[k];b.textContent=study.stars[k]?'已收藏':'收藏重点';b.setAttribute('aria-pressed',String(!!study.stars[k]));saveStudy();if($('view').value==='starred')render()}
 const a=e.target.closest('[data-related]');if(a){e.preventDefault();pick(a.dataset.related,'#knowledge')}});
['priority','view'].forEach(id=>$(id).addEventListener('change',render));
$('exportNotes').onclick=()=>{const blob=new Blob([JSON.stringify({format:storeKey,exportedAt:new Date().toISOString(),state:study},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='大物下_笔记备份.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('importNotes').onclick=()=>$('importFile').click();
$('importFile').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;const d=JSON.parse(await f.text());if(d.format!==storeKey||!d.state)throw Error('文件不是本册的笔记备份');for(const key of ['notes','stars','done']){if(!d.state[key]||typeof d.state[key]!=='object'||Array.isArray(d.state[key]))throw Error('数据格式不正确');for(const [k,v] of Object.entries(d.state[key])){if(!/^[a-z0-9-]+$/i.test(k)||typeof v!==(key==='notes'?'string':'boolean'))throw Error('数据格式不正确')}}for(const key of ['notes','stars','done'])study[key]={...study[key],...d.state[key]};saveStudy();render()}catch(err){$('saveStatus').textContent='导入失败：'+err.message}finally{e.target.value=''}};
$('printBook').onclick=()=>{document.querySelectorAll('.answer').forEach(e=>e.open=true);window.print()};

const savedOpen=new Map();
function render(){
 document.querySelectorAll('.problem details').forEach(x=>savedOpen.set(x.id,x.open));
 const q=$('query').value.normalize('NFKC').toLowerCase().trim().split(/\s+/).filter(Boolean),g=$('area').value,id=$('topic').value;
 const hit=arr=>{const h=arr.join(' ').normalize('NFKC').toLowerCase();return q.every(s=>h.includes(s))};
 const ts=topics.filter(t=>(!g||t[1]===g)&&(!id||t[0]===id)&&(!$('priority').value||String(meta[t[0]].level)===$('priority').value)&&($('view').value!=='starred'||study.stars[t[0]]));
 const a=ts.filter(t=>hit(t)||examples.some(e=>e[0]===t[0]&&hit([...t.slice(1,3),...e])));
 const b=examples.filter(e=>ts.includes(topicBy[e[0]])&&(hit([...topicBy[e[0]].slice(1,3),...e])||hit(topicBy[e[0]])));
 $('count').textContent='显示 '+a.length+' / '+topics.length+' 个知识点；匹配 '+b.length+' 道例题。';
 $('exerciseCount').textContent='当前 '+b.length+' / '+examples.length+' 道';
 $('cards').innerHTML=a.map(([k,g,title,refs,f,body,how,err])=>{
 const i=topics.findIndex(t=>t[0]===k),info=meta[k];
 return '<article class="knowledge sheet" id="k-'+k+'"><div class="folio"><span>'+esc(g)+' / '+String(i+1).padStart(2,'0')+'</span><span class="priority level-'+info.level+'">'+levelName(info.level)+'</span></div><h3>'+esc(title)+'</h3><div class="study-text"><p class="focus"><b>重难点</b> '+formatMath(info.difficult)+'</p>'+mathRow(mathData.main[i],'核心公式',mathData.notes[i])+problemDiagram(knowledgeFigures[k],'k')+'<p>'+formatMath(body)+'</p><p class="method"><b>解题路线</b> '+formatMath(how)+'</p><p class="pitfall"><b>易错点</b> '+formatMath(err)+'</p></div><div class="source">'+ref(refs)+'</div><div class="card-tools"><button data-star="'+k+'" aria-pressed="'+!!study.stars[k]+'">'+(study.stars[k]?'已收藏':'收藏重点')+'</button><a href="#exercises" data-jump="'+k+'">练同类题</a><a href="#knowledge" data-related="'+k+'">只看此知识点</a></div><details class="note" '+(study.notes[k]?'open':'')+'><summary>我的笔记</summary><label for="note-'+k+'">疑问、推导或错题提醒</label><textarea id="note-'+k+'" data-note="'+k+'" placeholder="写下自己的理解，自动保存在本浏览器">'+esc(study.notes[k]||'')+'</textarea></details></article>';
 }).join('')||'<p class="noresult">没有匹配的知识点，试试更短的关键词或重置筛选。</p>';
 $('cards').hidden=$('view').value==='exercises';
 $('exercises').hidden=$('view').value==='knowledge';
 $('problems').innerHTML=ts.map(t=>{const es=b.filter(e=>e[0]===t[0]);if(!es.length)return '';return '<div class="group"><h3><span class="tag">'+t[1]+'</span>'+esc(t[2])+'</h3>'+es.map(e=>{const i=examples.indexOf(e)+1;const hint='h-'+i,ans='a-'+i;return '<article class="problem" id="problem-'+i+'"><label class="done-check"><input type="checkbox" data-done="'+i+'" '+(study.done[i]?'checked':'')+'> 已练</label><h3 class="problem-heading"><span class="problem-number">例题 '+String(i).padStart(2,'0')+'</span><span>'+esc(e[1])+'</span></h3><p>'+formatMath(e[3])+'</p>'+problemDiagram(i)+'<div class="source">'+ref(e[2])+'</div><details id="'+hint+'" '+(savedOpen.get(hint)?'open':'')+'><summary>看提示</summary><p>'+formatMath(e[4])+'</p></details><details class="answer" id="'+ans+'" '+(savedOpen.get(ans)?'open':'')+'><summary>看解析</summary><p>'+formatMath(e[5])+'</p>'+mathRow(mathData.results[i-1],'关键结果',mathData.resultNotes[i-1])+'</details>'+lecturePanel(i)+'</article>'}).join('')+'</div>'}).join('')||'<p class="noresult">当前筛选下没有例题。</p>';
 checkFormulaOverflow();
 document.querySelectorAll('[data-topic]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.topic===id)));
}
function pick(k,dest){$('query').value='';$('priority').value='';$('view').value='all';$('area').value=topicBy[k][1];options();$('topic').value=k;render();location.hash=dest}
document.addEventListener('click',e=>{const el=e.target.closest('[data-topic],[data-jump],[data-compare]');if(!el)return;if(el.dataset.compare!=null){compare(+el.dataset.compare);return}e.preventDefault();pick(el.dataset.topic||el.dataset.jump,el.getAttribute('href')||'#knowledge')});
$('query').addEventListener('input',render);$('area').addEventListener('change',()=>{options();render()});$('topic').addEventListener('change',render);
$('reset').onclick=()=>{$('query').value='';$('area').value='';$('priority').value='';$('view').value='all';options();$('topic').value='';render()};
$('expand').onclick=()=>document.querySelectorAll('.answer').forEach(e=>e.open=true);
$('collapse').onclick=()=>{savedOpen.clear();document.querySelectorAll('.problem details').forEach(e=>e.open=false)};
options();compare(0);render();setupFormulaRoutes();
