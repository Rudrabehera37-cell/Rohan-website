// Wait until the DOM is fully loaded before running any scripts
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileMenu();
  initScrollProgress();
  initTypewriter();
  initScrollAnimations();
  initBadmintonRally();
  initContactForm();
  initCurrentYear();
});

/* =========================================
   1. Theme Toggle (localStorage + prefers-color-scheme)
   ========================================= */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const root = document.documentElement;
  const STORAGE_KEY = 'rohan-portfolio-theme';

  // Safely read saved theme from localStorage (wrapped in try/catch for privacy modes)
  function getSavedTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  // Safely save theme choice to localStorage
  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors if blocked by browser settings
    }
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeIcon.textContent = isDark ? '☀️' : '🌙';
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    toggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  // Use saved preference first; otherwise fall back to OS preference
  const savedTheme = getSavedTheme();
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
  applyTheme(initialTheme);

  toggleBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    saveTheme(next);
  });
}

/* =========================================
   2. Mobile Hamburger Menu
   ========================================= */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  function closeMenu() {
    navMenu.classList.remove('is-open');
    hamburger.classList.remove('is-active');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation menu');
  }

  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    hamburger.classList.toggle('is-active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  // Close mobile menu when a navigation link is clicked
  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

/* =========================================
   3. Custom Scroll Progress Bar
   ========================================= */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, percent))}%`;
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

/* =========================================
   4. Typewriter Effect
   ========================================= */
function initTypewriter() {
  const target = document.getElementById('typewriter-text');
  const phrases = [
    'Aspiring Full Stack Developer',
    'CSE Student',
    'Hackathon Participant',
    'Badminton Player'
  ];

  // Respect user's reduced-motion preference by showing static text
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    target.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = true;

  function stepTypewriter() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
      target.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(stepTypewriter, 350);
        return;
      }
      setTimeout(stepTypewriter, 45);
    } else {
      charIndex += 1;
      target.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        // Pause briefly so the user can read the full phrase
        setTimeout(stepTypewriter, 1500);
        return;
      }
      setTimeout(stepTypewriter, 85);
    }
  }

  // Start after a short pause on the initial phrase
  setTimeout(stepTypewriter, 1400);
}

/* =========================================
   5. Scroll Animations (IntersectionObserver)
      - Fade-in sections
      - Skill progress bars
      - Achievement counters
   ========================================= */
function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-in');
  const skillItems = document.querySelectorAll('.skill-item');
  const counterNumbers = document.querySelectorAll('.counter-number');

  // Helper to animate a number from 0 up to its data-target value
  function animateCounter(el) {
    const target = Number(el.getAttribute('data-target')) || 0;
    const duration = 900;
    const startTime = performance.now();

    function updateCount(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      el.textContent = String(Math.floor(progress * target));

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        el.textContent = String(target);
      }
    }

    requestAnimationFrame(updateCount);
  }

  // Fallback if IntersectionObserver is not supported
  if (!('IntersectionObserver' in window)) {
    fadeElements.forEach((el) => el.classList.add('is-visible'));
    skillItems.forEach((item) => {
      const fill = item.querySelector('.skill-fill');
      fill.style.width = `${item.getAttribute('data-level')}%`;
    });
    counterNumbers.forEach((num) => {
      num.textContent = num.getAttribute('data-target');
    });
    return;
  }

  // Observer for general fade-in elements
  const fadeObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  fadeElements.forEach((el) => fadeObserver.observe(el));

  // Observer for skill bars (animates width when scrolled into view)
  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const level = entry.target.getAttribute('data-level');
          const fill = entry.target.querySelector('.skill-fill');
          if (fill && level) {
            fill.style.width = `${level}%`;
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  skillItems.forEach((item) => skillObserver.observe(item));

  // Observer for achievement counters
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counterNumbers.forEach((num) => counterObserver.observe(num));
}

/* =========================================
   6. Fun Fact: Interactive Badminton Rally
   ========================================= */
function initBadmintonRally() {
  const shuttleBtn = document.getElementById('shuttlecock-btn');
  const resetBtn = document.getElementById('rally-reset');
  const countEl = document.getElementById('rally-count');
  const messageEl = document.getElementById('rally-message');

  let rallyCount = 0;

  function getRallyMessage(count) {
    if (count === 0) return 'Tap the racket to serve!';
    if (count < 5) return 'Nice return! Keep it up!';
    if (count < 12) return 'Great rally! Smash incoming! 💥';
    return 'Unstoppable badminton streak! 🏆';
  }

  shuttleBtn.addEventListener('click', () => {
    rallyCount += 1;
    countEl.textContent = String(rallyCount);
    messageEl.textContent = getRallyMessage(rallyCount);

    // Restart bounce animation cleanly on every click
    shuttleBtn.classList.remove('is-bouncing');
    void shuttleBtn.offsetWidth;
    shuttleBtn.classList.add('is-bouncing');
  });

  resetBtn.addEventListener('click', () => {
    rallyCount = 0;
    countEl.textContent = '0';
    messageEl.textContent = getRallyMessage(0);
  });
}

/* =========================================
   7. Contact Form Validation
   ========================================= */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');
  const successMsg = document.getElementById('form-success');

  function setFieldError(input, errorEl, message) {
    errorEl.textContent = message;
    input.classList.toggle('is-invalid', Boolean(message));
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateForm() {
    let isValid = true;
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const messageVal = messageInput.value.trim();

    if (nameVal.length < 2) {
      setFieldError(nameInput, nameError, 'Please enter your name (at least 2 characters).');
      isValid = false;
    } else {
      setFieldError(nameInput, nameError, '');
    }

    if (!isValidEmail(emailVal)) {
      setFieldError(emailInput, emailError, 'Please enter a valid email address.');
      isValid = false;
    } else {
      setFieldError(emailInput, emailError, '');
    }

    if (messageVal.length < 10) {
      setFieldError(messageInput, messageError, 'Please write a message of at least 10 characters.');
      isValid = false;
    } else {
      setFieldError(messageInput, messageError, '');
    }

    return isValid;
  }

  // Clear inline error as soon as the user corrects a field
  [nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) {
        validateForm();
      }
      successMsg.textContent = '';
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    successMsg.textContent = '';

    if (!validateForm()) {
      return;
    }

    const senderName = nameInput.value.trim();
    successMsg.textContent = `Thanks, ${senderName}! Your message has been validated and is ready to send.`;
    form.reset();
  });
}

/* =========================================
   8. Dynamic Footer Year
   ========================================= */
function initCurrentYear() {
  const yearEl = document.getElementById('current-year');
  yearEl.textContent = String(new Date().getFullYear());
}
