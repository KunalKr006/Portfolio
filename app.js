document.addEventListener('DOMContentLoaded', () => {

  // --- MOBILE NAVIGATION ---
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-times');
        }
      });
    });
  }

  // Header scroll class
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });


  // --- VIDEO LIGHTBOX MODAL ---
  const videoModal = document.getElementById('videoModal');
  const videoPlayer = document.getElementById('videoPlayer');
  const modalCloseButtons = document.querySelectorAll('.modal-close');

  const openVideoModal = (videoUrl) => {
    if (videoModal && videoPlayer) {
      videoPlayer.src = videoUrl;
      videoModal.classList.add('active');
      videoPlayer.play().catch(err => console.log('Autoplay blocked:', err));
    }
  };

  // Add click listener to video play buttons
  const playButtons = document.querySelectorAll('[data-video-url]');
  playButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const videoUrl = btn.getAttribute('data-video-url');
      openVideoModal(videoUrl);
    });
  });

  const closeAllModals = () => {
    if (videoModal) {
      videoModal.classList.remove('active');
      if (videoPlayer) {
        videoPlayer.pause();
        videoPlayer.src = '';
      }
    }
  };

  modalCloseButtons.forEach(btn => {
    btn.addEventListener('click', closeAllModals);
  });

  if (videoModal) {
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeAllModals();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });


  // --- SCROLL REVEAL ANIMATIONS ---
  const reveals = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(reveal => {
    revealObserver.observe(reveal);
  });


  // --- CONTACT FORM SUBMISSION (AJAX INTEGRATION) ---
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  if (contactForm && toast) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple visual check for input validation
      let isValid = true;
      const inputs = contactForm.querySelectorAll('.form-input');
      
      inputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = 'var(--color-accent)';
        } else {
          input.style.borderColor = 'var(--border-light)';
        }
      });

      if (!isValid) return;

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const origText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending...';

      // Capture form data
      const formData = new FormData(contactForm);
      const isFormspree = contactForm.action && contactForm.action.includes('formspree.io') && !contactForm.action.includes('YOUR_FORM_ID');
      
      // Determine request parameters
      let fetchUrl = contactForm.action || '/';
      let fetchOptions = {
        method: 'POST',
        headers: { 'Accept': 'application/json' }
      };

      if (isFormspree) {
        fetchOptions.body = formData;
      } else {
        // Standard Netlify AJAX format
        formData.append('form-name', contactForm.getAttribute('name') || 'contact');
        fetchUrl = '/';
        fetchOptions.headers['Content-Type'] = 'application/x-www-form-urlencoded';
        fetchOptions.body = new URLSearchParams(formData).toString();
      }

      // Submit via Fetch API
      fetch(fetchUrl, fetchOptions)
        .then(response => {
          if (response.ok) {
            // Show Success Toast
            toast.classList.add('show');
            contactForm.reset();
            setTimeout(() => {
              toast.classList.remove('show');
            }, 4000);
          } else {
            throw new Error('Form submission failed');
          }
        })
        .catch(error => {
          console.error('Submission error:', error);
          alert('Oops! There was a problem sending your message. Please try again or email directly.');
        })
        .finally(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origText;
        });
    });
  }

  // --- DYNAMIC TAGLINE WORD ROTATOR ---
  const rotatorText = document.getElementById('rotatorText');
  if (rotatorText) {
    const words = ["Video Editor", "Commercial Editor", "Cinematic Editor", "Vlog Editor"];
    let wordIndex = 0;
    
    setInterval(() => {
      rotatorText.classList.add('fade-out');
      setTimeout(() => {
        wordIndex = (wordIndex + 1) % words.length;
        rotatorText.textContent = words[wordIndex];
        rotatorText.classList.remove('fade-out');
        rotatorText.classList.add('fade-in');
        setTimeout(() => {
          rotatorText.classList.remove('fade-in');
        }, 350);
      }, 350);
    }, 3000);
  }

  // --- SHOWREEL 3D TILT EFFECT ---
  const showreelWrapper = document.querySelector('.hero-video-wrapper');
  if (showreelWrapper) {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice) {
      showreelWrapper.addEventListener('mousemove', (e) => {
        const rect = showreelWrapper.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const xc = rect.width / 2;
        const yc = rect.height / 2;
        
        const maxRotateX = 10;
        const maxRotateY = 12;
        
        const rotateX = ((yc - y) / yc) * maxRotateX;
        const rotateY = ((x - xc) / xc) * maxRotateY;
        
        showreelWrapper.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      });
      
      showreelWrapper.addEventListener('mouseleave', () => {
        showreelWrapper.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
      });
    }
  }

  // --- PORTFOLIO CARDS MOUSE SPOTLIGHT ---
  const portfolioGridCards = document.querySelectorAll('.portfolio-card');
  portfolioGridCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
});
