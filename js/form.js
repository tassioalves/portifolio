// Wait for EmailJS to load before initializing
document.addEventListener('DOMContentLoaded', () => {
  const emailjsReady = typeof emailjs !== 'undefined';
  if (emailjsReady) {
    emailjs.init("iHLxnFLPHAhy_xLaU");
  } else {
    console.error('EmailJS não carregou (bloqueador de anúncios ou falha de rede).');
  }

  const contatoForm = document.querySelector('.contato-form');
  if (!contatoForm) return;

  contatoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!emailjsReady) {
      showToast('Erro', 'Não foi possível enviar agora. Me chame por email ou LinkedIn.', 'error');
      return;
    }

    const submitButton = contatoForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Enviando...';

    const serviceID = 'service_port_tassio';
    const templateID = 'template_tvl8pvk';

    const templateParams = {
      name: contatoForm.querySelector('[name="nome"]').value,
      email: contatoForm.querySelector('[name="email"]').value,
      message: contatoForm.querySelector('[name="mensagem"]').value
    };

    emailjs.send(serviceID, templateID, templateParams)
      .then(() => {
        showToast('Sucesso!', 'Mensagem enviada com sucesso!', 'success');
        if (typeof trackEvent === 'function') trackEvent('generate_lead', { method: 'formulario_contato' });
        contatoForm.reset();
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      })
      .catch((error) => {
        showToast('Erro', 'Erro ao enviar mensagem. Tente novamente.', 'error');
        if (typeof trackEvent === 'function') trackEvent('form_error', { method: 'formulario_contato' });
        console.error('Error:', error);
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
      });
  });
});
