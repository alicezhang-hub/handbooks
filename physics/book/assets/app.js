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
 const proofs=Array.from(document.querySelectorAll('.proofmath'));
 const wide=proofs.map(box=>box.scrollWidth>box.clientWidth+1);
 proofs.forEach((box,i)=>box.parentElement.classList.toggle('wide-proof',wide[i]));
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
function formatMath(value){return typeset.text(value)}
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
 const pages=lecture[i-1]||[];if(!pages.length)return '';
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

const meta=window.PHYSICS_DATA.meta;
const chapters=[
 ['静电场与物质',0,8,'电荷产生场，场决定力与电势；导体、介质与电容由此展开。','先辨对称性，再选叠加、高斯定理或电势积分。'],
 ['稳恒电流与磁场',8,16,'从电流到磁场，再到磁力、粒子运动与磁介质。','场源与受力对象分开处理，方向统一使用右手定则。'],
 ['变化的电磁场',16,25,'磁通的变化联系电动势，位移电流把稳恒定律推广到变化场。','磁通与磁链、动生与感生、自感与互感要分别辨认。'],
 ['振动学基础',25,32,'用模型、初相与能量描述一个振子，再把多个振动合成。','先定平衡位置与角频率，再用初始位置和速度选初相象限。'],
 ['波动学基础',32,44,'振动状态在空间传播，叠加后产生干涉、驻波与频移。','波速、质点速度和波形斜率不同；传播相差必须和源相差合并。'],
 ['光的干涉',44,53,'由光程与相干条件，统一理解双缝、薄膜、圆环和干涉测量。','先累计光程与反射相变，再判断明暗、级次与条纹移动。']
,
 ['光的衍射',53,61,'比较缝内和缝间的相差，再把角度换成条纹位置。','先认清 a、d、D 的含义。单缝看暗纹，光栅找主峰后排除缺级，圆孔看分辨角。'],
 ['光的偏振',61,68,'沿两个正交方向分解电场，分清振幅投影与相位延迟。','偏振片逐片投影，波片先分解再加相差，布儒斯特角从入射侧法线量。']
];
function slide(file,page,note=''){
 const label=files[file-1].replace(/\.pdf$/i,'')+' · 第 '+page+' 页';
 return '<figure class="slide-cut"><button type="button" class="zoom-slide" aria-label="放大 '+esc(label)+'"><img loading="lazy" decoding="async" src="clips/'+file+'-'+page+'.webp" alt="'+esc(label)+'"></button><figcaption>'+(note?'<b>读图</b> '+esc(note)+'<br>':'')+esc(label)+' · 点击放大</figcaption></figure>';
}
function ref(spec){
 return spec.split(',').map(pair=>{
  const [file,pages]=pair.split(':');
  const first=parseInt(pages,10);return slide(+file,({'20:18':21,'21:8':11})[file+':'+first]||first);
 }).join('');
}
const viewer=document.createElement('dialog');
viewer.id='slideViewer';
viewer.innerHTML='<form method="dialog"><button>关闭</button><button type="button" id="scaleSlide">查看原尺寸</button><span></span></form><div><img alt=""></div>';
document.body.append(viewer);
document.addEventListener('click',event=>{
 const btn=event.target.closest('.zoom-slide');
 if(!btn)return;
 const src=btn.querySelector('img'),large=viewer.querySelector('img');
 large.src=src.src;large.alt=src.alt;
 viewer.querySelector('span').textContent=src.alt;
 viewer.classList.remove('actual');$('scaleSlide').textContent='查看原尺寸';
 viewer.showModal();viewer.querySelector('div').scrollTo(0,0);
});
$('scaleSlide').onclick=()=>{$('scaleSlide').textContent=viewer.classList.toggle('actual')?'适应窗口':'查看原尺寸'};
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
const storeKey='physics-book-v2';let study={notes:{},stars:{},done:{}};
try{study={...study,...JSON.parse(localStorage.getItem(storeKey)||'{}')}}catch(e){$('saveStatus').textContent='保存不可用，请导出笔记备份。'}
function saveStudy(){try{localStorage.setItem(storeKey,JSON.stringify(study));$('saveStatus').textContent='已保存到本浏览器'}catch(e){$('saveStatus').textContent='保存失败，请导出笔记'}}
const levelName=n=>['','★ 了解','★★ 重点','★★★ 核心'][n];
let folio=0;const pageBy={},chapterBy={};
const number=()=>String(++folio).padStart(3,'0');
function build(){
 folio=0;
 folio=0;$('chapterNav').innerHTML=navigation();
 $('reader').innerHTML=chapters.map((c,ci)=>{
  const [title,start,end,lead,summary]=c,ts=topics.slice(start,end),mapPage=number();
  ts.forEach((t,j)=>{pageBy[t[0]]=number();chapterBy[t[0]]=ci});
  return '<div class="chapter" data-chapter-id="'+ci+'"><article class="bookpage chapter-cover" id="chapter-'+ci+'" data-ch="'+ci+'" data-kind="map"><div class="folio">章节导读 <span>P'+mapPage+'</span></div><p class="eyebrow">第 '+(ci+1)+' 章</p><h1>'+title+'</h1><p class="lead">'+lead+'</p>'+switches(ci)+(ci!==7?'<p class="extended rank-guide">一级是本节推理起点，二级是推导关系，三级是限定条件下的特例。星级另表示复习优先级。</p>':'')+(ci===7?polarization.guide:"")+tree(ci)+'<div class="chapter-conclusion"><b>这一章要掌握</b><p>'+summary+'</p></div></article>'+
 ts.map((t,j)=>knowledge(t,ci,j)).join('')+
 '<article class="bookpage chapter-review" data-ch="'+ci+'" data-kind="summary" id="review-'+ci+'"><div class="folio">第 '+(ci+1)+' 章 · 知识回顾<span>P'+number()+'</span></div><h2>把这一章串起来</h2><p class="lead">'+summary+'</p><table><thead><tr><th>知识主题</th><th>应用时先问</th></tr></thead><tbody>'+ts.map(t=>'<tr><td><a href="#k-'+t[0]+'">'+esc(t[2])+'</a></td><td>'+formatMath(t[6])+'</td></tr>').join('')+'</tbody></table><a class="practice-link" href="#practice-'+ci+'">进入本章习题</a></article>'+
 '<div id="practice-'+ci+'" class="practice-start" data-ch="'+ci+'"><p class="eyebrow">第 '+(ci+1)+' 章 / 习题</p><h2>用题目检验理解</h2><p>先独立作答，再展开提示与解析。自编题已在题名中注明。</p></div>'+ts.map(t=>exercise(t,ci)).join('')+'</div>';
 }).join('');
 folio+=window.supplementPages.size;$('pageJump').max=folio;$('pageTotal').textContent='共 '+folio+' 个阅读页';typeset.render($("reader"));polarization.refresh();restoreMarks();go(location.hash.slice(1)||"overview",false);
}
function knowledge(t,ci,j){const [k,g,title,refs,f,body,how,err]=t,i=topics.indexOf(t),info=meta[k];
 return '<article class="bookpage knowledge" id="k-'+k+'" data-ch="'+ci+'" data-kind="knowledge" data-level="'+info.level+'" data-key="'+k+'"><div class="folio">第 '+(ci+1)+' 章 · '+(ci+1)+'.'+(j+1)+'<span>P'+pageBy[k]+'</span></div><div class="topic-meta"><span class="priority level-'+info.level+'">'+levelName(info.level)+'</span><span>'+ (info.level===3?'主线知识':info.level===2?'支撑知识':'拓展知识')+'</span></div><h2>'+esc(title)+'</h2>'+(polLaws[k]?lawChain(k)+proofFor(k,true)+polarization.content[k]:chainFor(k))+'<div class="study-text"><div class="learning-focus"'+(info.difficult===how?' hidden':'')+'><b>重难点</b><p>'+formatMath(info.difficult)+'</p></div><h3>核心关系与适用条件</h3>'+(polLaws[k]?'<div class="law-rank">'+polLaws[k][4]+'</div>':'')+''+mathRow(mathData.main[i],'核心公式',mathData.notes[i])+'<h3>知识要点</h3><ul class="points">'+body.split(/。/).filter(Boolean).map(x=>'<li>'+formatMath(x)+'。</li>').join('')+'</ul>'+(slideFigures[k]?slide(...slideFigures[k]):problemDiagram(knowledgeFigures[k],'k'))+'<h3>'+(info.difficult===how?'解题重点与步骤':'应用流程')+'</h3><div class="method">'+formatMath(how)+'</div><aside class="pitfall"><b>易错点</b><p>'+formatMath(err)+'</p></aside><details class="section-summary"><summary>本节小结</summary><ul><li>要记住：'+esc(title)+'的核心关系及适用条件。</li><li>做题入口：'+formatMath(how)+'</li><li>检查一步：'+formatMath(err)+'</li></ul></details></div><details class="sources"><summary>课件依据 · 展开看原图</summary>'+ref(refs)+'</details><div class="page-tools"><button data-star="'+k+'" aria-pressed="'+!!study.stars[k]+'">'+(study.stars[k]?'已收藏':'收藏')+'</button><a href="#'+(examples.some(e=>e[0]===k)?'exercise-'+k:'practice-'+ci)+'">对应练习</a><a href="#chapter-'+ci+'">回到章节导图</a></div>'+assist(k,ci)+'<details class="note"><summary>我的标注与笔记</summary><label for="note-'+k+'">个人理解 / 易错提醒</label><textarea id="note-'+k+'" data-note="'+k+'">'+esc(study.notes[k]||'')+'</textarea></details></article>';
}
function exercise(t,ci){const es=examples.filter(e=>e[0]===t[0]).sort((a,b)=>Number(examples.indexOf(b)>=105)-Number(examples.indexOf(a)>=105));if(!es.length)return '';
 return '<article class="bookpage practice" id="exercise-'+t[0]+'" data-ch="'+ci+'" data-kind="exercises"><div class="folio">第 '+(ci+1)+' 章 · 分类习题<span>P'+(window.supplementPages.get(t[0])||number())+'</span></div><h2>'+esc(t[2])+'</h2><a href="#k-'+t[0]+'">回看知识 · P'+pageBy[t[0]]+'</a>'+drillFor(t[0])+es.map(e=>{const i=examples.indexOf(e)+1;return '<section class="problem" id="problem-'+i+'"><div class="exercise-meta"><span>例题 '+String(i).padStart(2,'0')+'</span><label><input type="checkbox" data-done="'+i+'" '+(study.done[i]?'checked':'')+'> 已练</label></div><h3>'+esc(e[1])+'</h3><p>'+formatMath(e[3])+'</p>'+(i===108?polarization.content.birefringence.match(/<svg[\s\S]*?<\/svg>/g)[1].replace('30°','r'):problemDiagram(i))+'<details><summary>提示</summary><p>'+formatMath(e[4])+'</p></details><details class="answer"><summary>解析与结果</summary><p>'+formatMath(e[5])+'</p>'+mathRow(mathData.results[i-1],'关键结果',mathData.resultNotes[i-1])+'</details><details class="sources"><summary>相关课件 · 展开看原图</summary>'+ref(e[2])+'</details>'+lecturePanel(i)+'</section>'}).join('')+'</article>';
}

let activeChapter='0';
function showReader(on){
 $('reader').hidden=!on;$('tools').hidden=on;$('empty').hidden=true;
 document.querySelectorAll('.tool-nav a').forEach(a=>a.classList.remove('selected'));
}
function filter(){
 showReader(true);
 const q=$('search').value.trim().toLowerCase(),view=$('readView').value,priority=$('importance').value;
 let count=0;
 document.querySelectorAll('.bookpage').forEach(p=>{
  const isKnowledge=p.dataset.kind==='knowledge';
  const visible=(activeChapter==='all'||p.dataset.ch===activeChapter)&&(!q||p.textContent.toLowerCase().includes(q))&&(view==='all'||p.dataset.kind===view||view==='starred'&&study.stars[p.dataset.key])&&(!priority||isKnowledge&&p.dataset.level===priority);
  p.hidden=!visible;if(visible)count++
 });
 document.querySelectorAll('.chapter').forEach(c=>c.hidden=!c.querySelector('.bookpage:not([hidden])'));
 document.querySelectorAll('.practice-start').forEach(p=>p.hidden=!p.parentElement.querySelector('.practice:not([hidden])'));
 $('resultStatus').textContent=count+' 个阅读页';$('empty').hidden=count>0;checkFormulaOverflow();
}
function clearFilters(){$('search').value='';$('readView').value='all';$('importance').value=''}
function closeSidebar(){document.body.classList.remove('menu-open');$('menu').setAttribute('aria-expanded','false')}
function go(id,push=true){
 closeSidebar();clearFilters();
 const isTool=/^(overview|models|shell|compare|integrals|card|formulas|recall)(-|$)/.test(id);
 if(!isTool && id!=='all' && !$(id))id='all';
 if(push&&location.hash!=='#'+id)history.pushState(null,'','#'+id);
 if(isTool){
  activeChapter='all';showReader(false);toolPage(id);
 }else{
  if(id.startsWith('drill-')&&document.documentElement.classList.contains('brief'))$('depthMode').click();
  const target=id==='all'?null:$(id), page=target?.closest('.bookpage')||target;
  activeChapter=page?.dataset.ch??'all';filter();
  $('locationText').textContent=page?chapters[+activeChapter][0]+'　/　'+(page.querySelector('.folio span')?.textContent||'章末习题'):'全部章节';
  if(target)target.scrollIntoView({block:'start'});else window.scrollTo(0,0);
 }
 document.querySelectorAll('.unit-nav').forEach((el,i)=>el.open=String(i)===activeChapter);
 document.querySelectorAll('.unit-nav a').forEach(a=>a.classList.toggle('selected',a.hash==='#'+id));
}
$('menu').onclick=()=>{$('menu').setAttribute('aria-expanded',document.body.classList.toggle('menu-open'))};
$('shade').onclick=closeSidebar;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSidebar();if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();$('search').focus()}});
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(a&&!e.ctrlKey&&!e.metaKey){e.preventDefault();go(a.hash.slice(1))}
 const b=e.target.closest('[data-star]');if(b){const k=b.dataset.star;study.stars[k]=!study.stars[k];b.textContent=study.stars[k]?'已收藏':'收藏';b.setAttribute('aria-pressed',String(!!study.stars[k]));saveStudy();filter()}
});
document.addEventListener('input',e=>{if(e.target.dataset.note){study.notes[e.target.dataset.note]=e.target.value;saveStudy()}});
document.addEventListener('change',e=>{if(e.target.dataset.done){study.done[e.target.dataset.done]=e.target.checked;saveStudy()}});
['search','readView','importance'].forEach(id=>$(id).addEventListener(id==='search'?'input':'change',()=>{if(id==='search'||$('readView').value==='starred')activeChapter='all';filter();$('locationText').textContent='筛选结果';window.scrollTo(0,0);closeSidebar()}));
$('jumpButton').onclick=()=>{const n=Number($('pageJump').value);const page=[...document.querySelectorAll('.bookpage')].find(p=>Number(p.querySelector('.folio span')?.textContent.slice(1))===n);if(page)go(page.id);else $('resultStatus').textContent='请输入有效阅读页码'};
$('resetRead').onclick=()=>{go('all')};
$('exportNotes').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({format:storeKey,state:study},null,2)],{type:'application/json'}));a.download='大物知识册_标注笔记.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('importNotes').onclick=()=>$('importFile').click();$('importFile').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;const d=JSON.parse(await f.text());if(d.format!==storeKey||!d.state)throw Error('格式不匹配');const next={};for(const key of ['notes','stars','done']){if(!d.state[key]||Array.isArray(d.state[key])||typeof d.state[key]!=='object')throw Error('格式错误');next[key]={};for(const [k,v] of Object.entries(d.state[key])){if(!/^[a-z0-9-]+$/i.test(k)||typeof v!==(key==='notes'?'string':'boolean'))throw Error('格式错误');next[key][k]=v}}for(const k of Object.keys(next))study[k]={...study[k],...next[k]};saveStudy();build()}catch(err){$('saveStatus').textContent='导入失败：'+err.message}finally{e.target.value=''}};
$('printBook').onclick=()=>{document.querySelectorAll('.bookpage:not([hidden]) .answer').forEach(d=>d.open=true);window.print()};
// Highlight offsets refer to the stable text of one knowledge section.
function textNodes(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),a=[];while(w.nextNode())if(!w.currentNode.parentElement.closest('.slide-cut'))a.push(w.currentNode);return a}
function applyMark(root,mark){let offset=0;const pieces=[];for(const n of textNodes(root)){const end=offset+n.length,a=Math.max(0,mark.start-offset),b=Math.min(n.length,mark.end-offset);if(a<b)pieces.push({n,a,b});offset=end}for(const {n,a,b} of pieces.reverse()){if(n.parentElement.closest('mark'))continue;const r=document.createRange();r.setStart(n,a);r.setEnd(n,b);const box=n.parentElement.closest('.section-summary,.learning-focus');if(box){box.hidden=false;if(box.matches('details'))box.open=true}const el=document.createElement('mark');el.title='双击取消本节划线';r.surroundContents(el)}}
function restoreMarks(){for(const p of document.querySelectorAll('.knowledge')){try{const marks=JSON.parse(study.notes['mark-'+p.dataset.key]||'[]');if(Array.isArray(marks))marks.forEach(m=>{if(Number.isInteger(m.start)&&Number.isInteger(m.end))applyMark(p.querySelector('.study-text'),m)})}catch(e){}}}
let pending=null;document.addEventListener('mouseup',e=>{if(e.target.closest('button,textarea'))return;const s=getSelection(),button=$('markText');if(!s||s.isCollapsed){button.hidden=true;return}const range=s.getRangeAt(0),root=range.startContainer.parentElement?.closest('.study-text');if(!root||range.startContainer.parentElement.closest('.slide-cut')||range.endContainer.parentElement.closest('.slide-cut')||!root.contains(range.endContainer)){button.hidden=true;return}function position(n,o){let total=0;for(const t of textNodes(root)){if(t===n)return total+o;total+=t.length}return 0}pending={root,start:position(range.startContainer,range.startOffset),end:position(range.endContainer,range.endOffset)};button.hidden=false});
$('markText').onmousedown=e=>e.preventDefault();$('markText').onclick=()=>{if(!pending)return;const k='mark-'+pending.root.closest('.knowledge').dataset.key;let ms=[];try{ms=JSON.parse(study.notes[k]||'[]')}catch(e){}if(!Array.isArray(ms))ms=[];const m={start:pending.start,end:pending.end};ms.push(m);study.notes[k]=JSON.stringify(ms);applyMark(pending.root,m);saveStudy();getSelection().removeAllRanges();$('markText').hidden=true;pending=null};
document.addEventListener('dblclick',e=>{const mark=e.target.closest('mark');if(!mark)return;const p=mark.closest('.knowledge');delete study.notes['mark-'+p.dataset.key];p.querySelectorAll('mark').forEach(m=>m.replaceWith(...m.childNodes));saveStudy()});
build();
window.addEventListener('hashchange',()=>go(location.hash.slice(1)||'overview',false));
