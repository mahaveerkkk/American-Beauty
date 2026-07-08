/* =============================================
   AMERICAN BEAUTY SALONS — Premium JS v2
   Modal booking, translation, animations
   ============================================= */

// Translations Object
const translations = {
  en: {
    heroDesc: "Premium hair experiences for the modern New Yorker — and visitors from around the world.",
    svcTag: "Our Services",
    svcTitle: "Choose Your <em>Experience</em>",
    svcDesc: "Select a service below to book your appointment. All services include a complimentary consultation.",
    modalLabel: "You're booking",
    btnConfirm: "Confirm Booking",
    successMsg: "We've received your request. Our team will reach out shortly."
  },
  es: {
    heroDesc: "Experiencias de cabello premium para el neoyorquino moderno y visitantes de todo el mundo.",
    svcTag: "Nuestros Servicios",
    svcTitle: "Elige tu <em>Experiencia</em>",
    svcDesc: "Selecciona un servicio a continuación para reservar tu cita. Todos los servicios incluyen consulta gratuita.",
    modalLabel: "Estás reservando",
    btnConfirm: "Confirmar Reserva",
    successMsg: "Hemos recibido tu solicitud. Nuestro equipo se pondrá en contacto pronto."
  },
  zh: {
    heroDesc: "为现代纽约客以及来自世界各地的游客提供的高端美发体验。",
    svcTag: "我们的服务",
    svcTitle: "选择您的<em>专属体验</em>",
    svcDesc: "选择下方服务即可开始预约。所有服务均包含免费咨询。",
    modalLabel: "您正在预约",
    btnConfirm: "确认预约",
    successMsg: "我们已收到您的申请。我们的团队会尽快与您联系。"
  },
  fr: {
    heroDesc: "Des soins capillaires haut de gamme pour les New-Yorkais modernes et les visiteurs du monde entier.",
    svcTag: "Nos Services",
    svcTitle: "Choisissez Votre <em>Expérience</em>",
    svcDesc: "Sélectionnez un service ci-dessous pour réserver. Tous les services incluent une consultation gratuite.",
    modalLabel: "Vous réservez",
    btnConfirm: "Confirmer la Réservation",
    successMsg: "Nous avons reçu votre demande. Notre équipe vous contactera sous peu."
  },
  hi: {
    heroDesc: "आधुनिक न्यूयॉर्कवासियों और दुनिया भर से आने वाले मेहमानों के लिए प्रीमियम हेयर अनुभव।",
    svcTag: "हमारी सेवाएं",
    svcTitle: "अपना <em>अनुभव</em> चुनें",
    svcDesc: "अपॉइंटमेंट बुक करने के लिए नीचे से सेवा चुनें। सभी सेवाओं में मानार्थ परामर्श शामिल है।",
    modalLabel: "आप बुक कर रहे हैं",
    btnConfirm: "बुकिंग की पुष्टि करें",
    successMsg: "हमें आपका अनुरोध प्राप्त हो गया है। हमारी टीम जल्द ही आपसे संपर्क करेगी।"
  }
};

let currentLang = 'en';

// --- LOADER HIDE ---
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hide');
    initScrollReveal();
  }, 1200);
});

// --- NAVBAR EFFECT & FAB SHOW ---
const nav = document.getElementById('nav');
const fabBook = document.getElementById('fabBook');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('solid');
  } else {
    nav.classList.remove('solid');
  }

  if (window.scrollY > 400) {
    fabBook.classList.add('show');
  } else {
    fabBook.classList.remove('show');
  }
});

// --- HAMBURGER MENU ---
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    const icon = hamburger.querySelector('i');
    if (navMenu.classList.contains('open')) {
      icon.className = 'fa fa-times';
    } else {
      icon.className = 'fa fa-bars';
    }
  });

  // Close menu on link click
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburger.querySelector('i').className = 'fa fa-bars';
    });
  });
}

// --- BOOKING MODAL LOGIC ---
const bookingModal = document.getElementById('bookingModal');
const modalClose = document.getElementById('modalClose');
const modalServiceImg = document.getElementById('modalServiceImg');
const modalServiceName = document.getElementById('modalServiceName');
const modalServicePrice = document.getElementById('modalServicePrice');
const modalServiceTime = document.getElementById('modalServiceTime');
const bookingForm = document.getElementById('bookingForm');
const modalSuccess = document.getElementById('modalSuccess');
const successService = document.getElementById('successService');

// Open Modal when clicking "Book Now"
document.querySelectorAll('.svc-card').forEach(card => {
  const bookBtn = card.querySelector('.btn-book-svc');
  if (bookBtn) {
    bookBtn.addEventListener('click', () => {
      const name = card.getAttribute('data-name');
      const price = card.getAttribute('data-price');
      const time = card.getAttribute('data-time');
      const img = card.getAttribute('data-img');

      // Populate details
      modalServiceName.textContent = name;
      modalServicePrice.innerHTML = `<i class="fa fa-tag"></i> ${price}`;
      modalServiceTime.innerHTML = `<i class="fa fa-clock"></i> ${time}`;
      modalServiceImg.src = img;
      modalServiceImg.alt = name;

      // Show modal
      bookingForm.style.display = 'flex';
      modalSuccess.style.display = 'none';
      bookingModal.classList.add('open');
    });
  }
});

// Close modal function
window.closeModal = function() {
  bookingModal.classList.remove('open');
};

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

// Close when clicking outside of modal box
bookingModal.addEventListener('click', (e) => {
  if (e.target === bookingModal) {
    closeModal();
  }
});

// Form Submit Handling
if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = bookingForm.querySelector('.btn-modal-submit');
    const origText = btn.innerHTML;
    
    btn.innerHTML = '<span>Processing...</span> <i class="fa fa-spinner fa-spin"></i>';
    btn.disabled = true;

    // Simulate API call
    setTimeout(() => {
      btn.innerHTML = origText;
      btn.disabled = false;
      
      // Update success screen details
      successService.textContent = modalServiceName.textContent;
      
      // Transition screen
      bookingForm.style.display = 'none';
      modalSuccess.style.display = 'block';
      bookingForm.reset();
    }, 1500);
  });
}

// --- LANGUAGE SWITCHER ---
const langBtn = document.getElementById('langBtn');
const langLabel = document.getElementById('langLabel');

if (langBtn) {
  langBtn.addEventListener('click', (e) => {
    langBtn.classList.toggle('open');
    e.stopPropagation();
  });

  document.addEventListener('click', () => {
    langBtn.classList.remove('open');
  });

  document.querySelectorAll('.lang-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      const lang = item.getAttribute('data-lang');
      currentLang = lang;
      
      // Update Active class
      document.querySelectorAll('.lang-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      
      // Update label
      langLabel.textContent = lang.toUpperCase();
      langBtn.classList.remove('open');

      // Trigger translate
      translatePage(lang);
    });
  });
}

function translatePage(lang) {
  const t = translations[lang];
  if (!t) return;

  // Translate static text elements
  const heroDesc = document.getElementById('heroDesc');
  const svcTag = document.getElementById('svcTag');
  const svcTitle = document.getElementById('svcTitle');
  const svcDesc = document.getElementById('svcDesc');
  
  if (heroDesc) heroDesc.textContent = t.heroDesc;
  if (svcTag) svcTag.textContent = t.svcTag;
  if (svcTitle) svcTitle.innerHTML = t.svcTitle;
  if (svcDesc) svcDesc.textContent = t.svcDesc;

  // Modal translation values
  const modalLabelEl = document.querySelector('.modal-label');
  if (modalLabelEl) modalLabelEl.textContent = t.modalLabel;

  const btnSubmitText = document.querySelector('.btn-modal-submit span');
  if (btnSubmitText) btnSubmitText.textContent = t.btnConfirm;

  const successMsgEl = document.querySelector('.modal-success p');
  if (successMsgEl) {
    successMsgEl.innerHTML = `${t.successMsg} <br/><strong id="successService">${modalServiceName.textContent}</strong>`;
  }
}

// --- SCROLL REVEAL ANIMATION ---
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    reveals.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      const elementVisible = 100;
      if (elementTop < windowHeight - elementVisible) {
        el.classList.add('in');
      }
    });
  };
  
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Run once initially
}

// Smooth scroll implementation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().getBoundingClientRect ? document.body.getBoundingClientRect().top : 0;
      const targetRect = target.getBoundingClientRect().top;
      const targetPosition = targetRect - bodyRect;
      const offsetPosition = targetPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});
