/* Contact form. Sends to Web3Forms (free), which emails each enquiry on.
   Paste the access key from web3forms.com into ACCESS_KEY. Until then the form says it isn't connected yet. */
{
  const ACCESS_KEY = '174fb061-3f88-45d6-b483-f4a6a8f0a2f9';
  const form = document.getElementById('cform');
  const status = document.getElementById('f-status');
  const btn = document.getElementById('f-send');
  const say = (msg, kind) => { status.textContent = msg; status.dataset.kind = kind || ''; };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); say('Please fill in your name, email and message.', 'err'); return; }
    if (!ACCESS_KEY) { say('Thanks. This form isn\'t connected yet, so your message wasn\'t sent.', 'err'); return; }
    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) return;
    btn.disabled = true; say('Sending…');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, access_key: ACCESS_KEY,
          subject: 'Website enquiry from ' + (data.name || 'a visitor'),
          from_name: 'primarypowerservices.com.au' })
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.success) { form.reset(); say('Thanks, your message has been sent. We\'ll be in touch.', 'ok'); }
      else say('Sorry, that didn\'t send. Please try again in a minute.', 'err');
    } catch { say('Sorry, that didn\'t send. Please check your connection and try again.', 'err'); }
    btn.disabled = false;
  });
}
