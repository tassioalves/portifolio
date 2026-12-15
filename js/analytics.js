// Google Analytics 4
// Cole aqui o ID da sua propriedade GA4 (formato "G-XXXXXXXXXX").
// Enquanto estiver vazio, nada é carregado e nenhum dado é enviado.
const GA_MEASUREMENT_ID = 'G-2WDQSDPMDE';

window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }

if (GA_MEASUREMENT_ID) {
  const gaScript = document.createElement('script');
  gaScript.async = true;
  gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(gaScript);

  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);
}

// Envia um evento personalizado ao GA4 (não faz nada se o GA não estiver configurado)
function trackEvent(name, params = {}) {
  if (!GA_MEASUREMENT_ID) return;
  gtag('event', name, params);
}

// Cliques em links de contato e links externos
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href]');
  if (!link) return;

  const href = link.getAttribute('href');

  if (href.startsWith('mailto:')) {
    trackEvent('contact_click', { method: 'email' });
  } else if (href.startsWith('tel:')) {
    trackEvent('contact_click', { method: 'phone' });
  } else if (/^https?:\/\//.test(href) && link.hostname !== location.hostname) {
    let destination = 'outro';
    if (link.hostname.includes('linkedin.com')) destination = 'linkedin';
    else if (link.hostname.includes('github.com')) destination = 'github';
    else if (link.hostname.includes('instagram.com')) destination = 'instagram';

    const card = link.closest('.projeto-card');
    const inModal = link.closest('.modal');
    let project = '';
    if (card) project = card.querySelector('h3')?.textContent || '';
    else if (inModal) project = document.getElementById('modalTitle')?.textContent || '';

    trackEvent('outbound_click', { destination, link_url: link.href, project });
  }
});
