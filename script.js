/* ============================================================
   MAZIYA CARWASH — script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ══════════════════════════════════════════════════════════
     NAVBAR — scroll effect + active link tracking
  ══════════════════════════════════════════════════════════ */
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  function onScroll() {
    // Sticky glass effect
    navbar.classList.toggle('scrolled', window.scrollY > 50);

    // Highlight active section link
    const scrollPos = window.scrollY + navbar.offsetHeight + 80;
    document.querySelectorAll('section[id]').forEach(section => {
      const link = document.querySelector(`.nav-link[href="#${section.id}"]`);
      if (!link) return;
      const inView = scrollPos >= section.offsetTop &&
                     scrollPos < section.offsetTop + section.offsetHeight;
      link.classList.toggle('active', inView);
    });

    // Floating buttons visibility
    const show = window.scrollY > 300;
    document.querySelectorAll('.float-btn').forEach(btn => {
      btn.classList.toggle('visible', show);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load


  /* ══════════════════════════════════════════════════════════
     MOBILE MENU
  ══════════════════════════════════════════════════════════ */
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navLinks');

  function closeMenu() {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close when a link is clicked
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });


  /* ══════════════════════════════════════════════════════════
     SMOOTH SCROLL — offset for fixed navbar
  ══════════════════════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight - 10;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ══════════════════════════════════════════════════════════
     INTERSECTION OBSERVER — reveal animations
  ══════════════════════════════════════════════════════════ */

  // Service cards stagger
  const serviceCards = document.querySelectorAll('.service-card');
  const cardObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = parseInt(entry.target.getAttribute('data-delay') || 0);
      setTimeout(() => entry.target.classList.add('visible'), delay);
      cardObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  serviceCards.forEach(card => cardObserver.observe(card));

  // Generic fade-up reveal for reviews, contact items, location items
  const revealEls = document.querySelectorAll(
    '.review-card, .location-item, .about-feature, .contact-item, .sdb-col'
  );
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.style.transition = `opacity 0.55s ease ${i * 0.07}s, transform 0.55s ease ${i * 0.07}s`;
      el.style.opacity    = '1';
      el.style.transform  = 'translateY(0)';
      revealObserver.unobserve(el);
    });
  }, { threshold: 0.1 });

  revealEls.forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(24px)';
    revealObserver.observe(el);
  });


  /* ══════════════════════════════════════════════════════════
     CONTACT FORM — submission handler
  ══════════════════════════════════════════════════════════ */
  const form        = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      const btn = form.querySelector('button[type="submit"]');
      btn.disabled     = true;
      btn.innerHTML    = '<i class="fas fa-spinner fa-spin"></i> Sending…';

      // Simulate sending (replace with Formspree / EmailJS endpoint)
      setTimeout(() => {
        btn.disabled  = false;
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        formSuccess.classList.add('show');
        form.reset();
        setTimeout(() => formSuccess.classList.remove('show'), 5000);
      }, 1500);
    });
  }


  /* ══════════════════════════════════════════════════════════
     NUMBER COUNTER ANIMATION — hero stats
  ══════════════════════════════════════════════════════════ */
  function animateCounter(el, target, duration = 1800) {
    const isDecimal = String(target).includes('.');
    const start     = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value    = eased * target;
      el.textContent = isDecimal ? value.toFixed(1) : Math.round(value);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const statNums = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el  = entry.target;
      const raw = el.textContent.trim();
      const num = parseFloat(raw);
      if (!isNaN(num)) animateCounter(el, num);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => counterObserver.observe(el));


  /* ══════════════════════════════════════════════════════════
     NAVBAR LINK HOVER — underline slide effect
  ══════════════════════════════════════════════════════════ */
  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
      if (!link.classList.contains('active')) {
        link.style.color = 'var(--white)';
      }
    });
    link.addEventListener('mouseleave', () => {
      if (!link.classList.contains('active')) {
        link.style.color = '';
      }
    });
  });


  /* ══════════════════════════════════════════════════════════
     SERVICE CARDS — tilt effect on mouse move
  ══════════════════════════════════════════════════════════ */
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const cx     = rect.width  / 2;
      const cy     = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -6;
      const rotateY = ((x - cx) / cx) *  6;
      card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });


  /* ══════════════════════════════════════════════════════════
     REVIEW CARDS — auto scroll / carousel on mobile
  ══════════════════════════════════════════════════════════ */
  const reviewsGrid = document.querySelector('.reviews-grid');
  if (reviewsGrid && window.innerWidth < 640) {
    let index = 0;
    const cards = reviewsGrid.querySelectorAll('.review-card');
    if (cards.length > 1) {
      setInterval(() => {
        index = (index + 1) % cards.length;
        cards.forEach((c, i) => {
          c.style.opacity   = i === index ? '1' : '0.3';
          c.style.transform = i === index ? 'scale(1.03)' : 'scale(0.97)';
          c.style.transition = 'all 0.5s ease';
        });
      }, 3500);
    }
  }


  /* ══════════════════════════════════════════════════════════
     SECTION ENTRANCE — hero content stagger on load
  ══════════════════════════════════════════════════════════ */
  const heroItems = document.querySelectorAll(
    '.hero-badge, .hero-title, .hero-tagline, .hero-desc, .hero-buttons, .hero-stats'
  );
  heroItems.forEach((el, i) => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.7s ease ${i * 0.12}s, transform 0.7s ease ${i * 0.12}s`;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.opacity   = '1';
        el.style.transform = 'translateY(0)';
      });
    });
  });


  /* ══════════════════════════════════════════════════════════
     ABOUT VISUAL — stat cards entrance
  ══════════════════════════════════════════════════════════ */
  const avStats = document.querySelectorAll('.av-stat');
  const avObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      avStats.forEach((stat, i) => {
        setTimeout(() => {
          stat.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          stat.style.opacity    = '1';
          stat.style.transform  = 'translateY(0)';
        }, i * 120);
      });
      avObserver.disconnect();
    });
  }, { threshold: 0.2 });

  avStats.forEach(stat => {
    stat.style.opacity   = '0';
    stat.style.transform = 'translateY(20px)';
  });
  const aboutSection = document.querySelector('.about');
  if (aboutSection) avObserver.observe(aboutSection);


  /* ══════════════════════════════════════════════════════════
     SCROLL PROGRESS BAR
  ══════════════════════════════════════════════════════════ */
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed; top: 0; left: 0; height: 3px; width: 0%;
    background: linear-gradient(90deg, var(--accent), var(--accent-light));
    z-index: 9999; transition: width 0.1s linear;
    box-shadow: 0 0 8px rgba(201,168,76,0.6);
  `;
  document.body.prepend(progressBar);

  window.addEventListener('scroll', () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = pct + '%';
  }, { passive: true });


  /* ══════════════════════════════════════════════════════════
     BACK TO TOP — hero scroll button pulse
  ══════════════════════════════════════════════════════════ */
  const heroScroll = document.querySelector('.hero-scroll');
  if (heroScroll) {
    heroScroll.style.animation = 'bounce 2.2s infinite';
  }

});
