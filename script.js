/* ===================================
   AirWave – Script.js
   Scroll animations, navbar, interactions
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===== NAVBAR SCROLL EFFECT =====
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // ===== SCROLL REVEAL =====
  const revealEls = document.querySelectorAll(
    '.feature-card, .why-inner > *, .specs-card, .cta-inner > *, .footer-top > *'
  );

  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Staggered delay for siblings
        const siblings = [...entry.target.parentElement.children];
        const index = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));

  // ===== SMOOTH ACTIVE NAV HIGHLIGHT =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = 'var(--gray-900)';
            link.style.fontWeight = '600';
          } else {
            link.style.fontWeight = '';
          }
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(s => sectionObserver.observe(s));

  // ===== FEATURE CARD TILT EFFECT =====
  const cards = document.querySelectorAll('.feature-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -4;
      const rotY = ((x - cx) / cx) * 4;
      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ===== PARALLAX HERO CIRCLES =====
  const circles = document.querySelectorAll('.circle');
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    circles.forEach((c, i) => {
      const factor = (i + 1) * 0.4;
      c.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  }, { passive: true });

  // ===== HERO SVG MOUSE PARALLAX =====
  const heroVisual = document.getElementById('hero-visual');
  const earphoneSvg = document.getElementById('earphone-illustration');

  if (heroVisual && earphoneSvg) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 12;
      const y = (e.clientY / window.innerHeight - 0.5) * 8;
      earphoneSvg.style.transform = `rotate(${x * 0.3}deg) translate(${x * 0.5}px, ${y * 0.5}px)`;
    }, { passive: true });
  }

  // ===== SPECS CARD HOVER ROW HIGHLIGHT =====
  const specRows = document.querySelectorAll('.spec-row');
  specRows.forEach(row => {
    row.addEventListener('mouseenter', () => {
      row.style.background = 'var(--gray-50)';
      row.style.borderRadius = '8px';
      row.style.paddingLeft = '8px';
      row.style.paddingRight = '8px';
      row.style.marginLeft = '-8px';
      row.style.marginRight = '-8px';
      row.style.transition = 'all 0.2s ease';
    });
    row.addEventListener('mouseleave', () => {
      row.style.background = '';
      row.style.paddingLeft = '';
      row.style.paddingRight = '';
      row.style.marginLeft = '';
      row.style.marginRight = '';
    });
  });

  // ===== BUTTON RIPPLE EFFECT =====
  const buttons = document.querySelectorAll('.btn-primary, .btn-outline');
  buttons.forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        width: ${size}px;
        height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
        background: rgba(255,255,255,0.25);
        transform: scale(0);
        animation: rippleAnim 0.5s ease-out forwards;
        pointer-events: none;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Inject ripple keyframe
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleAnim {
      to { transform: scale(2.5); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  // ===== COUNTER ANIMATION FOR STATS =====
  const statValues = document.querySelectorAll('.stat-value');
  const counters = {
    '36H': { target: 36, suffix: 'H' },
  };

  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent.trim();
        if (counters[text]) {
          const { target, suffix } = counters[text];
          let current = 0;
          const duration = 1200;
          const step = target / (duration / 16);
          const tick = () => {
            current = Math.min(current + step, target);
            el.textContent = Math.round(current) + suffix;
            if (current < target) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
        statObserver.unobserve(el);
      }
    });
  }, { threshold: 1 });

  statValues.forEach(sv => statObserver.observe(sv));

  console.log('🎧 AirWave landing page loaded successfully.');
});
