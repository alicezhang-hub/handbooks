// Native MathML keeps fractions, radicals and scripts selectable and printable.
const typeset=(()=>{
 const ns='http://www.w3.org/1998/Math/MathML';
 const el=(tag,...kids)=>{const n=document.createElementNS(ns,tag);n.append(...kids);return n};
 const sub='₀₁₂₃₄₅₆₇₈₉ₐᵦₑᵢₙₚₛₜᵣₖₘₓᵧₒ₊',sup='⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ᐟᴮ';
 const map=(s,a,b)=>Array.from(s,c=>b[a.indexOf(c)]??c).join('');
 const stop=/^[=≈≃∝~<>≥≤,，；、+−±∓×↔→：。　]$/;
 function fractions(items){
  // Only a top-level slash divides a product. Parenthesized sums remain intact.
  const out=[];let part=[];
  const flush=()=>{
   const i=part.findIndex(n=>n.localName==='mo'&&n.textContent==='/');
   if(i>0&&i<part.length-1)out.push(el('mfrac',el('mrow',...part.slice(0,i)),el('mrow',...part.slice(i+1))));
   else out.push(...part);
   part=[];
  };
  for(const node of items){
   if((stop.test(node.textContent)&&node.localName==='mo')||['Σ','∫'].includes(node.textContent)){flush();out.push(node)}
   else part.push(node);
  }
  flush();return out;
 }
 function group(nodes){
  let i=0;
  const read=end=>{
   const list=[];
   while(i<nodes.length){
    const n=nodes[i++],s=n.localName==='mo'?n.textContent:'';
    if(s===end)break;
    if(n.hasAttribute('data-exponent')&&list.length){
     n.removeAttribute('data-exponent');
     list.push(el('msup',list.pop(),n));continue;
    }
    const right={'(':')','[':']','{':'}','|':'|'}[s];
    if(right&&nodes.slice(i).some(x=>x.localName==='mo'&&x.textContent===right)){
     const inside=read(right);
     list.push(el('mrow',el('mo',s),...inside,el('mo',right)));
    }else list.push(n);
   }
   for(let j=list.length-2;j>=0;j--){
    if(list[j].textContent==='√'){
     const rad=list[j+1];
     if(rad.firstElementChild?.textContent==='('&&rad.lastElementChild?.textContent===')'){
      rad.firstElementChild.remove();rad.lastElementChild.remove();
     }
     list.splice(j,2,el('msqrt',rad));
    }
   }
   return fractions(list);
  };
  return read(null);
 }
 function expression(s){
  const atoms=[];
  s=s.replace(/(\d) (m\/s|V\/m|rad\/s)/g,'$1　$2');
  for(const token of s.match(/atan2|cos|sin|tan|ln|[0-9]+(?:\.[0-9]+)?|[₀₁₂₃₄₅₆₇₈₉ₐᵦₑᵢₙₚₛₜᵣₖₘₓᵧₒ₊]+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ᐟᴮ]+|_[a-zA-Z]+|[\u4e00-\u9fff]+|[^ ]/gu)||[]){
   const prev=atoms.at(-1);
   if(token==='½'){atoms.push(el('mfrac',el('mn','1'),el('mn','2')));continue}
   if(prev&&token==='⃗'){atoms.push(el('mover',atoms.pop(),el('mo','→')));continue}
   if(prev&&sup.includes(token[0])){
    const p=map(token,sup,'0123456789+−/B').split('/');
    const power=p.length===2?el('mfrac',...p.map(v=>el('mn',v))):el('mn',p[0]);
    if([')',']','}'].includes(prev.textContent)){
     power.setAttribute('data-exponent','');
     atoms.push(power);
    }else atoms.push(el('msup',atoms.pop(),power));
    continue
   }
   if(prev&&(sub.includes(token[0])||token.startsWith('_')||/^(内|外|线|面|弧心|线圈|管|穿|感|自|位|自由|束|单|复|能|拍|闭|弦|棒|球|柱|收|源|回|最大|最小|光|增|附|大|小|相|明|暗|旁|等效|出|入|轴|临|下|上|总|壳|内壁|外壁|焦)$/.test(token))){
    atoms.push(el('msub',atoms.pop(),el('mtext',map(token.replace('_',''),sub,'0123456789abeinpstrkmxyo+'))));continue
   }
   atoms.push(el(/^\d/.test(token)?'mn':/^[A-Za-zα-ωΑ-Ωℓℰ]$/.test(token)?'mi':/^[a-z\u4e00-\u9fff]/.test(token)?'mtext':'mo',token));
  }
  const m=el('math',el('mrow',...group(atoms)));m.setAttribute('aria-label',s);return m;
 }
 function text(s){
  const holder=document.createElement('span');
  // Keep narrative, page labels, and unit strings outside mathematical products.
  const pieces=s.split(/([a-zA-Zα-ωΑ-Ωℓℰ∂∇√∫∮ΣΔ₀-₉ₐᵦₑᵢₙₚₛₜᵣₖₘₓᵧₒ₊⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ᐟᴮ0-9_′″()\[\]{}|∓±+×=−≈∝≤≥<>·̂⃗½∥⊥⁻/.,% ]+)/gu);
  pieces.forEach((v,i)=>{
   if(i%2===0||!v.trim()||!/[a-zA-Zα-ωΑ-Ω√∂ℓℰ⁰¹²³⁴⁵⁶⁷⁸⁹/]/.test(v)||/^\s*\/\s*$/.test(v))holder.append(v);
   else {
    if(v.startsWith(' '))holder.append(' ');
    holder.append(expression(v.trim()));
    if(v.endsWith(' '))holder.append(' ');
   }
  });
  return holder.innerHTML;
 }
 function render(root){
  root.querySelectorAll('math:not([aria-label]) mrow').forEach(row=>{
   if([...row.children].some(n=>n.localName==='mo'&&n.textContent==='/'))row.replaceChildren(...group([...row.children]));
  });
  root.querySelectorAll('.eq,.tree a span').forEach(box=>{
   if(box.querySelector('math'))return;
   const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT),nodes=[];
   while(w.nextNode())nodes.push(w.currentNode);
   for(const n of nodes){
    const frag=document.createDocumentFragment();
    for(const chunk of n.data.split(/([；，、。且或]|　+|　?→　?)/)){
     if(!chunk.trim()||!/[a-zA-Zα-ωΑ-Ω√∂ℓℰ/]/.test(chunk))frag.append(chunk);
     else if(chunk.includes('（'))frag.append(expression(chunk.split('（')[0]),'（'+chunk.split('（').slice(1).join('（'));
     else frag.append(expression(chunk));
    }
    n.replaceWith(frag);
   }
  });
 }
 return {render,text};
})();
