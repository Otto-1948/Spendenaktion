// Account for the sticky menu wrapping onto multiple rows on small screens.
const header = document.querySelector('.mitbewegen');
const latestUpdate = document.getElementById('aktuell-2026-12-30');

if (header && latestUpdate) {
  const updateOffset = () => {
    latestUpdate.style.scrollMarginTop = header.offsetHeight + 'px';
  };
  updateOffset();
  if ('ResizeObserver' in window) {
    new ResizeObserver(updateOffset).observe(header);
  }
}

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const toast = document.querySelector('.toast');

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2200);
}

document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const target = document.querySelector(button.dataset.copy);
    if (!target) return;

    const text = target.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      showToast('IBAN wurde kopiert.');
    } catch {
      showToast('Kopieren nicht möglich. Bitte markieren Sie die IBAN.');
    }
  });
});
