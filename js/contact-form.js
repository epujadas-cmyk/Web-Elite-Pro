(function() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalHTML = submitBtn ? submitBtn.innerHTML : null;
    if (submitBtn) submitBtn.setAttribute('disabled', 'true');
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        const successMsg = document.getElementById('success-msg');
        if (successMsg) successMsg.classList.remove('hidden');
        form.reset();
      } else {
        alert('No se pudo enviar el formulario. Por favor escribinos directamente a elinapujadas@gmail.com');
      }
    } catch (err) {
      alert('No se pudo enviar el formulario. Por favor escribinos directamente a elinapujadas@gmail.com');
    } finally {
      if (submitBtn) submitBtn.removeAttribute('disabled');
    }
  });
})();
