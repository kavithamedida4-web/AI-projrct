// ============================================
// MOBILE MENU TOGGLE
// ============================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const menuLinks = document.querySelectorAll('.menu a');

// Toggle menu on hamburger click
menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  
  // Animate hamburger icon
  const spans = menuToggle.querySelectorAll('span');
  spans.forEach(span => {
    span.style.transition = 'all 0.3s ease';
  });
  
  if (navMenu.classList.contains('active')) {
    spans[0].style.transform = 'rotate(45deg) translate(10px, 10px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
  } else {
    spans[0].style.transform = 'none';
    spans[1].style.opacity = '1';
    spans[2].style.transform = 'none';
  }
});

// Close menu when a link is clicked
menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    const spans = menuToggle.querySelectorAll('span');
    spans.forEach(span => {
      span.style.transform = 'none';
    });
    spans[1].style.opacity = '1';
  });
});

// ============================================
// FADE-IN ON SCROLL ANIMATION
// ============================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(element => {
  observer.observe(element);
});

// ============================================
// SMOOTH SCROLL BEHAVIOR
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ============================================
// NAVBAR BACKGROUND ON SCROLL
// ============================================
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 30px rgba(229, 9, 20, 0.3)';
  } else {
    navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
  }
});

// ============================================
// PARALLAX EFFECT ON HERO SECTION
// ============================================
window.addEventListener('scroll', () => {
  const heroBg = document.querySelector('.hero-background');
  if (heroBg) {
    const scrollPosition = window.pageYOffset;
    heroBg.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
  }
});

// ============================================
// PLAY BUTTON INTERACTIONS
// ============================================
const playButtons = document.querySelectorAll('.play-btn');
playButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    // Show a modal or perform action
    alert('🎬 Video player would open here!');
  });
});

// ============================================
// CONSOLE LOG - NO ERRORS
// ============================================
console.log('%c🎬 Movie Hub Landing Page Loaded Successfully!', 'color: #e50914; font-size: 16px; font-weight: bold;');
