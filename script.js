document.documentElement.classList.add('js');

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
    mainNav.classList.toggle('is-open', !isOpen);
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Abrir menu');
      mainNav.classList.remove('is-open');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || menuToggle.getAttribute('aria-expanded') !== 'true') return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    mainNav.classList.remove('is-open');
    menuToggle.focus();
  });
}

const leadForm = document.querySelector('#lead-form');
const formStatus = document.querySelector('#form-status');

if (leadForm) {
  leadForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!leadForm.reportValidity()) return;

    const formData = new FormData(leadForm);
    const name = String(formData.get('name') || '').trim();
    const business = String(formData.get('business') || '').trim();
    const goal = String(formData.get('goal') || '').trim();
    const selectedChannels = String(formData.get('plan') || '').trim();
    const channelLabels = {
      google: 'Google Ads',
      meta: 'Meta Ads',
      integrado: 'Google Ads + Meta Ads',
    };
    const message = [
      'Olá! Vim pelo site da Agency Ads e gostaria de conversar sobre anúncios para minha clínica de estética.',
      '',
      `Nome: ${name}`,
      `Clínica, especialidade e cidade: ${business}`,
      `O que a clínica quer melhorar: ${goal}`,
      `Canais que quero avaliar: ${channelLabels[selectedChannels] || 'Ainda não defini'}`,
    ].join('\n');
    const whatsappUrl = `https://wa.me/5577988180629?text=${encodeURIComponent(message)}`;
    const whatsappWindow = window.open(whatsappUrl, '_blank');

    if (whatsappWindow) {
      whatsappWindow.opener = null;
      formStatus.textContent = 'Abrimos uma mensagem com suas respostas. Revise e toque em Enviar no WhatsApp para concluir.';
      return;
    }

    formStatus.textContent = 'O navegador bloqueou a nova janela. Use este link para continuar: ';
    const fallbackLink = document.createElement('a');
    fallbackLink.href = whatsappUrl;
    fallbackLink.target = '_blank';
    fallbackLink.rel = 'noopener noreferrer';
    fallbackLink.textContent = 'Abrir WhatsApp';
    formStatus.append(fallbackLink);
  });
}

const year = document.querySelector('#current-year');
if (year) year.textContent = String(new Date().getFullYear());

const floatingWhatsapp = document.querySelector('.whatsapp-float');
if (floatingWhatsapp && leadForm) {
  let whatsappUpdateFrame = 0;
  const updateFloatingWhatsapp = () => {
    const buttonRect = floatingWhatsapp.getBoundingClientRect();
    const blockers = [leadForm, ...document.querySelectorAll('.button')];
    const overlapsInteractiveContent = blockers.some((blocker) => {
      if (blocker.getClientRects().length === 0) return false;
      const blockerRect = blocker.getBoundingClientRect();
      return buttonRect.left < blockerRect.right && buttonRect.right > blockerRect.left &&
        buttonRect.top < blockerRect.bottom && buttonRect.bottom > blockerRect.top;
    });
    floatingWhatsapp.classList.toggle('is-hidden', overlapsInteractiveContent);
    floatingWhatsapp.setAttribute('aria-hidden', String(overlapsInteractiveContent));
  };
  const scheduleWhatsappUpdate = () => {
    if (whatsappUpdateFrame) return;
    whatsappUpdateFrame = window.requestAnimationFrame(() => {
      whatsappUpdateFrame = 0;
      updateFloatingWhatsapp();
    });
  };
  window.addEventListener('scroll', scheduleWhatsappUpdate, { passive: true });
  window.addEventListener('resize', scheduleWhatsappUpdate);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', scheduleWhatsappUpdate);
  scheduleWhatsappUpdate();
}

const revealItems = document.querySelectorAll('.reveal');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}
