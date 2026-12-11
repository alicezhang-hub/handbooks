'use strict';
const $ = id => document.getElementById(id);
const storageKey = 'digital-handbook-v1';
let study = { notes: {}, stars: {}, done: {}, annotations: [] };
let pendingSelection = null;
const cards = [...document.querySelectorAll('.filterable')];
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved) study = validate(saved);
} catch { $('saveStatus').textContent = '本地记录未能读取，可导入已有备份。'; }

function validate(value) {
  const result = { notes: {}, stars: {}, done: {}, annotations: [] };
  for (const field of ['notes', 'stars', 'done']) {
    if (!value[field] || typeof value[field] !== 'object' || Array.isArray(value[field])) throw Error('记录格式不正确');
    for (const [id, item] of Object.entries(value[field])) {
      if (!/^(k-[a-z]+|q\d+)$/.test(id) || typeof item !== (field === 'notes' ? 'string' : 'boolean')) throw Error('记录格式不正确');
      result[field][id] = item;
    }
  }
  if (!Array.isArray(value.annotations)) throw Error('标注格式不正确');
  for (const mark of value.annotations) {
    if (!mark || !/^(k-[a-z]+|q\d+)$/.test(mark.region) || !Number.isSafeInteger(mark.start) || !Number.isSafeInteger(mark.end) || mark.start < 0 || mark.end <= mark.start || typeof mark.quote !== 'string' || typeof mark.note !== 'string' || typeof mark.id !== 'string') throw Error('标注格式不正确');
    result.annotations.push({ region: mark.region, start: mark.start, end: mark.end, quote: mark.quote, note: mark.note, id: mark.id });
  }
  return result;
}
function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(study)); $('saveStatus').textContent = '笔记、标注和学习状态已保存。'; }
  catch { $('saveStatus').textContent = '浏览器保存失败，请导出备份。'; }
}
function filter() {
  const query = $('query').value.trim().toLowerCase();
  const level = $('level').value;
  const view = $('view').value;
  let count = 0;
  for (const card of cards) {
    const matchesView = view === 'all' || view === card.dataset.kind || (view === 'starred' && study.stars[card.id]) || (view === 'todo' && card.dataset.kind === 'exercises' && !study.done[card.id]);
    card.hidden = !matchesView || !!level && card.dataset.level !== level || !!query && !card.textContent.toLowerCase().includes(query);
    if (!card.hidden) count++;
  }
  for (const group of document.querySelectorAll('.practice-group')) group.hidden = ![...group.querySelectorAll('.problem')].some(card => !card.hidden);
  $('filterStatus').textContent = `显示 ${count} 个知识或习题条目`;
}
function restoreControls() {
  for (const area of document.querySelectorAll('[data-note]')) area.value = study.notes[area.dataset.note] || '';
  for (const input of document.querySelectorAll('[data-done]')) input.checked = !!study.done[input.dataset.done];
  for (const button of document.querySelectorAll('[data-star]')) {
    const starred = !!study.stars[button.dataset.star];
    button.setAttribute('aria-pressed', String(starred));
    button.textContent = starred ? '已收藏' : '收藏';
  }
}
document.addEventListener('input', event => {
  if (event.target.dataset.note) { study.notes[event.target.dataset.note] = event.target.value; save(); }
});
document.addEventListener('change', event => {
  if (event.target.dataset.done) { study.done[event.target.dataset.done] = event.target.checked; save(); filter(); }
});
document.addEventListener('click', async event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.star) {
    study.stars[button.dataset.star] = !study.stars[button.dataset.star];
    restoreControls(); save(); filter();
  }
  if (button.dataset.copy) {
    const url = new URL(location.href); url.hash = button.dataset.copy;
    try { await navigator.clipboard.writeText(url.href); $('saveStatus').textContent = '定位链接已复制。'; }
    catch { location.hash = button.dataset.copy; $('saveStatus').textContent = '已定位，可复制地址栏链接。'; }
  }
});
for (const id of ['query', 'level', 'view']) $(id).addEventListener(id === 'query' ? 'input' : 'change', filter);
$('reset').onclick = () => { $('query').value = ''; $('level').value = ''; $('view').value = 'all'; filter(); };
window.addEventListener('hashchange', () => {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  if (target.closest('[hidden]')) $('reset').click();
  target.scrollIntoView({ block: 'start' });
});
function download(name, text, type = 'application/json') {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement('a'); link.href = url; link.download = name; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
$('export').onclick = () => download('数电知识册_学习备份.json', JSON.stringify({ format: storageKey, exportedAt: new Date().toISOString(), state: study }, null, 2));
$('import').onclick = () => $('importFile').click();
$('importFile').onchange = async event => {
  try {
    const file = event.target.files[0]; if (!file) return;
    const data = JSON.parse(await file.text());
    if (data.format !== storageKey) throw Error('请选择本册的JSON备份');
    const incoming = validate(data.state);
    const marks = new Map(study.annotations.map(mark => [mark.id, mark]));
    incoming.annotations.forEach(mark => marks.set(mark.id, mark));
    study = { notes: { ...study.notes, ...incoming.notes }, stars: { ...study.stars, ...incoming.stars }, done: { ...study.done, ...incoming.done }, annotations: [...marks.values()] };
    save(); restoreControls(); renderAnnotations(); filter();
  } catch (error) { $('saveStatus').textContent = '导入失败，' + error.message; }
  finally { event.target.value = ''; }
};
$('print').onclick = () => window.print();

// Offsets are anchored to the stable text of a single knowledge or exercise region.
const selectionButton = document.createElement('button');
selectionButton.className = 'selected-text-tools'; selectionButton.textContent = '高亮并添加备注'; selectionButton.hidden = true;
document.body.append(selectionButton);
document.addEventListener('selectionchange', () => {
  const selection = getSelection();
  if (!selection || selection.isCollapsed || !selection.rangeCount) return;
  const range = selection.getRangeAt(0);
  const element = range.startContainer.nodeType === Node.ELEMENT_NODE ? range.startContainer : range.startContainer.parentElement;
  const region = element.closest('.annotatable');
  if (!region || !region.contains(range.endContainer) || element.closest('textarea,svg,button')) { pendingSelection = null; selectionButton.hidden = true; return; }
  const prefix = document.createRange(); prefix.selectNodeContents(region); prefix.setEnd(range.startContainer, range.startOffset);
  const start = prefix.toString().length;
  pendingSelection = { region: region.dataset.region, start, end: start + range.toString().length, quote: range.toString() };
  selectionButton.hidden = false;
});
function addAnnotation() {
  if (!pendingSelection) { $('saveStatus').textContent = '先选中知识或题干中的文字，再点标注。'; return; }
  const note = prompt('添加备注，可留空', ''); if (note === null) return;
  study.annotations.push({ ...pendingSelection, note, id: crypto.randomUUID() });
  pendingSelection = null; selectionButton.hidden = true; getSelection().removeAllRanges(); save(); renderAnnotations();
}
selectionButton.onclick = addAnnotation; $('highlight').onclick = addAnnotation;
function renderAnnotations() {
  for (const mark of document.querySelectorAll('mark.annotated')) mark.replaceWith(document.createTextNode(mark.textContent));
  for (const region of document.querySelectorAll('.annotatable')) region.normalize();
  $('annotationList').replaceChildren();
  if (!study.annotations.length) $('annotationList').textContent = '还没有文字标注。';
  for (const item of study.annotations) {
    const region = document.querySelector(`[data-region="${item.region}"]`);
    const valid = region && region.textContent.slice(item.start, item.end) === item.quote;
    if (valid) {
      const walker = document.createTreeWalker(region, NodeFilter.SHOW_TEXT); const segments = []; let offset = 0;
      while (walker.nextNode()) {
        const node = walker.currentNode; const end = offset + node.length;
        if (end > item.start && offset < item.end) segments.push({ node, start: Math.max(0, item.start - offset), end: Math.min(node.length, item.end - offset) });
        offset = end;
      }
      for (const segment of segments.reverse()) {
        if (segment.start === segment.end) continue;
        const range = document.createRange(); range.setStart(segment.node, segment.start); range.setEnd(segment.node, segment.end);
        const mark = document.createElement('mark'); mark.className = 'annotated'; mark.title = item.note; range.surroundContents(mark);
      }
    }
    const row = document.createElement('div'); row.className = 'annotation-item';
    const link = document.createElement('a'); link.href = '#' + item.region; link.textContent = valid ? '定位原文' : '原文有更新，定位条目';
    const quote = document.createElement('blockquote'); quote.textContent = item.quote;
    const note = document.createElement('p'); note.textContent = item.note;
    const remove = document.createElement('button'); remove.textContent = '删除这条标注';
    remove.onclick = () => { study.annotations = study.annotations.filter(mark => mark.id !== item.id); save(); renderAnnotations(); };
    row.append(link, quote, note, remove); $('annotationList').append(row);
  }
}
document.querySelectorAll('.original img,.question-figure img').forEach(image => image.onclick = () => { document.querySelector('#zoom img').src = image.src; document.querySelector('#zoom img').alt = image.alt; $('zoom').showModal(); });
$('closezoom').onclick = () => $('zoom').close();
$('zoom').onclick = event => { if (event.target === $('zoom')) $('zoom').close(); };

function input(container, title, max, initial, callback) {
  const label = document.createElement('label'); label.textContent = title + ' ';
  const slider = document.createElement('input'); slider.type = 'range'; slider.min = '0'; slider.max = String(max); slider.value = String(initial); slider.setAttribute('aria-label', title);
  label.append(slider); container.append(label); slider.oninput = callback; return slider;
}
for (const lab of document.querySelectorAll('[data-lab]')) {
  const control = lab.querySelector('.lab-controls'), output = lab.querySelector('output');
  const kind = lab.dataset.lab;
  if (kind === 'counter') {
    let state = 0; const button = document.createElement('button'); button.textContent = '前进一个时钟沿'; control.append(button);
    const update = () => { output.textContent = `模6当前状态 ${state} / 二进制 ${state.toString(2).padStart(3, '0')}，下一拍 ${(state+1)%6}。`; };
    button.onclick = () => { state = (state+1)%6; update(); }; update();
  } else if (kind === 'dac') {
    const code = input(control, '4位输入码', 15, 6, update);
    function update() { output.textContent = `代码 ${Number(code.value).toString(2).padStart(4,'0')} = ${code.value}。本实验取 Vref=5V、Δ=5/16 V，输出幅值 ${(Number(code.value)*5/16).toFixed(4)} V。`; } update();
  } else if (kind === 'ff') {
    let q = 0; const d = input(control, 'D 输入', 1, 1, update); const button = document.createElement('button'); button.textContent = '产生上升沿'; control.append(button);
    function update() { output.textContent = `D=${d.value}，Q=${q}。改变D后按上升沿按钮，Q才更新。`; }
    button.onclick = () => { q=Number(d.value); update(); }; update();
  } else {
    const a = input(control, 'A', 1, 0, update), b = input(control, 'B', 1, 1, update);
    function update() {
      const A=Number(a.value), B=Number(b.value);
      output.textContent = kind === 'algebra' ? `A=${A}，B=${B}，AB=${A&B}，(AB)′=${1-(A&B)}，A′+B′=${Math.max(1-A,1-B)}。两种写法相等。` : `A=${A}，B=${B}，F=A⊕B=${A^B}。卡诺图中只有01和10两个不相邻格为1，各自保留两变量。`;
    } update();
  }
}
restoreControls(); renderAnnotations(); filter();
