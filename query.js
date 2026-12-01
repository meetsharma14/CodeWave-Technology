const queryForm = document.querySelector('#query-form');
const queryStatus = document.querySelector('#query-status');

queryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!queryForm.reportValidity()) return;

  const formData = new FormData(queryForm);
  const submitButton = queryForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Sending…';
  queryStatus.textContent = 'Sending your query securely…';

  fetch('https://formsubmit.co/ajax/meetsharma1569@gmail.com', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({
      name: formData.get('name').trim(),
      phone: formData.get('phone').trim(),
      query: formData.get('query').trim(),
      _subject: `Website query from ${formData.get('name').trim()}`
    })
  })
    .then(async (response) => {
      const result = await response.json();
      if (!response.ok || result.success === false) throw new Error('Submission failed');
      queryForm.reset();
      queryStatus.textContent = 'Thanks! Your query has been sent. Meet will be in touch soon.';
    })
    .catch(() => {
      queryStatus.textContent = 'We could not send your query right now. Please email meetsharma1569@gmail.com.';
    })
    .finally(() => {
      submitButton.disabled = false;
      submitButton.innerHTML = 'Send your query <span>↗</span>';
    });
});
