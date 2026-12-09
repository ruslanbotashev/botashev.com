const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');

function getActiveTheme() {
  const current = root.dataset.theme;
  if (current === 'dark' || current === 'light') return current;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function syncThemeControl(theme) {
  if (!themeToggle) return;
  const isDark = theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
}

syncThemeControl(getActiveTheme());

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = getActiveTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage may be unavailable in private contexts.
    }
    syncThemeControl(next);
  });
}

if (window.matchMedia) {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', (event) => {
    let saved = null;
    try {
      saved = localStorage.getItem('theme');
    } catch {
      saved = null;
    }
    if (saved !== 'light' && saved !== 'dark') {
      const next = event.matches ? 'dark' : 'light';
      root.dataset.theme = next;
      syncThemeControl(next);
    }
  });
}

// Legacy ?case=... redirect support on homepage
const incoming = new URL(window.location.href);
const legacyCase = incoming.searchParams.get('case');

if (legacyCase) {
  const caseLink = [...document.querySelectorAll('[data-case]')]
    .find((link) => link.dataset.case === legacyCase);

  if (caseLink) {
    const destination = new URL(caseLink.href);
    incoming.searchParams.delete('case');
    destination.search = incoming.search;
    window.location.replace(destination);
  }
}

// Copy email helper
const copyButton = document.querySelector('.copy-email');
const address = document.querySelector('#email-address');
const status = document.querySelector('.copy-status');

if (copyButton && address && status && navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      status.textContent = 'Copied.';
    } catch {
      status.textContent = 'Select the email address to copy it.';
    }
  });
}
