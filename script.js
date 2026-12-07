document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const navbar = document.querySelector('.navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('open');
    });
  }

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (navLinks) navLinks.classList.remove('open');
      if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const sections = document.querySelectorAll('main section[id], header[id]');
  const updateActiveLink = () => {
    const scrollPosition = window.scrollY + 140;
    let currentId = 'home';

    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop) {
        currentId = section.id;
      }
    });

    document.querySelectorAll('.nav-link').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 20);
    updateActiveLink();

    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress) {
      scrollProgress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
    }
    backToTop?.classList.toggle('visible', window.scrollY > 600);
  });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  updateActiveLink();

  const typedText = document.getElementById('typedText');
  const phrases = ['Social Media Manager', 'Video Editor', 'Graphic Designer', 'Data Entry Specialist', 'Web Designer', 'Web Developer'];
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const typeLoop = () => {
    if (!typedText) return;
    const currentPhrase = phrases[phraseIndex];
    typedText.textContent = deleting
      ? currentPhrase.substring(0, charIndex--)
      : currentPhrase.substring(0, charIndex++);

    if (!deleting && charIndex === currentPhrase.length + 1) {
      deleting = true;
      setTimeout(typeLoop, 1000);
      return;
    }

    if (deleting && charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }

    setTimeout(typeLoop, deleting ? 50 : 90);
  };

  typeLoop();

  if (window.AOS) {
    AOS.init({ duration: 700, once: true, offset: 100 });
  }

  document.querySelectorAll('.filter-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      document.querySelectorAll('.project-card').forEach((card) => {
        card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
      });
    });
  });

  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', (event) => {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
      cursorGlow.style.opacity = '1';
    });
    document.addEventListener('mouseleave', () => {
      cursorGlow.style.opacity = '0';
    });

    document.querySelectorAll('.project-card, .service-card, .certificate-card, .tool-pill').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(800px) rotateX(${y * -4}deg) rotateY(${x * 4}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  const statCounters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count || 0);
      const original = el.textContent;
      const suffix = original.includes('%') ? '%' : original.includes('+') ? '+' : '';
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 35));
      const timer = setInterval(() => {
        current = Math.min(target, current + step);
        el.textContent = `${current}${suffix}`;
        if (current >= target) clearInterval(timer);
      }, 35);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  statCounters.forEach((counter) => counterObserver.observe(counter));

  const progressBars = document.querySelectorAll('.progress-fill');
  const progressObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const value = el.getAttribute('data-progress') || '80';
          el.style.width = `${value}%`;
          progressObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.35 }
  );
  progressBars.forEach((bar) => progressObserver.observe(bar));

  const projectModal = document.getElementById('projectModal');
  const projectModalClose = document.getElementById('projectModalClose');
  const projectModalImg = document.getElementById('projectModalImg');

  const openProjectModal = (title, image) => {
    if (!projectModal || !projectModalImg) return;
    projectModalImg.src = image;
    projectModalImg.alt = title;
    projectModal.setAttribute('aria-hidden', 'false');
  };

  const closeProjectModal = () => {
    projectModal?.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.preview-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const card = button.closest('.project-card');
      const title = card?.querySelector('h3')?.textContent || 'Project';
      const image = card?.querySelector('img')?.src || '';
      openProjectModal(title, image);
    });
  });

  projectModalClose?.addEventListener('click', closeProjectModal);
  projectModal?.addEventListener('click', (event) => {
    if (event.target === projectModal) closeProjectModal();
  });

  const certModal = document.getElementById('certModal');
  const certModalClose = document.getElementById('certModalClose');
  const certModalImg = document.getElementById('certModalImg');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalDescription = document.getElementById('certModalDescription');

  const openCertModal = (title, image, description) => {
    if (!certModal || !certModalImg) return;
    certModalImg.src = image;
    certModalImg.alt = title;
    if (certModalTitle) certModalTitle.textContent = title;
    if (certModalDescription) certModalDescription.textContent = description;
    certModal.setAttribute('aria-hidden', 'false');
  };

  const closeCertModal = () => {
    certModal?.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.preview-cert-btn').forEach((button) => {
    button.addEventListener('click', () => {
      openCertModal(
        button.dataset.title || 'Certificate',
        button.dataset.image || '',
        button.dataset.description || 'Professional certificate demonstrating skills and continued learning.'
      );
    });
  });

  certModalClose?.addEventListener('click', closeCertModal);
  certModal?.addEventListener('click', (event) => {
    if (event.target === certModal) closeCertModal();
  });

  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const messageModal = document.getElementById('messageModal');
  const messageModalClose = document.getElementById('messageModalClose');

  const closeMessageModal = () => {
    messageModal?.classList.remove('open');
    messageModal?.setAttribute('aria-hidden', 'true');
  };

  messageModalClose?.addEventListener('click', closeMessageModal);
  messageModal?.addEventListener('click', (event) => {
    if (event.target === messageModal) closeMessageModal();
  });
  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const subject = String(formData.get('subject') || '').trim();
    const message = String(formData.get('message') || '').trim();

    const gmailSubject = subject || `Portfolio inquiry from ${name}`;
    const gmailBody = [
      `Name: ${name}`,
      `Email: ${email}`,
      '',
      message
    ].join('\n');

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=rekesu.mau@gmail.com&su=${encodeURIComponent(gmailSubject)}&body=${encodeURIComponent(gmailBody)}`;

    window.open(gmailUrl, '_blank', 'noopener,noreferrer');

    contactForm.reset();

    if (formStatus) {
      formStatus.textContent = 'Message sent successfully!';
    }

    if (messageModal) {
      messageModal.classList.add('open');
      messageModal.setAttribute('aria-hidden', 'false');
      messageModalClose?.focus();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeProjectModal();
      closeCertModal();
      closeMessageModal();
    }
  });
});
