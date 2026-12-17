// =========================================================
// DD Costruzioni — interazioni base
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  // Anno corrente nel footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menu mobile
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.classList.toggle('active', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Ombra dell'header quando si scrolla
  const header = document.getElementById('header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Evidenzia link di navigazione attivo durante lo scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');

  if (sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px' });

    sections.forEach(section => navObserver.observe(section));
  }

  // Reveal degli elementi durante lo scroll
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  // ---------- Lightbox portfolio ----------
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const photoButtons = Array.from(document.querySelectorAll('.work-photo'));

  let currentGroup = [];
  let currentIndex = 0;

  const openLightbox = (groupName, index) => {
    currentGroup = photoButtons.filter(btn => btn.dataset.group === groupName);
    currentIndex = index;
    showCurrent();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const showCurrent = () => {
    const btn = currentGroup[currentIndex];
    if (!btn) return;
    lightboxImg.src = btn.dataset.full;
    lightboxImg.alt = btn.dataset.caption || '';
    lightboxCaption.textContent = btn.dataset.caption || '';
    lightboxNav();
  };

  const lightboxNav = () => {
    const multi = currentGroup.length > 1;
    lightboxPrev.style.display = multi ? 'flex' : 'none';
    lightboxNext.style.display = multi ? 'flex' : 'none';
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
  };

  photoButtons.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      const groupName = btn.dataset.group;
      const groupBtns = photoButtons.filter(b => b.dataset.group === groupName);
      const idx = groupBtns.indexOf(btn);
      openLightbox(groupName, idx);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  lightboxPrev.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + currentGroup.length) % currentGroup.length;
    showCurrent();
  });
  lightboxNext.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % currentGroup.length;
    showCurrent();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxPrev.click();
    if (e.key === 'ArrowRight') lightboxNext.click();
  });

  // ---------- Form contatti (Web3Forms) ----------
  // Invio "classico" del form (il browser naviga verso Web3Forms e torna
  // indietro tramite il campo "redirect"): niente fetch/CORS da gestire.
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      // Finché non c'è una access key Web3Forms valida il modulo prepara un
      // messaggio WhatsApp: prima le richieste non arrivavano a nessuno.
      const key = contactForm.elements.access_key.value;
      if (!/^[0-9a-f-]{36}$/i.test(key)) {
        e.preventDefault();
        const campi = ['Nome', 'Telefono', 'Email', 'Tipo di lavoro', 'Messaggio'];
        const righe = campi.map(c => `${c}: ${contactForm.elements[c].value.trim()}`);
        const testo = ['Buongiorno, vorrei un preventivo.', ...righe].join('\n');
        window.location.href = `https://wa.me/393898839109?text=${encodeURIComponent(testo)}`;
        return;
      }
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Invio in corso...';
    });
  }

  // Messaggio di conferma al ritorno da Web3Forms (via ?inviato=contatti nell'URL)
  const params = new URLSearchParams(window.location.search);
  if (params.get('inviato') === 'contatti') {
    const note = document.getElementById('form-note');
    if (note) {
      note.textContent = 'Grazie! La tua richiesta è stata inviata, ti risponderemo al più presto.';
      note.classList.add('success');
    }
    window.history.replaceState({}, '', window.location.pathname + window.location.hash);
  }
});
