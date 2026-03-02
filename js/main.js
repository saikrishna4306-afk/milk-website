/* ========================================
   Sri Lakshmi Fresh Milk - Main JS
   ======================================== */

// --- Mobile Nav ---
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
    // Close on link click
    navLinks?.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // --- Navbar scroll effect ---
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // --- Active nav link ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // --- Fade-in on scroll ---
  const fadeEls = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  fadeEls.forEach(el => observer.observe(el));

  // --- Quantity Selectors ---
  document.querySelectorAll('.qty-selector').forEach(sel => {
    const minus = sel.querySelector('.qty-minus');
    const plus = sel.querySelector('.qty-plus');
    const val = sel.querySelector('.qty-val');
    minus?.addEventListener('click', () => {
      const v = parseInt(val.textContent);
      if (v > 1) val.textContent = v - 1;
    });
    plus?.addEventListener('click', () => {
      val.textContent = parseInt(val.textContent) + 1;
    });
  });

  // --- Payment Modal ---
  window.openPaymentModal = () => {
    document.getElementById('paymentModal')?.classList.add('show');
  };
  window.closePaymentModal = () => {
    document.getElementById('paymentModal')?.classList.remove('show');
  };
  // Close on overlay click
  document.getElementById('paymentModal')?.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) closePaymentModal();
  });

  // Payment option selection
  document.querySelectorAll('.payment-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });
});

// --- Language Toggle ---
const translations = {
  en: {
    'nav-home': 'Home',
    'nav-about': 'About',
    'nav-products': 'Products',
    'nav-plans': 'Plans',
    'nav-contact': 'Contact',
    'nav-login': 'Login',
    'hero-badge': '🥛 100% Pure & Natural',
    'hero-title': 'Farm Fresh Milk Delivered Daily to Your Doorstep',
    'hero-sub': 'Pure, Fresh and Healthy Milk from Our Farm to Your Family. Experience the taste of wholesome dairy delivered right to your home every morning.',
    'hero-cta': 'Subscribe Now',
    'hero-learn': 'Learn More',
    'feat-1-title': 'Farm Fresh',
    'feat-1-desc': 'Directly from our well-maintained dairy farm to your home',
    'feat-2-title': 'Daily Delivery',
    'feat-2-desc': 'Fresh milk delivered to your doorstep every morning',
    'feat-3-title': 'Hygienic Packaging',
    'feat-3-desc': 'Sealed and handled with utmost care and hygiene',
    'feat-4-title': 'Affordable Price',
    'feat-4-desc': 'Premium quality milk at the most reasonable prices',
  },
  te: {
    'nav-home': 'హోమ్',
    'nav-about': 'మా గురించి',
    'nav-products': 'ఉత్పత్తులు',
    'nav-plans': 'ప్లాన్లు',
    'nav-contact': 'సంప్రదించండి',
    'nav-login': 'లాగిన్',
    'hero-badge': '🥛 100% స్వచ్ఛమైన & సహజమైన',
    'hero-title': 'రోజూ మీ ఇంటి వద్దకు తాజా పాలు',
    'hero-sub': 'మా పొలం నుండి మీ కుటుంబానికి స్వచ్ఛమైన, తాజా మరియు ఆరోగ్యకరమైన పాలు. ప్రతి ఉదయం మీ ఇంటికి నేరుగా డెలివరీ.',
    'hero-cta': 'సబ్‌స్క్రైబ్ చేయండి',
    'hero-learn': 'మరింత తెలుసుకోండి',
    'feat-1-title': 'పొలం తాజా',
    'feat-1-desc': 'మా బాగా నిర్వహించబడే డెయిరీ ఫారం నుండి నేరుగా మీ ఇంటికి',
    'feat-2-title': 'రోజువారీ డెలివరీ',
    'feat-2-desc': 'ప్రతి ఉదయం మీ ఇంటి వద్దకు తాజా పాలు',
    'feat-3-title': 'పరిశుభ్రమైన ప్యాకేజింగ్',
    'feat-3-desc': 'అత్యంత జాగ్రత్తగా మరియు పరిశుభ్రంగా సీల్ చేయబడింది',
    'feat-4-title': 'అందుబాటు ధర',
    'feat-4-desc': 'అత్యంత సహేతుకమైన ధరలకు ప్రీమియం నాణ్యత పాలు',
  }
};

let currentLang = 'en';

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'te' : 'en';
  const btn = document.querySelector('.lang-toggle');
  if (btn) btn.textContent = currentLang === 'en' ? 'తెలుగు' : 'English';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[currentLang]?.[key]) {
      el.textContent = translations[currentLang][key];
    }
  });
}

// --- Toggle delivery pause ---
function togglePause(el) {
  const badge = document.querySelector('.status-badge');
  if (el.checked) {
    badge.className = 'status-badge active';
    badge.textContent = 'Active';
  } else {
    badge.className = 'status-badge paused';
    badge.textContent = 'Paused';
  }
}

// --- Contact form ---
function handleContactSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.querySelector('#contactName').value;
  alert(`Thank you ${name}! We will get back to you shortly.`);
  form.reset();
}
