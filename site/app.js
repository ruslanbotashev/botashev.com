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
