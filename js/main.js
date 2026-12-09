/**
 * STUDIO NOVÉ — Interactions principales
 * Module ES léger et sans dépendance : navigation, animations au défilement et validation de formulaire.
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileDrawer();
  initSmoothAnchorLinks();
  initActiveSectionHighlight();
  initScrollReveals();
  initFaqAccordion();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. État du header au défilement
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

/* --------------------------------------------------------------------------
   2. Menu mobile
   -------------------------------------------------------------------------- */
function initMobileDrawer() {
  const toggle = document.querySelector('.menu-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  if (!toggle || !drawer) return;

  const setOpen = (isOpen) => {
    toggle.setAttribute('aria-expanded', String(isOpen));
    drawer.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  toggle.addEventListener('click', () => {
    const currentlyOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!currentlyOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   3. Défilement fluide avec compensation du header fixe
   -------------------------------------------------------------------------- */
function initSmoothAnchorLinks() {
  const header = document.querySelector('.site-header');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight + 1;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReduced ? 'auto' : 'smooth',
      });

      if (anchor.hasAttribute('data-focus-form')) {
        const firstInput = targetEl.querySelector('input, select, textarea');
        if (firstInput) {
          window.setTimeout(() => firstInput.focus({ preventScroll: true }), 550);
        }
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. Mise en évidence de la section active
   -------------------------------------------------------------------------- */
function initActiveSectionHighlight() {
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-desktop .nav-link[href^="#"]'));
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('is-active', isMatch);
        });
      });
    },
    {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   5. Apparitions subtiles au défilement
   -------------------------------------------------------------------------- */
function initScrollReveals() {
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (!revealEls.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = entry.target.getAttribute('data-reveal-delay');
        if (delay) {
          entry.target.style.transitionDelay = `${delay}ms`;
        }
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   6. Accordéon FAQ (SEO local & clarté)
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const triggers = document.querySelectorAll('.faq-trigger');
  if (!triggers.length) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Close other open items for a clean editorial rhythm
      triggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          const otherPanel = document.getElementById(other.getAttribute('aria-controls') || '');
          otherPanel?.classList.remove('is-open');
        }
      });

      trigger.setAttribute('aria-expanded', String(!isExpanded));
      panel.classList.toggle('is-open', !isExpanded);
    });
  });
}

/* --------------------------------------------------------------------------
   7. Validation du formulaire de contact (FR)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const statusBox = document.getElementById('form-status');
  const fields = {
    fullName: {
      el: form.querySelector('#full-name'),
      validate: (val) => val.trim().length >= 2 || 'Veuillez indiquer votre nom complet.',
    },
    businessName: {
      el: form.querySelector('#business-name'),
      validate: (val) => val.trim().length >= 2 || 'Veuillez indiquer le nom de votre établissement ou entreprise.',
    },
    email: {
      el: form.querySelector('#email'),
      validate: (val) => {
        const trimmed = val.trim();
        if (!trimmed) return 'Veuillez renseigner votre adresse e-mail.';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        return emailRegex.test(trimmed) || 'Veuillez saisir une adresse e-mail valide.';
      },
    },
    businessType: {
      el: form.querySelector('#business-type'),
      validate: (val) => val.trim() !== '' || 'Veuillez sélectionner votre type d’activité.',
    },
    projectDescription: {
      el: form.querySelector('#project-description'),
      validate: (val) =>
        val.trim().length >= 15 ||
        'Veuillez décrire brièvement votre projet (15 caractères minimum).',
    },
  };

  const setFieldState = (fieldEl, errorMessage) => {
    if (!fieldEl) return;
    const wrapper = fieldEl.closest('.form-field');
    const errorEl = wrapper ? wrapper.querySelector('.field-error') : null;

    if (errorMessage) {
      wrapper?.classList.add('has-error');
      fieldEl.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = errorMessage;
    } else {
      wrapper?.classList.remove('has-error');
      fieldEl.setAttribute('aria-invalid', 'false');
      if (errorEl) errorEl.textContent = '';
    }
  };

  const validateSingle = (key) => {
    const field = fields[key];
    if (!field || !field.el) return true;
    const result = field.validate(field.el.value);
    if (result === true) {
      setFieldState(field.el, '');
      return true;
    }
    setFieldState(field.el, result);
    return false;
  };

  Object.keys(fields).forEach((key) => {
    const el = fields[key].el;
    if (!el) return;

    el.addEventListener('blur', () => validateSingle(key));
    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') === 'true') {
        validateSingle(key);
      }
    });
    el.addEventListener('change', () => {
      if (el.getAttribute('aria-invalid') === 'true') {
        validateSingle(key);
      }
    });
  });

  const STUDIO_EMAIL = 'bonjour.studionove@gmail.com';
  const submitBtn = form.querySelector('button[type="submit"]');
  const defaultBtnHTML = submitBtn ? submitBtn.innerHTML : '';

  const buildMailtoUrl = (data) => {
    const subject = encodeURIComponent(`Nouveau projet — ${data.businessName} (${data.fullName})`);
    const body = encodeURIComponent(
      `Nom complet : ${data.fullName}\n` +
      `Établissement : ${data.businessName}\n` +
      `E-mail : ${data.email}\n` +
      `Type d'activité : ${data.businessType}\n\n` +
      `Description du projet :\n${data.projectDescription}`
    );
    return `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    let firstInvalidEl = null;
    let isValid = true;

    Object.keys(fields).forEach((key) => {
      const ok = validateSingle(key);
      if (!ok) {
        isValid = false;
        if (!firstInvalidEl) firstInvalidEl = fields[key].el;
      }
    });

    if (!isValid) {
      if (statusBox) statusBox.classList.remove('is-visible');
      firstInvalidEl?.focus();
      return;
    }

    const payload = {
      fullName: fields.fullName.el.value.trim(),
      businessName: fields.businessName.el.value.trim(),
      email: fields.email.el.value.trim(),
      businessType: fields.businessType.el.value.trim(),
      projectDescription: fields.projectDescription.el.value.trim(),
    };

    const showStatus = (title, message, mailtoHref = '') => {
      if (!statusBox) return;
      const titleEl = statusBox.querySelector('.form-status-title');
      const textEl = statusBox.querySelector('.form-status-text');
      if (titleEl) titleEl.textContent = title;
      if (textEl) {
        textEl.textContent = message;
        if (mailtoHref) {
          const br = document.createElement('br');
          const link = document.createElement('a');
          link.href = mailtoHref;
          link.textContent = `Ouvrir votre messagerie vers ${STUDIO_EMAIL} →`;
          link.style.display = 'inline-block';
          link.style.marginTop = '0.65rem';
          link.style.textDecoration = 'underline';
          link.style.fontWeight = '500';
          textEl.appendChild(br);
          textEl.appendChild(link);
        }
      }
      statusBox.classList.add('is-visible');
      statusBox.focus();
    };

    const mailtoUrl = buildMailtoUrl(payload);
    const accessKeyInput = form.querySelector('input[name="access_key"]');
    const accessKey = accessKeyInput ? accessKeyInput.value.trim() : '260666d4-2db0-4265-bd60-a5313c24b75b';
    const botcheckInput = form.querySelector('input[name="botcheck"]');

    if (botcheckInput && botcheckInput.checked) {
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Envoi en cours...';
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Nouvelle demande de projet — ${payload.businessName} (STUDIO NOVÉ)`,
          from_name: 'STUDIO NOVÉ — Site Web',
          replyto: payload.email,
          name: payload.fullName,
          email: payload.email,
          etablissement: payload.businessName,
          activite: payload.businessType,
          message: payload.projectDescription,
        }),
      });

      const result = await response.json().catch(() => ({}));
      const succeeded =
        response.ok && (result.success === true || result.success === 'true');

      if (!succeeded) {
        throw new Error(result.message || 'Form submission failed');
      }

      showStatus(
        `Merci ${payload.fullName}.`,
        `Votre demande pour ${payload.businessName} a bien été envoyée à ${STUDIO_EMAIL}. Nous reviendrons vers vous très prochainement.`
      );
      form.reset();
      Object.keys(fields).forEach((key) => setFieldState(fields[key].el, ''));
    } catch {
      window.location.href = mailtoUrl;
      showStatus(
        `Votre messagerie s’ouvre, ${payload.fullName}.`,
        `L’envoi automatique n’a pas pu aboutir — votre message pré-rempli est prêt à être envoyé directement à ${STUDIO_EMAIL}.`,
        mailtoUrl
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = defaultBtnHTML;
      }
    }
  });
}
