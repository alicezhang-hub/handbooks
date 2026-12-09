(() => {
  const script = document.currentScript;
  if (!script || document.querySelector('.handbooks-feedback-entry')) return;
  const url = new URL('index.html', script.src);
  url.searchParams.set('course', script.dataset.course || 'general');
  if (location.protocol === 'https:' && !['localhost', '127.0.0.1'].includes(location.hostname)) {
    url.searchParams.set('page', location.href);
  }
  const link = document.createElement('a');
  link.className = 'handbooks-feedback-entry';
  link.href = url.href;
  link.textContent = '建议反馈';
  link.setAttribute('aria-label', '提交改进建议或使用体验评价');
  link.addEventListener('click', () => {
    if (location.protocol === 'https:' && !['localhost', '127.0.0.1'].includes(location.hostname)) {
      url.searchParams.set('page', location.href);
      link.href = url.href;
    }
  });
  const css = document.createElement('style');
  css.textContent = '.handbooks-feedback-entry{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;padding:7px 13px;margin:5px 0;border:1px solid currentColor;border-radius:7px;color:inherit;font:16px/1.5 "Microsoft YaHei",sans-serif;text-decoration:none;white-space:nowrap}.handbooks-feedback-entry:hover{background:#60708018}.handbooks-feedback-entry:focus-visible{outline:3px solid #a8791f;outline-offset:3px}@media print{.handbooks-feedback-entry{display:none!important}}';
  document.head.append(css);
  const target = document.querySelector('.book-tools') || document.querySelector('.topbar') || document.querySelector('header');
  if (target) target.append(link);
  else { link.style.cssText = 'position:fixed;right:18px;bottom:80px;z-index:80;background:white;color:#20373f'; document.body.append(link); }
})();
