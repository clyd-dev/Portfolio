/* ============================================================
   Fred@Dev Portfolio — Main JavaScript
   Mobile menu · Scroll spy · Reveal animations · Scroll-to-top
   Project details modal · Contact form validation & submission
   ============================================================ */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============================================================
     Mobile menu
     ============================================================ */
  const menuBtn = document.getElementById('menu-btn');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');
  const mobileMenu = document.getElementById('mobile-menu');

  function setMenu(open) {
    if (!menuBtn || !mobileMenu) return;
    mobileMenu.classList.toggle('hidden', !open);
    if (menuIcon) menuIcon.classList.toggle('hidden', open);
    if (closeIcon) closeIcon.classList.toggle('hidden', !open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setMenu(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
      }
    });
  }

  /* ============================================================
     Scroll spy, navbar shadow, scroll-to-top
     ============================================================ */
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scroll-top');
  const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-link'));

  const navIds = new Set(
    Array.from(document.querySelectorAll('.nav-link'))
      .map((link) => link.getAttribute('href'))
      .filter((href) => href && href.startsWith('#'))
  );

  const spySections = Array.from(document.querySelectorAll('main section[id]')).filter((section) =>
    navIds.has('#' + section.id)
  );

  let activeSectionId = '';

  function updateOnScroll() {
    const scrollY = window.scrollY;

    if (navbar) {
      navbar.classList.toggle('shadow-sm', scrollY > 20);
    }

    if (scrollTopBtn) {
      const show = scrollY > 500;
      scrollTopBtn.classList.toggle('opacity-0', !show);
      scrollTopBtn.classList.toggle('translate-y-4', !show);
      scrollTopBtn.classList.toggle('pointer-events-none', !show);
      scrollTopBtn.classList.toggle('opacity-100', show);
      scrollTopBtn.classList.toggle('translate-y-0', show);
    }

    // Determine the section currently in view
    let currentId = spySections.length ? spySections[0].id : '';
    const offset = 110;

    spySections.forEach((section) => {
      if (scrollY + offset >= section.offsetTop) {
        currentId = section.id;
      }
    });

    // At the very bottom of the page, highlight the last nav section (Contact)
    if (
      spySections.length &&
      window.innerHeight + scrollY >= document.documentElement.scrollHeight - 4
    ) {
      currentId = spySections[spySections.length - 1].id;
    }

    if (currentId !== activeSectionId) {
      activeSectionId = currentId;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === '#' + currentId;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }
  }

  let scrollTicking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(() => {
          updateOnScroll();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  window.addEventListener('resize', updateOnScroll);
  updateOnScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ============================================================
     Scroll-triggered fade-up animations
     ============================================================ */
  const fadeEls = document.querySelectorAll('.fade-up');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    fadeEls.forEach((el) => el.classList.add('visible'));
  } else {
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    fadeEls.forEach((el) => fadeObserver.observe(el));
  }

  /* ============================================================
     Project details modal
     Content is based only on verified project information,
     the OJT resume, and what is visible in the real screenshots.
     ============================================================ */
  const STATUS_BADGE_CLASS = {
    deployed: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    pending: 'border-amber-200 bg-amber-50 text-amber-800',
    developed: 'border-stone-200 bg-stone-100 text-stone-700',
  };

  const STATUS_DOT_CLASS = {
    deployed: 'bg-emerald-500',
    pending: 'bg-amber-500',
    developed: 'bg-stone-400',
  };

  const PROJECTS = {
    bigkas: {
      title: 'BIGKAS-AI — AI-Assisted Reading Assessment System',
      type: 'Capstone Project',
      role: 'Team Leader / Developer',
      status: 'Functional – Not Deployed',
      statusTone: 'pending',
      tech: ['PHP', 'Laravel', 'Python', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      image: 'images/projects/BIGKAS.png',
      imageWebp: 'images/projects/BIGKAS.webp',
      imageAlt: 'BIGKAS-AI landing page with Login and Register buttons and a How It Works section',
      imageCaption: 'BIGKAS-AI landing page — actual project screenshot',
      overview:
        "BIGKAS-AI is a capstone project designed to assist teachers and parents in monitoring learners' reading progress through an AI-assisted reading assessment and intervention system.",
      problem:
        "Teachers and parents need a way to monitor learners' reading progress. BIGKAS-AI was designed to assist them through an AI-assisted reading assessment and intervention system.",
      responsibilities: [
        'Contributing to system development as part of the development team',
        'Project planning',
        'Team coordination',
      ],
      functionality: [
        'AI-assisted reading assessment and intervention system',
        'Implemented and functional AI/ML features for reading assessment',
        'Landing page outlining the process: record reading, AI analysis, classify weaknesses, and recommend interventions (shown in the screenshot)',
      ],
      statusDetail:
        'The system is functional but has not yet been publicly deployed due to hosting requirements.',
      github: 'https://github.com/clyd-dev/BIGKAS-AI',
    },
    parking: {
      title: 'Smart Parking Management System',
      type: 'Academic / Development Project',
      role: 'Developer',
      status: 'Fully Functional – Not Deployed',
      statusTone: 'pending',
      tech: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
      image: 'images/projects/PMIS.png',
      imageWebp: 'images/projects/PMIS.webp',
      imageAlt:
        'Smart Parking Management System dashboard showing parked vehicles, available slots, vehicle entry and exit, and parking records',
      imageCaption: 'Smart Parking Management System dashboard — actual project screenshot',
      overview:
        'A web-based parking management application developed as a software development project. The application demonstrates the use of Laravel, PHP, and MySQL in building application functionality, managing data, and developing user interfaces.',
      problem:
        'To build a web-based application for managing parking data such as vehicle entry and exit, parking slots, and parking records, using Laravel, PHP, and MySQL.',
      responsibilities: [
        'Built application features as the developer',
        'Database integration',
        "User interface development using Laravel's MVC structure",
      ],
      functionality: [
        'Dashboard with currently parked vehicles, available slots, and daily transactions and revenue',
        'Vehicle entry and exit',
        'Parking slots and vehicle type management',
        'Pricing and rates',
        'Parking records, reports, and user management',
      ],
      statusDetail: 'The application is fully functional but has not been publicly deployed.',
      github: 'https://github.com/clyd-dev/Parking-Management-Information-System',
    },
    pos: {
      title: 'POS and Inventory Management System',
      type: 'Development Project',
      role: 'Developer',
      status: 'Fully Functional – Deployed',
      statusTone: 'deployed',
      tech: ['PHP', 'MySQL', 'Bootstrap', 'AdminLTE'],
      image: 'images/projects/POS.png',
      imageWebp: 'images/projects/POS.webp',
      imageAlt:
        "POS and inventory dashboard showing today's orders, revenue, menu items, low-stock alerts, and recent orders",
      imageCaption: 'POS and inventory dashboard — actual project screenshot',
      overview:
        'A PHP-based POS and inventory management application developed and deployed to manage products, categories, suppliers, and inventory records. The system includes CRUD operations, database relationships, inventory monitoring, and administrative features.',
      problem:
        'To manage products, categories, suppliers, and inventory records in one database-driven administrative application.',
      responsibilities: [
        'Developed the POS and inventory management application',
        'Implemented CRUD operations, database relationships, and inventory monitoring',
        'Built administrative features and deployed the application',
      ],
      functionality: [
        'Product, category, supplier, and inventory record management with CRUD operations',
        'Database relationships and inventory monitoring',
        "Dashboard overview of today's orders, revenue, and low-stock items",
        'Order processing, menu management, sales reports, and user management',
      ],
      statusDetail: 'The application is fully functional and publicly deployed.',
      live: 'https://my-pos-bice.vercel.app/',
      liveLabel: 'Visit Live Site',
      github: 'https://github.com/clyd-dev/POS-Final',
    },
    lithub: {
      title: 'AB-English Digital Library',
      type: 'Web Application Project',
      role: 'Developer',
      status: 'Fully Functional – Deployed',
      statusTone: 'deployed',
      tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      image: 'images/projects/lithub_landing.png',
      imageWebp: 'images/projects/lithub_landing.webp',
      imageAlt:
        'AB-English Digital Library landing page with book catalog and search interface',
      imageCaption: 'AB-English Digital Library landing page — actual project screenshot',
      overview:
        'AB-English Digital Library is a web-based application designed for college students taking AB-English courses. It provides an online library of literary works, poetry, and grammar resources with search and browsing features.',
      problem:
        'Students need easy access to AB-English course materials, including novels, poetry, and grammar references, in a digital format.',
      responsibilities: [
        'Developed the full web application as the sole developer',
        'Implemented book catalog and search functionality',
        'Created responsive design for mobile and desktop',
      ],
      functionality: [
        'Book catalog with cover images',
        'Search and filter by title, author, or genre',
        'Student account management',
        'Reading progress tracking',
      ],
      statusDetail: 'The application is fully functional and publicly deployed.',
      live: 'https://lithub-iota.vercel.app/',
      liveLabel: 'Visit Live Site',
      github: 'https://github.com/clyd-dev/math-adventure',
    },
    pos: {
      title: 'POS and Inventory Management System',
      type: 'Development Project',
      role: 'Developer',
      status: 'Fully Functional – Deployed',
      statusTone: 'deployed',
      tech: ['PHP', 'MySQL', 'Bootstrap', 'AdminLTE'],
      image: 'images/projects/POS.png',
      imageWebp: 'images/projects/POS.webp',
      imageAlt:
        "POS and inventory dashboard showing today's orders, revenue, menu items, low-stock alerts, and recent orders",
      imageCaption: 'POS and inventory dashboard — actual project screenshot',
      overview:
        'A PHP-based POS and inventory management application developed and deployed to manage products, categories, suppliers, and inventory records, with CRUD operations, database relationships, inventory monitoring, and administrative features.',
      problem:
        'To manage products, categories, suppliers, and inventory records in one database-driven administrative application.',
      responsibilities: [
        'Developed the POS and inventory management application',
        'Implemented CRUD operations, database relationships, and inventory monitoring',
        'Built administrative features and deployed the application',
      ],
      functionality: [
        'Product, category, supplier, and inventory record management with CRUD operations',
        'Database relationships and inventory monitoring',
        "Dashboard overview of today's orders, revenue, and low-stock items",
        'Order processing, menu management, sales reports, and user management',
      ],
      statusDetail: 'The application is fully functional and publicly deployed.',
      live: 'https://mypos-feane.vercel.app/',
      liveLabel: 'Visit Live Site',
      github: 'https://github.com/clyd-dev/POS-Final',
    },
  };

  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');
  let lastFocusedEl = null;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderProject(project) {
    const badgeClass = STATUS_BADGE_CLASS[project.statusTone] || STATUS_BADGE_CLASS.developed;
    const dotClass = STATUS_DOT_CLASS[project.statusTone] || STATUS_DOT_CLASS.developed;

    const techTags = project.tech
      .map(
        (item) =>
          `<span class="rounded-full border border-stone-200 bg-stone-100 px-2.5 py-1 text-xs text-stone-600">${escapeHtml(item)}</span>`
      )
      .join('');

    const responsibilities = project.responsibilities
      .map(
        (item) =>
          `<li class="flex gap-2.5"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true"></span><span>${escapeHtml(item)}</span></li>`
      )
      .join('');

    const functionality = project.functionality
      .map(
        (item) =>
          `<li class="flex gap-2.5"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true"></span><span>${escapeHtml(item)}</span></li>`
      )
      .join('');

    const liveButton = project.live
      ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-700">${escapeHtml(project.liveLabel || 'Visit Live Site')}<svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/></svg></a>`
      : '';

    const githubButton = project.github
      ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:border-brand-400 hover:text-brand-700"><svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>GitHub Repository</a>`
      : '';

    return `
      <div class="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-stone-200 bg-white/95 px-6 py-4 backdrop-blur-sm">
        <div>
          <p class="text-xs font-semibold tracking-wide text-brand-700">${escapeHtml(project.type)}</p>
          <h2 id="modal-title" class="mt-0.5 text-lg font-bold text-stone-900 sm:text-xl">${escapeHtml(project.title)}</h2>
        </div>
        <button type="button" data-modal-close
          class="-mr-1 shrink-0 rounded-lg p-2 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-800"
          aria-label="Close project details">
          <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="space-y-6 px-6 py-6">
        <figure class="overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
          <picture>
            <source srcset="${project.imageWebp}" type="image/webp">
            <img src="${project.image}" alt="${escapeHtml(project.imageAlt)}"
              class="h-auto w-full" loading="lazy" decoding="async">
          </picture>
          <figcaption class="border-t border-stone-100 bg-stone-50 px-3 py-2 text-xs text-stone-500">
            ${escapeHtml(project.imageCaption)}
          </figcaption>
        </figure>

        <dl class="grid gap-4 rounded-xl border border-stone-200 bg-stone-50 p-4 text-sm sm:grid-cols-2">
          <div>
            <dt class="text-xs font-medium text-stone-500">Role</dt>
            <dd class="mt-1 font-medium text-stone-800">${escapeHtml(project.role)}</dd>
          </div>
          <div>
            <dt class="text-xs font-medium text-stone-500">Development Status</dt>
            <dd class="mt-1">
              <span class="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${badgeClass}">
                <span class="h-1.5 w-1.5 rounded-full ${dotClass}" aria-hidden="true"></span>
                ${escapeHtml(project.status)}
              </span>
            </dd>
          </div>
          <div class="sm:col-span-2">
            <dt class="text-xs font-medium text-stone-500">Technologies Used</dt>
            <dd class="mt-2 flex flex-wrap gap-2">${techTags}</dd>
          </div>
        </dl>

        <section>
          <h3 class="text-sm font-semibold text-stone-900">Project Overview</h3>
          <p class="mt-2 text-sm leading-relaxed text-stone-600">${escapeHtml(project.overview)}</p>
        </section>

        <section>
          <h3 class="text-sm font-semibold text-stone-900">Problem Addressed</h3>
          <p class="mt-2 text-sm leading-relaxed text-stone-600">${escapeHtml(project.problem)}</p>
        </section>

        <section>
          <h3 class="text-sm font-semibold text-stone-900">My Responsibilities</h3>
          <ul class="mt-2 space-y-2 text-sm leading-relaxed text-stone-600">${responsibilities}</ul>
        </section>

        <section>
          <h3 class="text-sm font-semibold text-stone-900">Implemented Functionality</h3>
          <ul class="mt-2 space-y-2 text-sm leading-relaxed text-stone-600">${functionality}</ul>
        </section>

        <section>
          <h3 class="text-sm font-semibold text-stone-900">Development Status</h3>
          <p class="mt-2 text-sm leading-relaxed text-stone-600">${escapeHtml(project.statusDetail)}</p>
        </section>

        <div class="flex flex-wrap items-center gap-3 border-t border-stone-100 pt-5">
          ${liveButton}
          ${githubButton}
          <button type="button" data-modal-close
            class="inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900">
            Close
          </button>
        </div>
      </div>
    `;
  }

  function openProject(id) {
    const project = PROJECTS[id];
    if (!project || !modal || !modalContent) return;

    lastFocusedEl = document.activeElement;
    modalContent.innerHTML = renderProject(project);
    modalContent.scrollTop = 0;

    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', '');
    }

    document.documentElement.classList.add('overflow-hidden');

    const closeBtn = modalContent.querySelector('[data-modal-close]');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    if (typeof modal.close === 'function' && modal.open) {
      modal.close();
    } else {
      modal.removeAttribute('open');
      handleModalClosed();
    }
  }

  function handleModalClosed() {
    document.documentElement.classList.remove('overflow-hidden');
    if (modalContent) modalContent.innerHTML = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  }

  if (modal && modalContent) {
    document.querySelectorAll('[data-project]').forEach((trigger) => {
      trigger.addEventListener('click', () => openProject(trigger.getAttribute('data-project')));
    });

    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });

    modalContent.addEventListener('click', (event) => {
      if (event.target.closest('[data-modal-close]')) closeModal();
    });

    modal.addEventListener('close', handleModalClosed);
  }

  /* ============================================================
     Contact form — validation + Netlify Forms submission
     ============================================================ */
  const form = document.getElementById('contact-form');

  if (form) {
    const statusEl = document.getElementById('form-status');
    const submitBtn = document.getElementById('submit-btn');
    const submitText = document.getElementById('submit-text');
    const submitIcon = document.getElementById('submit-icon');
    const spinner = document.getElementById('submit-spinner');

    const fieldConfig = {
      name: { error: 'Please enter your name.' },
      email: { error: 'Please enter a valid email address.' },
      message: { error: 'Please enter a short message.' },
    };

    function getInput(name) {
      return form.elements.namedItem(name);
    }

    function setFieldError(name, message) {
      const input = getInput(name);
      const errorEl = document.getElementById(name + '-error');
      if (!input || !errorEl) return;

      if (message) {
        input.setAttribute('aria-invalid', 'true');
        input.classList.add('input-error');
        errorEl.textContent = message;
        errorEl.classList.remove('hidden');
      } else {
        input.removeAttribute('aria-invalid');
        input.classList.remove('input-error');
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
      }
    }

    function validateField(name) {
      const input = getInput(name);
      if (!input) return true;

      const value = String(input.value || '').trim();
      let message = '';

      if (!value) {
        message = fieldConfig[name].error;
      } else if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        message = fieldConfig.email.error;
      }

      setFieldError(name, message);
      return !message;
    }

    Object.keys(fieldConfig).forEach((name) => {
      const input = getInput(name);
      if (input) {
        input.addEventListener('input', () => setFieldError(name, ''));
      }
    });

    function showFormStatus(type, message) {
      if (!statusEl) return;

      statusEl.classList.remove(
        'hidden',
        'border-emerald-200',
        'bg-emerald-50',
        'text-emerald-800',
        'border-red-200',
        'bg-red-50',
        'text-red-700'
      );

      if (type === 'success') {
        statusEl.classList.add('border-emerald-200', 'bg-emerald-50', 'text-emerald-800');
        statusEl.textContent = message;
      } else {
        statusEl.classList.add('border-red-200', 'bg-red-50', 'text-red-700');
        statusEl.innerHTML = message;
      }
    }

    function setLoading(loading) {
      if (submitBtn) {
        submitBtn.disabled = loading;
        submitBtn.classList.toggle('opacity-75', loading);
        submitBtn.classList.toggle('cursor-wait', loading);
      }
      if (submitText) submitText.textContent = loading ? 'Sending…' : 'Send Message';
      if (spinner) spinner.classList.toggle('hidden', !loading);
      if (submitIcon) submitIcon.classList.toggle('hidden', loading);
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      if (statusEl) {
        statusEl.classList.add('hidden');
        statusEl.textContent = '';
      }

      const isValid = Object.keys(fieldConfig).map(validateField).every(Boolean);
      if (!isValid) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      setLoading(true);

      try {
        // Same format Netlify Forms expects for AJAX submissions
        const body = new URLSearchParams(new FormData(form)).toString();
        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body,
        });

        if (!response.ok) throw new Error('Form submission failed');

        form.reset();
        showFormStatus('success', "Thank you! Your message has been sent. I'll get back to you soon.");
      } catch (error) {
        showFormStatus(
          'error',
          'Sorry, your message could not be sent right now. Please email me directly at <a class="font-semibold underline" href="mailto:fredericknavarro14@gmail.com">fredericknavarro14@gmail.com</a>.'
        );
      } finally {
        setLoading(false);
      }
    });
  }
})();
