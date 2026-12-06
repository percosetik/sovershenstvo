(() => {
  const PHONE_WA = '79622020991';
  const cards = Array.from(document.querySelectorAll('.accordion-card'));

  /**
   * Synchronize ARIA attributes, inert state, and prefilled WhatsApp URLs.
   * @param {HTMLElement} card
   * @param {boolean} isOpen
   */
  function setCardState(card, isOpen) {
    const trigger = card.querySelector('.accordion-trigger');
    const panel = card.querySelector('.accordion-panel');

    card.classList.toggle('is-open', isOpen);
    if (trigger) {
      trigger.setAttribute('aria-expanded', String(isOpen));
    }
    if (panel) {
      panel.setAttribute('aria-hidden', String(!isOpen));
      if ('inert' in panel) {
        panel.inert = !isOpen;
      }
      const focusables = panel.querySelectorAll('a, button');
      focusables.forEach((el) => {
        if (isOpen) {
          el.removeAttribute('tabindex');
        } else {
          el.setAttribute('tabindex', '-1');
        }
      });
    }
  }

  cards.forEach((card) => {
    const trigger = card.querySelector('.accordion-trigger');
    const waLink = card.querySelector('.js-whatsapp-proc');
    const procName = card.dataset.procedure;

    if (waLink && procName) {
      const message = `Здравствуйте! Хочу узнать подробнее про процедуру «${procName}»`;
      waLink.href = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(message)}`;
    }

    const initiallyOpen = card.classList.contains('is-open');
    setCardState(card, initiallyOpen);

    if (trigger) {
      trigger.addEventListener('click', () => {
        const nextOpen = !card.classList.contains('is-open');
        setCardState(card, nextOpen);
      });
    }
  });

  // Floating sticky bar visibility on mobile
  const stickyBar = document.getElementById('mobile-sticky-bar');
  const heroActions = document.getElementById('hero-actions');
  const contactsSection = document.getElementById('contacts');

  if (stickyBar && heroActions && contactsSection && 'IntersectionObserver' in window) {
    let heroVisible = true;
    let contactsVisible = false;

    const updateStickyBar = () => {
      const shouldShow = !heroVisible && !contactsVisible;
      stickyBar.classList.toggle('is-visible', shouldShow);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === heroActions) {
            heroVisible = entry.isIntersecting;
          } else if (entry.target === contactsSection) {
            contactsVisible = entry.isIntersecting;
          }
        });
        updateStickyBar();
      },
      {
        threshold: 0.08,
      }
    );

    observer.observe(heroActions);
    observer.observe(contactsSection);
  }
})();
