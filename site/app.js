const incoming = new URL(window.location.href);
const legacyCase = incoming.searchParams.get('case');

if (legacyCase) {
  const caseLink = [...document.querySelectorAll('#work [data-case]')]
    .find(link => link.dataset.case === legacyCase);

  if (caseLink) {
    const destination = new URL(caseLink.href);
    incoming.searchParams.delete('case');
    destination.search = incoming.search;
    window.location.replace(destination);
  }
}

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

const edgeflow = document.getElementById('inside-edgeflow');
if (edgeflow) {
  const controls = edgeflow.querySelector('.edgeflow-modes');
  const buttons = controls.querySelectorAll('[data-edgeflow-mode]');
  const views = edgeflow.querySelectorAll('[data-edgeflow-view]');

  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;

      for (const control of buttons) control.setAttribute('aria-pressed', String(control === button));
      for (const view of views) {
        const selected = view.dataset.edgeflowView === button.dataset.edgeflowMode;
        view.hidden = !selected;
        view.classList.toggle('edgeflow-transition', selected);
      }
    });
  }

  controls.hidden = false;
}
