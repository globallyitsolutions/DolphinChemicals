// scripts.js — minimal, idempotent, accessible interaction handlers
(function () {
  if (window.__DOLPHIN_SCRIPTS_LOADED) return;
  window.__DOLPHIN_SCRIPTS_LOADED = true;

  // Ensure SITE_CONFIG is present
  const cfg = window.SITE_CONFIG || {};

  // Utility: safe query
  const $ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // WhatsApp Handler (delegated)
  function handleWhatsAppClick(e) {
    const el = e.currentTarget || this;
    const msg = (el.dataset && el.dataset.message) || 'Hello, I would like to enquire with Dolphin Chemicals.';
    const waNum = cfg.whatsappNumber;
    if (!waNum) {
      // Fallback: no-op
      console.warn('WhatsApp number not configured');
      return;
    }
    const wa = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
    window.open(wa, '_blank', 'noopener,noreferrer');
  }

  // Call Handler
  function handleCallClick(e) {
    const el = e.currentTarget || this;
    const phone = cfg.contactPhone;
    if (!phone) {
      console.warn('Contact phone not configured');
      return;
    }
    window.location.href = `tel:${phone}`;
  }

  // Attach handlers to elements with data-action
  function attachContactHandlers(root = document) {
    // WhatsApp
    $("[data-action='whatsapp']", root).forEach(el => {
      // avoid double-binding
      if (el.__bound_whatsapp) return;
      el.addEventListener('click', function (ev) { ev.preventDefault(); handleWhatsAppClick.call(this, ev); });
      el.__bound_whatsapp = true;
    });

    // Call
    $("[data-action='call']", root).forEach(el => {
      if (el.__bound_call) return;
      el.addEventListener('click', function (ev) { ev.preventDefault(); handleCallClick.call(this, ev); });
      el.__bound_call = true;
    });
  }

  // Mobile menu toggle
  (function menuToggle() {
    const menu = document.getElementById('menu');
    const nav = document.getElementById('nav');
    if (!menu || !nav) return;
    if (menu.__bound_menu) return;
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', open);
      // prevent body scroll when nav open
      document.body.classList.toggle('nav-open', open);
    });

    // Close nav when clicking links
    $('nav a', nav).forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      });
    });

    menu.__bound_menu = true;
  })();

  // Accessible accordion for details elements fallback
  (function accessibleDetails() {
    // Native <details> is fine; ensure keyboard usability and aria
    const details = $('details');
    details.forEach(d => {
      const summary = d.querySelector('summary');
      if (!summary) return;
      summary.setAttribute('role', 'button');
      summary.setAttribute('tabindex', '0');
      // keyboard toggle
      summary.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          d.open = !d.open;
        }
      });
    });
  })();

  // Contact form handler — degrades to WhatsApp link
  (function contactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    if (form.__bound_form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('name') || {}).value || '';
      const company = (document.getElementById('company') || {}).value || '';
      const phone = (document.getElementById('phone') || {}).value || '';
      const enquiry = (document.getElementById('enquiry') || {}).value || '';
      const msg = `Hi Dolphin Chemicals,\n\nName: ${name}\nCompany: ${company}\nPhone: ${phone}\n\nProduct Enquiry: ${enquiry}`;
      const waNum = cfg.whatsappNumber;
      if (!waNum) { console.warn('WhatsApp number not configured'); return; }
      const wa = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
      window.open(wa, '_blank', 'noopener,noreferrer');
      form.reset();
    });
    form.__bound_form = true;
  })();

  // Spotlight product card interaction (desktop only), respects reduced-motion
  (function spotlightCards() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cards = document.querySelectorAll('.product-card');
    if (!cards.length) return;

    attachContactHandlers(document);

    if (!canHover || prefersReduced) return; // no tilt/shimmer if not allowed

    cards.forEach(card => {
      if (card.__spotlight_bound) return;

      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rx = (y * 6).toFixed(2);
        const ry = (-x * 10).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
        // update glow position
        const px = e.clientX - rect.left;
        const py = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', px + 'px');
        card.style.setProperty('--mouse-y', py + 'px');
      };

      const onLeave = () => {
        card.style.transform = '';
        card.style.setProperty('--mouse-x', '50%');
        card.style.setProperty('--mouse-y', '50%');
      };

      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      card.__spotlight_bound = true;
    });
  })();

  // Scroll reveal (simple, minimal)
  (function scrollReveal() {
    if (!('IntersectionObserver' in window)) return;
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(el => io.observe(el));
  })();

  // Initial attach of contact handlers
  attachContactHandlers(document);

  // Expose a small API for future use
  window.DolphinUI = {
    attachContactHandlers
  };
})();
