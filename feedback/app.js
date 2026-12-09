(() => {
  'use strict';
  const REPO = 'alicezhang-hub/handbooks';
  const ISSUE_BASE = `https://github.com/${REPO}/issues/new`;
  const MARKER = '<!-- handbooks-feedback:v1 -->';
  const courses = {general:'整个网站 / 通用功能',signal:'信号分析与处理',physics:'大学物理 B 下',probability:'概率论与数理统计',dsa:'数据结构与算法'};
  const params = new URLSearchParams(location.search);
  const contextCourse = Object.hasOwn(courses,params.get('course')) ? params.get('course') : 'general';
  const DRAFT_KEY = 'handbooks-feedback-draft-v1-'+contextCourse;
  const $ = id => document.getElementById(id);
  const fields = ['course','kind','title','details','location','page'];
  let preparedBody = '';
  function draft() { const data = Object.fromEntries(fields.map(k => [k,$(k).value])); data.rating = document.querySelector('input[name="rating"]:checked').value; return data; }
  function status(message) { $('formStatus').textContent = message; }
  function saveDraft() { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(draft())); } catch (_) { status('草稿无法自动保存，可复制正文备份。'); } }
  let savedDraft = false;
  try {
    const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
    if (saved) { savedDraft = true; fields.forEach(k => { if (typeof saved[k] === 'string') $(k).value = saved[k]; }); const rating = [...document.querySelectorAll('[name="rating"]')].find(x => x.value === saved.rating); if (rating) rating.checked = true; }
  } catch (_) { /* A corrupt draft does not block submission. */ }
  if (!savedDraft) $('course').value = contextCourse;
  if (params.has('page')) { try { const page = new URL(params.get('page')); if (['http:','https:'].includes(page.protocol)) $('page').value = page.href.slice(0,600); } catch (_) {} }
  $('feedbackForm').addEventListener('input', () => { saveDraft(); $('preview').hidden = true; });
  $('feedbackForm').addEventListener('change', () => { saveDraft(); $('preview').hidden = true; });
  $('clearDraft').onclick = () => { $('feedbackForm').reset(); $('preview').hidden = true; try { localStorage.removeItem(DRAFT_KEY); } catch (_) {} status('草稿已清空。'); };
  function bodyFor(data) {
    return `${MARKER}\n\n### 课程\n${courses[data.course]}\n\n### 反馈类型\n${data.kind}\n\n### 使用体验评分\n${data.rating === '未评分' ? data.rating : data.rating+' / 5'}\n\n### 所在章节、知识卡或题号\n${data.location.trim() || '未填写'}\n\n### 具体建议或使用体验\n${data.details.trim()}\n\n### 相关页面\n${data.page.trim() || '未填写'}\n`;
  }
  $('feedbackForm').onsubmit = event => {
    event.preventDefault();
    if (!$('feedbackForm').reportValidity()) return;
    const data = draft();
    if (!data.title.trim() || data.details.trim().length < 5) { status('请填写标题，以及至少五个字的具体反馈。'); return; }
    preparedBody = bodyFor(data);
    const title = `[建议反馈] ${data.title.trim()}`;
    const issue = new URL(ISSUE_BASE);
    issue.searchParams.set('template','feedback.md');
    issue.searchParams.set('title',title);
    issue.searchParams.set('body',preparedBody);
    $('previewText').textContent = `${data.title.trim()}\n\n${preparedBody.replace(MARKER+'\n\n','').replace(/^### /gm,'')}`;
    if (issue.href.length > 7600) {
      issue.searchParams.delete('body');
      $('publishHint').textContent = '内容较长：请先点“复制反馈正文”，再前往 GitHub，用复制内容替换正文后发布。';
    } else $('publishHint').textContent = '以下内容会预填到 GitHub。你可以继续编辑，并在那里确认发布。';
    $('publishLink').href = issue.href;
    $('preview').hidden = false;
    saveDraft(); status('反馈尚未发布，请核对预览后前往 GitHub 确认。');
    $('preview').scrollIntoView({block:'nearest',behavior:'smooth'});
  };
  $('copyBody').onclick = async () => { try { await navigator.clipboard.writeText(preparedBody); status('正文已复制。'); } catch (_) { status('浏览器无法复制，请直接选中预览文字手动复制。'); } };
  function text(tag,content,cls) { const e = document.createElement(tag); e.textContent = content; if (cls) e.className = cls; return e; }
  function section(body,heading) { const match = body.match(new RegExp('(?:^|\\n)### '+heading+'\\s*\\n([\\s\\S]*?)(?=\\n### |$)')); return match ? match[1].trim() : ''; }
  function render(items) {
    const list = $('feedbackList'); list.replaceChildren();
    for (const item of items) {
      const article = document.createElement('article'); article.className = 'feedback-item';
      const meta = document.createElement('div'); meta.className = 'feedback-meta';
      meta.append(text('span',item.state === 'closed' ? '已关闭 / 已处理' : '待讨论','state'+(item.state === 'closed'?' closed':'')));
      meta.append(text('span',`#${item.number} · ${item.user?.login || item.author || 'GitHub 用户'}`));
      const course = section(item.body || '', '课程'); const rating = section(item.body || '', '使用体验评分');
      if (course) meta.append(text('span',course));
      if (/^[1-5]\s*\/\s*5$/.test(rating)) meta.append(text('span','体验 '+rating+' 分'));
      const date = new Date(item.created_at); if (!Number.isNaN(date.getTime())) meta.append(text('span',date.toLocaleDateString('zh-CN')));
      const heading = document.createElement('h3'); const link = document.createElement('a');
      link.href = `https://github.com/${REPO}/issues/${Number(item.number)}`; link.target = '_blank'; link.rel = 'noopener'; link.textContent = item.title; heading.append(link);
      const body = section(item.body || '', '具体建议或使用体验') || (item.body || '').replace(MARKER,'').trim();
      article.append(meta,heading,text('p',body.length > 850 ? body.slice(0,850)+'…（在仓库查看全文）' : body)); list.append(article);
    }
    if (!items.length) list.append(text('p','目前还没有公开反馈。欢迎留下第一条建议。'));
  }
  async function loadFeedback() {
    $('refreshFeed').disabled = true; $('feedStatus').textContent = '正在读取仓库反馈…';
    const controller = new AbortController(); const timeout = setTimeout(() => controller.abort(),15000);
    try {
      const response = await fetch(`https://api.github.com/repos/${REPO}/issues?state=all&sort=created&direction=desc&per_page=100`,{signal:controller.signal,cache:'no-store',headers:{Accept:'application/vnd.github+json'}});
      if (!response.ok) throw Error(`GitHub ${response.status}`);
      const data = await response.json();
      const items = data.filter(x => !x.pull_request && (x.title.startsWith('[建议反馈]') || (x.body || '').includes(MARKER))).slice(0,30);
      render(items); $('feedStatus').textContent = `已读取最近反馈 · ${new Date().toLocaleTimeString('zh-CN')}。点击标题可查看完整讨论。`;
    } catch (_) {
      $('feedbackList').replaceChildren();
      $('feedStatus').textContent = '暂时无法读取 GitHub 反馈，可能是网络或访问频率限制。可以稍后刷新，或点击下方链接直接查看仓库。';
    } finally { clearTimeout(timeout); $('refreshFeed').disabled = false; }
  }
  $('refreshFeed').onclick = loadFeedback;
  loadFeedback();
})();
