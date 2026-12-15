// Tab switching, BibTeX copy, and Scroll-to-top button
document.addEventListener('DOMContentLoaded', () => {
  // Interactive figure tabs
  document.querySelectorAll('[data-tab-group]').forEach(group => {
    const buttons = group.querySelectorAll('.tab-btn');
    const panels = group.querySelectorAll('.tab-panel');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab-target');
        buttons.forEach(b => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        panels.forEach(p => {
          p.classList.toggle('is-active', p.getAttribute('data-tab-panel') === target);
        });
      });
    });
  });

  // One-click BibTeX copy
  const copyBtn = document.getElementById('copyBibBtn');
  const bibCode = document.getElementById('bibtexCode');
  if (copyBtn && bibCode) {
    copyBtn.addEventListener('click', async () => {
      const text = bibCode.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      copyBtn.classList.add('is-copied');
      copyBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        copyBtn.textContent = 'Copy';
      }, 1800);
    });
  }

  // Scroll-to-top button
  const scrollBtn = document.getElementById('scrollTopBtn');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('is-visible', window.scrollY > 420);
    }, { passive: true });
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
