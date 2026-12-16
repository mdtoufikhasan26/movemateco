document.addEventListener('DOMContentLoaded', () => {
  // Smart Auto-Hide & Reveal Header on Scroll Up or Stop
  const header = document.querySelector('.site-header');
  let lastScrollY = window.scrollY;
  let scrollStopTimer = null;

  if (header) {
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 20) {
        header.classList.add('header-scrolled');
      } else {
        header.classList.remove('header-scrolled');
      }

      if (currentScrollY > 100 && currentScrollY > lastScrollY) {
        // Scrolling down: hide header smoothly
        header.classList.add('header-hidden');
      } else {
        // Scrolling up: reveal header smoothly
        header.classList.remove('header-hidden');
      }

      lastScrollY = currentScrollY;

      // Reveal header smoothly when user stops scrolling
      clearTimeout(scrollStopTimer);
      scrollStopTimer = setTimeout(() => {
        header.classList.remove('header-hidden');
      }, 450);
    }, { passive: true });
  }

  // Mobile Navigation Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // Mobile Dropdown Toggle
  const dropdownItems = document.querySelectorAll('.nav-item-dropdown');
  dropdownItems.forEach((item) => {
    const toggle = item.querySelector('.dropdown-toggle');
    if (toggle) {
      toggle.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          item.classList.toggle('open');
        }
      });
    }
  });

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach((other) => other.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // Interactive Form Submission Feedback
  const forms = document.querySelectorAll('form[data-movemate-form]');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const messageBox = form.querySelector('.form-message');
      if (messageBox) {
        messageBox.style.display = 'block';
        form.reset();
        setTimeout(() => {
          messageBox.style.display = 'none';
        }, 6000);
      }
    });
  });
});
