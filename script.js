/* ==========================================================================
   Aayushi Kashyap — Portfolio Interactions
   ========================================================================== */

(() => {
  const header = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  /* ------------------------------------------------------------------------
     Sticky Header & Mobile Menu
     ------------------------------------------------------------------------ */
  const handleHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  if (mobileToggle && header) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = header.classList.toggle('nav-open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        header.classList.remove('nav-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Active Navigation Scroll-Spy
     ------------------------------------------------------------------------ */
  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', isMatch);
    });
  };

  if ('IntersectionObserver' in window && sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     Subtle Section Reveal Animations
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Download Resume Button
     ------------------------------------------------------------------------ */
  const downloadResumeBtn = document.getElementById('download-resume-btn');
  if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', () => {
      const resumeWindow = window.open('resume.html', '_blank', 'noopener');
      if (!resumeWindow) {
        window.location.href = 'resume.html';
      }
    });
  }

  /* ------------------------------------------------------------------------
     Project Category Filtering
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.toggle('is-active', btn === button));

      projectCards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Project Case Study Modal
     ------------------------------------------------------------------------ */
  const PROJECT_DETAILS = {
    gcircle: {
      category: 'Full-Stack Platform · MERN',
      title: 'G-CIRCLE / CampusConnect',
      problem:
        'University students often have strong project or hackathon ideas but struggle to discover active builds across different departments or connect with teammates whose technical and design skills complement their own.',
      approach:
        'Designed a full-stack MERN collaboration hub centered on transparent project cards, structured skill tags, and lightweight team-formation workflows so students can move smoothly from idea discovery to active collaboration.',
      highlights: [
        'Project discovery feed filterable by domain, open roles, and tech stack',
        'Student profile cards showcasing core skills and project interests',
        'Role-based join requests and team roster management via RESTful Express APIs',
        'MongoDB document schemas modeled for flexible skills, teams, and updates',
      ],
      stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API'],
    },
    emotioscope: {
      category: 'AI & Natural Language Processing',
      title: 'EmotioScope',
      problem:
        'Standard positive/negative sentiment classifiers miss nuance in real-world online conversations — frequently misreading sarcasm, layered emotions, or subtle toxicity.',
      approach:
        'Built a Python-driven NLP analysis pipeline that breaks text down across multiple interpretive dimensions: core sentiment polarity, granular emotion cues, sarcasm indicators, and toxic language detection.',
      highlights: [
        'Text normalization, tokenization, and feature extraction pipeline in Python',
        'Multi-label sentiment, emotion, sarcasm, and toxicity classification flow',
        'Clear interpretation view surfacing confidence signals per text dimension',
        'Modular architecture ready to connect with web dashboards via JSON APIs',
      ],
      stack: ['Python', 'NLP', 'Sentiment Analysis', 'Text Classification', 'JavaScript'],
    },
    shecycle: {
      category: 'HealthTech Product Concept',
      title: 'SheCycle',
      problem:
        'Many cycle-tracking apps feel cluttered or clinical, making it harder for users to consistently log mood shifts, notice recurring patterns, and gain calm, actionable phase insights.',
      approach:
        'Architected a human-centered wellness tracking concept combining predictive cycle windows, daily mood & symptom check-ins, and personalized phase guidance inside an intuitive, distraction-free interface.',
      highlights: [
        'Cycle prediction timeline estimating upcoming phases from historical logs',
        'Daily mood, energy, and symptom journaling with quick visual tags',
        'Personalized wellness insights tailored to each phase of the cycle',
        'Structured user data persistence backed by Node.js and MongoDB',
      ],
      stack: ['React.js', 'Node.js', 'MongoDB', 'CSS3', 'Product Design'],
    },
    attendance: {
      category: 'Core Software · Java & MySQL',
      title: 'Attendance Management System',
      problem:
        'Manual attendance sheets are error-prone, slow to audit across semesters, and make it difficult to spot low-attendance trends early.',
      approach:
        'Engineered a structured Java and MySQL application using object-oriented principles and normalized relational tables to ensure reliable data integrity, quick session marking, and instant reporting.',
      highlights: [
        'Relational MySQL schema linking students, courses, faculty, and daily logs',
        'Object-oriented Java modules separating database access from business logic',
        'Automated attendance percentage calculation and shortage identification',
        'Clean query workflows for date-wise and subject-wise attendance audits',
      ],
      stack: ['Java', 'MySQL', 'OOP', 'Relational SQL'],
    },
  };

  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalProblem = document.getElementById('modal-problem');
  const modalApproach = document.getElementById('modal-approach');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalStack = document.getElementById('modal-stack');
  let lastFocusedTrigger = null;

  const openModal = (projectKey, triggerEl) => {
    const data = PROJECT_DETAILS[projectKey];
    if (!data || !modal) return;

    lastFocusedTrigger = triggerEl;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalProblem.textContent = data.problem;
    modalApproach.textContent = data.approach;

    modalHighlights.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalStack.innerHTML = '';
    data.stack.forEach((tech) => {
      const pill = document.createElement('span');
      pill.className = 'stack-pill';
      pill.textContent = tech;
      modalStack.appendChild(pill);
    });

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  };

  document.querySelectorAll('.project-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.project, btn);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modal && modal.classList.contains('is-open')) {
        closeModal();
      } else if (header && header.classList.contains('nav-open')) {
        header.classList.remove('nav-open');
        mobileToggle?.setAttribute('aria-expanded', 'false');
      }
    }
  });

  /* ------------------------------------------------------------------------
     Copy Email & Contact Form Handling
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailText = document.getElementById('copy-email-text');

  if (copyEmailBtn && copyEmailText) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'aayushi.kashyap@example.com';
      try {
        await navigator.clipboard.writeText(email);
        copyEmailText.textContent = 'Copied!';
      } catch {
        copyEmailText.textContent = email;
      }

      window.setTimeout(() => {
        copyEmailText.textContent = 'Copy Email';
      }, 2200);
    });
  }

  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const message = contactForm.elements.message.value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill in your name, email, and message.';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.textContent = 'Please enter a valid email address.';
        return;
      }

      formStatus.textContent = `Thank you, ${name}! Your message has been prepared — connect via LinkedIn or GitHub anytime.`;
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
