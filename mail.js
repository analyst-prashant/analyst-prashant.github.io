/* A mailto link does nothing on a computer with no mail app, so every email button offers a choice. */
(function () {
  const address = 'analyst.prashantj@gmail.com';
  const sheet = document.createElement('dialog');
  sheet.className = 'mailer';
  sheet.setAttribute('aria-labelledby', 'mailer-title');
  sheet.innerHTML = `
    <button type="button" class="close" aria-label="Close">×</button>
    <h2 id="mailer-title">Send me a note</h2>
    <p>${address}</p>
    <div class="actions">
      <a data-via="gmail" target="_blank" rel="noopener">Gmail</a>
      <a data-via="outlook" target="_blank" rel="noopener">Outlook</a>
      <a data-via="app">Mail app</a>
      <button type="button" data-via="copy">Copy address</button>
    </div>`;
  const style = document.createElement('style');
  style.textContent = `
    dialog.mailer .actions{gap:10px}
    dialog.mailer .actions>*{border:1px solid #DEDAD0;background:none;border-radius:999px;padding:11px 20px;font:600 14px Inter,sans-serif;color:#161616;text-decoration:none;cursor:pointer}
    dialog.mailer .actions>*:hover{background:#0F766E;border-color:#0F766E;color:#F7F5F0}`;
  document.head.append(style);
  document.body.append(sheet);

  const link = name => sheet.querySelector(`[data-via="${name}"]`);
  const copy = link('copy');

  document.addEventListener('click', event => {
    const a = event.target.closest('a[href^="mailto:"]');
    if (!a || sheet.contains(a)) return;
    event.preventDefault();
    const subject = new URLSearchParams(a.href.split('?')[1] || '').get('subject') || '';
    const to = encodeURIComponent(address), su = encodeURIComponent(subject);
    link('gmail').href = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}`;
    link('outlook').href = `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${su}`;
    link('app').href = `mailto:${address}` + (su ? `?subject=${su}` : '');
    copy.textContent = 'Copy address';
    sheet.showModal();
  });
  copy.addEventListener('click', () => {
    navigator.clipboard.writeText(address).then(
      () => { copy.textContent = 'Copied ✓'; },
      () => { copy.textContent = 'Select the address above'; });
  });
  sheet.querySelector('.close').addEventListener('click', () => sheet.close());
  sheet.addEventListener('click', event => { if (event.target === sheet) sheet.close(); });
})();
