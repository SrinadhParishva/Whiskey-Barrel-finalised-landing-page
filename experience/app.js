/**
 * Whiskey Barrel - Interactive Application Logic
 * Featuring Complete Product Catalog and Quick View Modal
 */


// Track currently displayed modal product ID for next/prev navigation
let currentModalProductId = null;

/**
 * Protect email addresses from scrapers while maintaining full mailto and display functionality
 */
function initEmailProtection() {
  const emailLinks = document.querySelectorAll('.email-addr[data-user][data-domain]');
  emailLinks.forEach(link => {
    const user = link.getAttribute('data-user');
    const domain = link.getAttribute('data-domain');
    if (user && domain) {
      const email = `${user}@${domain}`;
      link.href = `mailto:${email}`;
      link.textContent = email;
    }
  });

  // Dynamically populate OpenGraph business email meta tag for JS-capable clients
  if (!document.querySelector('meta[property="business:contact_data:email"]')) {
    const ogEmail = document.createElement('meta');
    ogEmail.setAttribute('property', 'business:contact_data:email');
    ogEmail.content = 'WB' + '@' + 'rkmgmt.net';
    document.head.appendChild(ogEmail);
  }

  // Dynamically populate Schema.org JSON-LD email property for JS-capable crawlers
  const schemaScript = document.querySelector('script[type="application/ld+json"]');
  if (schemaScript) {
    try {
      const data = JSON.parse(schemaScript.textContent);
      if (data && data['@graph'] && Array.isArray(data['@graph'])) {
        const store = data['@graph'].find(item => item['@type'] === 'LiquorStore');
        if (store && !store.email) {
          store.email = 'WB' + '@' + 'rkmgmt.net';
          schemaScript.textContent = JSON.stringify(data);
        }
      }
    } catch (e) {
      // Ignore JSON parse errors if any
    }
  }
}

function initApp() {
  initAgeGate();
  initEmailProtection();
  initCategoryFilter();
  initStoreStatus();
  initCardInteractions();
  initModalListeners();
  initCallStorePopup();
  initFaqAccordion();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

/**
 * Filter featured selection cards by category & handle category carousel
 */
function initCategoryFilter() {
  const items = document.querySelectorAll('.cat-item-btn, .cat-pill');
  const cards = document.querySelectorAll('.product-card');
  const track = document.getElementById('category-items-track');
  const nextBtn = document.getElementById('cat-nav-next');
  const prevBtn = document.getElementById('cat-nav-prev');

  // Next Arrow Click Handler
  if (track && prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (track.scrollLeft <= 15) {
        track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: -260, behavior: 'smooth' });
      }
    });
  }

  if (track && nextBtn) {
    nextBtn.addEventListener('click', () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= maxScroll - 15) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: 240, behavior: 'smooth' });
      }
    });

    // Mouse wheel horizontal scroll on category track (desktop/fine pointer only)
    if (window.matchMedia('(pointer: fine)').matches) {
      track.addEventListener('wheel', (e) => {
        if (e.deltaY !== 0 && track.scrollWidth > track.clientWidth) {
          e.preventDefault();
          track.scrollLeft += e.deltaY;
        }
      }, { passive: false });
    }
  }

  // Category Item Click Handler
  items.forEach(item => {
    item.addEventListener('click', (e) => {
      const targetCategory = item.getAttribute('data-category');

      // If there are no local product cards on page, redirect parent window to dedicated category page
      if (!cards.length && targetCategory) {
        const catUpper = targetCategory.toUpperCase();
        try {
          if (window.top && window.top !== window) {
            window.top.location.href = `category.html?category=${encodeURIComponent(catUpper)}`;
            return;
          }
        } catch (err) {}
        window.location.href = `../category.html?category=${encodeURIComponent(catUpper)}`;
        return;
      }

      // Update active state
      items.forEach(p => p.classList.remove('active'));
      item.classList.add('active');

      // Smoothly center the clicked category item in the track on mobile/touch screens
      if (track && track.scrollWidth > track.clientWidth) {
        const trackRect = track.getBoundingClientRect();
        const itemRect = item.getBoundingClientRect();
        const scrollOffset = (itemRect.left - trackRect.left) + track.scrollLeft - (track.clientWidth / 2) + (itemRect.width / 2);
        track.scrollTo({ left: Math.max(0, scrollOffset), behavior: 'smooth' });
      }

      // Update featured notice for coming-soon categories
      const noticeElement = document.querySelector('.featured-notice');
      if (noticeElement) {
        if (targetCategory === 'gin' || targetCategory === 'cigar') {
          noticeElement.innerHTML = `
            <span class="notice-text notice-highlight">COMING SOON</span>
            <span class="notice-divider">|</span>
            <span class="notice-text">CALL +1(913)400-2339 TO INQUIRE ABOUT UPCOMING ARRIVALS</span>
          `;
        } else {
          noticeElement.innerHTML = `
            <span class="notice-text">SAMPLE SELECTIONS ONLY</span>
            <span class="notice-divider">|</span>
            <span class="notice-text">CALL TO CONFIRM AVAILABILITY</span>
          `;
        }
      }

      // Filter product cards with smooth transition
      cards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (cardCat === targetCategory || targetCategory === 'all') {
          card.classList.remove('is-hidden');
          card.classList.remove('is-fade-in');
          void card.offsetWidth;
          card.classList.add('is-fade-in');
        } else {
          card.classList.remove('is-fade-in');
          card.classList.add('is-hidden');
        }
      });
    });
  });
}

/**
 * Dynamic Store Open / Closed Status based on Shawnee, Kansas time (US Central)
 */
function initStoreStatus() {
  const statusPill = document.getElementById('live-status-pill');
  if (!statusPill) return;

  try {
    const now = new Date();
    const centralTimeString = now.toLocaleString("en-US", { timeZone: "America/Chicago" });
    const centralDate = new Date(centralTimeString);
    const day = centralDate.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
    const hour = centralDate.getHours();
    const minute = centralDate.getMinutes();

    let openHour = 9;
    let closeHour = 22; // 10 PM
    let closeText = '10 PM';

    if (day === 5 || day === 6) { // Fri - Sat
      closeHour = 23; // 11 PM
      closeText = '11 PM';
    } else if (day === 0) { // Sun
      closeHour = 20; // 8 PM
      closeText = '8 PM';
    }

    const currentTotalMinutes = hour * 60 + minute;
    const openTotalMinutes = openHour * 60;
    const closeTotalMinutes = closeHour * 60;

    const statusMsg = statusPill.querySelector('.status-msg');
    const pulseDot = statusPill.querySelector('.pulse-dot');

    if (currentTotalMinutes >= openTotalMinutes && currentTotalMinutes < closeTotalMinutes) {
      statusMsg.textContent = `Open Now · Closes at ${closeText}`;
      statusPill.classList.add('status-open');
      statusPill.classList.remove('status-closed');
    } else {
      statusMsg.textContent = 'Closed Now · Opens at 9 AM';
      statusPill.classList.add('status-closed');
      statusPill.classList.remove('status-open');
    }
  } catch (e) {
    console.error('Error calculating store status:', e);
  }
}

/**
 * Click handler on cards to open modal
 */
function initCardInteractions() {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      const prodId = card.getAttribute('data-product-id');
      if (prodId) {
        openProductModal(prodId);
      }
    });

    // Keyboard accessibility
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    const nameEl = card.querySelector('.product-name');
    if (nameEl) {
      card.setAttribute('aria-label', `View details for ${nameEl.textContent.trim().replace(/\s+/g, ' ')}`);
    }

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const prodId = card.getAttribute('data-product-id');
        if (prodId) openProductModal(prodId);
      }
    });
  });
}

/**
 * Get active category visible product IDs for prev/next navigation
 */
function getVisibleProductIds() {
  const activeBtn = document.querySelector('.cat-item-btn.active');
  const activeCat = activeBtn ? activeBtn.getAttribute('data-category') : 'whiskey';
  const visibleCards = Array.from(document.querySelectorAll('.product-card')).filter(c => {
    const cardCat = c.getAttribute('data-category');
    return cardCat === activeCat || activeCat === 'all';
  });
  return visibleCards.map(c => c.getAttribute('data-product-id')).filter(Boolean);
}

/**
 * Navigate to next or previous product in modal
 */
function navigateModalProduct(direction) {
  const ids = getVisibleProductIds();
  if (!ids || ids.length <= 1 || !currentModalProductId) return;

  const currentIndex = ids.indexOf(currentModalProductId);
  if (currentIndex === -1) return;

  let newIndex = currentIndex + direction;
  if (newIndex < 0) newIndex = ids.length - 1;
  if (newIndex >= ids.length) newIndex = 0;

  openProductModal(ids[newIndex]);
}

/**
 * Open Product Quick View Modal
 */
function openProductModal(productId) {
  const product = (typeof PRODUCTS_DATA !== "undefined" ? PRODUCTS_DATA[productId] : null);
  if (!product) return;

  currentModalProductId = productId;

  const modal = document.getElementById('productModal');
  const modalContent = document.getElementById('modalProductContent');

  modalContent.innerHTML = `
    <!-- Left Column: Image Showcase -->
    <div class="modal-image-col">
      <div class="modal-badge-floating">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
        <span>${product.categoryLabel || product.category.toUpperCase()}</span>
      </div>

      <!-- Navigation Arrows -->
      <button class="modal-nav-arrow modal-nav-prev" onclick="navigateModalProduct(-1)" title="Previous product" aria-label="Previous product">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>

      <div class="modal-img-stage">
        <img src="${product.image}" alt="${product.name}" class="modal-product-img">
      </div>

      <button class="modal-nav-arrow modal-nav-next" onclick="navigateModalProduct(1)" title="Next product" aria-label="Next product">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>

      <div class="modal-origin-pill">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/>
        </svg>
        <span>Origin: ${product.origin}</span>
      </div>
    </div>

    <!-- Right Column: Product Details -->
    <div class="modal-info-col">
      <span class="modal-category-tag">${product.alcoholType}</span>
      <h3 class="modal-title">${product.name}</h3>
      <div class="modal-clover-name" title="Clover POS Catalog Identifier">${product.cloverName}</div>

      <div class="modal-price-row">
        <div class="modal-price">${product.price}</div>
        <div class="modal-stock-pill ${product.inStock ? '' : 'coming-soon'}">
          <span class="modal-stock-dot"></span>
          <span>${product.inStock ? 'Available in Store' : 'Coming Soon'}</span>
        </div>
      </div>

      <!-- Structured Specification Grid -->
      <div class="modal-specs-card">
        <div class="spec-item">
          <span class="spec-label">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M7 10h10M7 14h10M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/>
            </svg>
            Alcohol Type / Style
          </span>
          <span class="spec-value">${product.alcoholType}</span>
        </div>

        <div class="spec-item">
          <span class="spec-label">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
            Main Ingredients / Base
          </span>
          <span class="spec-value">${product.mainIngredients}</span>
        </div>

        <div class="spec-item">
          <span class="spec-label">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            Manufacturing Origin (Typical)
          </span>
          <span class="spec-value">${product.origin}</span>
        </div>

        <div class="spec-item-split">
          <div class="spec-half">
            <span class="spec-label">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="19" y1="5" x2="5" y2="19"/>
                <circle cx="6.5" cy="6.5" r="2.5"/>
                <circle cx="17.5" cy="17.5" r="2.5"/>
              </svg>
              ABV % (Typical)
            </span>
            <span class="spec-value">${product.abv}</span>
          </div>
          <div class="spec-half">
            <span class="spec-label">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
              </svg>
              Package / Volume
            </span>
            <span class="spec-value">${product.volume}</span>
          </div>
        </div>
      </div>

      <p class="modal-desc">${product.description}</p>

      ${product.tastingNotes ? `
        <div class="tasting-notes-box">
          <strong>Tasting Profile & Notes</strong>
          <span>${product.tastingNotes}</span>
        </div>
      ` : ''}

      <div class="modal-actions">
        <a href="tel:+19134002339" class="btn btn-primary" id="modal-call-btn">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
          </svg>
          <span>Call to Reserve</span>
        </a>
        <a href="https://www.google.com/maps/place/Whiskey+Barrel/@39.0143816,-94.7279887,15z/data=!4m15!1m8!3m7!1s0x87c0ed9157f883f7:0xc38d104d634d33ed!2sWhiskey+Barrel!8m2!3d39.0141541!4d-94.727787!10e5!16s%2Fg%2F11spn4_7qy!3m5!1s0x87c0ed9157f883f7:0xc38d104d634d33ed!8m2!3d39.0141541!4d-94.727787!16s%2Fg%2F11spn4_7qy?entry=ttu&g_ep=EgoyMDI2MTAxOS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" class="btn btn-outline" id="modal-directions-btn">
          <span>Get Directions</span>
          <span class="arrow">&rarr;</span>
        </a>
      </div>
    </div>
  `;

  modal.classList.add('open');
  document.body.classList.add('modal-open');
  modalContent.scrollTop = 0;
  const modalInfoCol = modalContent.querySelector('.modal-info-col');
  if (modalInfoCol) modalInfoCol.scrollTop = 0;
}

/**
 * Close Product Modal
 */
function closeProductModal(event) {
  if (event && event.target) {
    const isBackdrop = event.target.classList.contains('modal-backdrop');
    const isCloseBtn = event.target.closest('.modal-close-btn');
    if (!isBackdrop && !isCloseBtn) {
      return;
    }
  }
  const modal = document.getElementById('productModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
    currentModalProductId = null;
  }
}

/**
 * Modal Listeners (ESC key and Arrow keys for Next/Prev)
 */
function initModalListeners() {
  document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('productModal');
    if (!modal || !modal.classList.contains('open')) return;

    if (e.key === 'Escape') {
      closeProductModal();
    } else if (e.key === 'ArrowRight') {
      navigateModalProduct(1);
    } else if (e.key === 'ArrowLeft') {
      navigateModalProduct(-1);
    }
  });
}

/**
 * ==========================================================================
 * Call Store Modal / Popup Functionality
 * ==========================================================================
 */
function openCallStorePopup() {
  const popup = document.getElementById('callStorePopup');
  const triggerBtn = document.getElementById('btn-call-hero');
  if (popup) {
    popup.classList.add('open');
    document.body.classList.add('modal-open');
    if (triggerBtn) {
      triggerBtn.setAttribute('aria-expanded', 'true');
    }
  }
}

function closeCallStorePopup(event) {
  if (event && event.target) {
    const isBackdrop = event.target.classList.contains('call-popup-backdrop');
    const isCloseBtn = event.target.closest('.call-popup-close-btn');
    const isOption = event.target.closest('.call-popup-option');
    if (!isBackdrop && !isCloseBtn && !isOption) {
      return;
    }
  }
  const popup = document.getElementById('callStorePopup');
  const triggerBtn = document.getElementById('btn-call-hero');
  if (popup) {
    popup.classList.remove('open');
    const prodModal = document.getElementById('productModal');
    if (!prodModal || !prodModal.classList.contains('open')) {
      document.body.classList.remove('modal-open');
    }
    if (triggerBtn) {
      triggerBtn.setAttribute('aria-expanded', 'false');
    }
  }
}

function initCallStorePopup() {
  const callBtns = [
    document.getElementById('btn-call-hero'),
    document.getElementById('btn-faq-call'),
    document.getElementById('btn-call-bottom')
  ];
  callBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openCallStorePopup();
      });
    }
  });

  // Dismiss popup when user clicks an option (Call or SMS)
  const popupOptions = document.querySelectorAll('.call-popup-option');
  popupOptions.forEach(opt => {
    opt.addEventListener('click', () => {
      setTimeout(() => {
        closeCallStorePopup();
      }, 100);
    });
  });

  // Close with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const popup = document.getElementById('callStorePopup');
      if (popup && popup.classList.contains('open')) {
        closeCallStorePopup();
      }
    }
  });
}

// Global functions for inline handlers
window.openCallStorePopup = openCallStorePopup;
window.closeCallStorePopup = closeCallStorePopup;


/**
 * Interactive FAQ Accordion
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close other open FAQ items for a clean single-item view
      faqItems.forEach(other => {
        if (other !== item && other.classList.contains('active')) {
          other.classList.remove('active');
          const otherBtn = other.querySelector('.faq-question');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle clicked item
      if (isActive) {
        item.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}


/**
 * Mandatory 21+ Age Verification Gate
 */
const AGE_GATE_STORAGE_KEY = 'wb_experience_age_verified';
const AGE_GATE_DATE_KEY = 'wb_experience_age_date';
const AGE_GATE_DENIED_KEY = 'wb_experience_age_denied';
const AGE_GATE_EXPIRY_DAYS = 30;

function isAgeVerified() {
  try {
    const search = window.location.search || '';
    if (search.includes('verify=') || search.includes('agegate=') || search.includes('test_age=')) {
      return false;
    }
    if (sessionStorage.getItem(AGE_GATE_STORAGE_KEY) === 'true') {
      return true;
    }
    const verified = localStorage.getItem(AGE_GATE_STORAGE_KEY) === 'true';
    if (!verified) return false;

    const verifiedDate = parseInt(localStorage.getItem(AGE_GATE_DATE_KEY) || '0', 10);
    if (!verifiedDate) return true;

    const daysElapsed = (Date.now() - verifiedDate) / (1000 * 60 * 60 * 24);
    if (daysElapsed > AGE_GATE_EXPIRY_DAYS) {
      localStorage.removeItem(AGE_GATE_STORAGE_KEY);
      localStorage.removeItem(AGE_GATE_DATE_KEY);
      return false;
    }
    return true;
  } catch (e) {
    return false;
  }
}

function isAgeDenied() {
  try {
    return sessionStorage.getItem(AGE_GATE_DENIED_KEY) === 'true';
  } catch (e) {
    return false;
  }
}

function initAgeGate() {
  const modal = document.getElementById('ageGateModal');
  if (!modal) return;

  // If inside an iframe on the main website and parent has age gate, defer to parent
  if (window !== window.top) {
    try {
      if (window.top && window.top.document.getElementById('ageGateModal')) {
        if (modal) modal.style.display = 'none';
        window.addEventListener('message', (e) => {
          if (e.data && e.data.type === 'wb_age_verified') {
            document.documentElement.classList.add('wb-age-verified');
            document.body.classList.remove('age-gate-locked');
            if (modal) modal.style.display = 'none';
          }
        });
        window.addEventListener('storage', (e) => {
          if (e.key === AGE_GATE_STORAGE_KEY && e.newValue === 'true') {
            document.documentElement.classList.add('wb-age-verified');
            document.body.classList.remove('age-gate-locked');
            if (modal) modal.style.display = 'none';
          }
        });
        return;
      }
    } catch (err) {}
  }

  const viewQuestion = document.getElementById('ageGateViewQuestion');
  const viewDob = document.getElementById('ageGateViewDob');
  const viewDenied = document.getElementById('ageGateViewDenied');

  const btnYes = document.getElementById('btnAgeYes');
  const btnNo = document.getElementById('btnAgeNo');
  const btnBack = document.getElementById('btnAgeBackToQuestion');
  const dobForm = document.getElementById('ageGateDobForm');

  const monthInput = document.getElementById('ageGateMonth');
  const dayInput = document.getElementById('ageGateDay');
  const yearInput = document.getElementById('ageGateYear');
  const errorBox = document.getElementById('ageGateError');
  const rememberCheckbox = document.getElementById('ageGateRemember');
  const submitBtn = document.getElementById('btnAgeVerifySubmit');

  function switchView(targetView) {
    [viewQuestion, viewDob, viewDenied].forEach(v => {
      if (v) v.classList.remove('active');
    });
    if (targetView) {
      targetView.classList.add('active');
      const title = targetView.querySelector('.age-gate-title');
      if (title && title.id) {
        modal.setAttribute('aria-labelledby', title.id);
      }
    }
  }

  function showError(msg) {
    if (!errorBox) return;
    errorBox.textContent = msg;
    errorBox.classList.add('show');
  }

  function clearError() {
    if (!errorBox) return;
    errorBox.textContent = '';
    errorBox.classList.remove('show');
    [monthInput, dayInput, yearInput].forEach(inp => {
      if (inp) inp.classList.remove('input-error');
    });
  }

  function grantAgeAccess() {
    try {
      if (!rememberCheckbox || rememberCheckbox.checked) {
        localStorage.setItem(AGE_GATE_STORAGE_KEY, 'true');
        localStorage.setItem(AGE_GATE_DATE_KEY, Date.now().toString());
      } else {
        localStorage.removeItem(AGE_GATE_STORAGE_KEY);
        localStorage.removeItem(AGE_GATE_DATE_KEY);
      }
      sessionStorage.setItem(AGE_GATE_STORAGE_KEY, 'true');
      sessionStorage.removeItem(AGE_GATE_DENIED_KEY);
    } catch (err) {}

    document.documentElement.classList.add('wb-age-verified');
    document.body.classList.remove('age-gate-locked');
    document.body.style.overflow = '';
    document.body.style.overflowY = '';
    document.documentElement.style.overflow = '';
    document.documentElement.style.overflowY = '';

    if (modal) {
      modal.classList.add('closing');
      setTimeout(() => {
        modal.style.display = 'none';
        modal.classList.remove('closing');
        document.body.classList.remove('age-gate-locked');
        document.body.style.overflow = '';
        document.body.style.overflowY = '';
      }, 300);
    }
  }

  // Check if previously verified
  if (isAgeVerified()) {
    document.documentElement.classList.add('wb-age-verified');
    modal.style.display = 'none';
    document.body.classList.remove('age-gate-locked');
    document.body.style.overflow = '';
    document.body.style.overflowY = '';
    return;
  }

  // Check if previously denied
  if (isAgeDenied()) {
    document.body.classList.add('age-gate-locked');
    modal.style.display = 'flex';
    switchView(viewDenied);
  } else {
    // First visit / unverified: display modal & lock scroll
    document.body.classList.add('age-gate-locked');
    modal.style.display = 'flex';
    switchView(viewQuestion);
  }

  // YES button clicked -> Require user to enter Date of Birth (2-step verification)
  if (btnYes) {
    btnYes.addEventListener('click', () => {
      clearError();
      switchView(viewDob);
      if (monthInput) {
        setTimeout(() => {
          monthInput.focus();
        }, 80);
      }
    });
  }

  // NO button clicked -> Display age restriction warning & block access
  if (btnNo) {
    btnNo.addEventListener('click', () => {
      try {
        sessionStorage.setItem(AGE_GATE_DENIED_KEY, 'true');
      } catch (e) {}
      document.body.classList.add('age-gate-locked');
      switchView(viewDenied);
    });
  }

  // Return to verification from Denied view
  const btnDeniedBack = document.getElementById('btnAgeDeniedBack');
  if (btnDeniedBack) {
    btnDeniedBack.addEventListener('click', () => {
      try {
        sessionStorage.removeItem(AGE_GATE_DENIED_KEY);
      } catch (e) {}
      switchView(viewQuestion);
    });
  }

  // Back button clicked -> Return to initial question
  if (btnBack) {
    btnBack.addEventListener('click', () => {
      clearError();
      switchView(viewQuestion);
    });
  }

  // Auto-advance and numeric filtering
  function setupDobInput(input, nextInput, prevInput, maxLen) {
    if (!input) return;

    input.addEventListener('input', () => {
      const cleanVal = input.value.replace(/[^0-9]/g, '');
      if (cleanVal !== input.value) {
        input.value = cleanVal;
      }
      clearError();

      if (input.value.length >= maxLen && nextInput) {
        nextInput.focus();
        nextInput.select();
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && input.value === '' && prevInput) {
        prevInput.focus();
      }
    });
  }

  setupDobInput(monthInput, dayInput, null, 2);
  setupDobInput(dayInput, yearInput, monthInput, 2);
  setupDobInput(yearInput, null, dayInput, 4);

  // Support pasting full date string into Month input
  if (monthInput) {
    monthInput.addEventListener('paste', (e) => {
      const pasteData = (e.clipboardData || window.clipboardData).getData('text');
      if (!pasteData) return;
      const parts = pasteData.trim().split(/[\/\-\.\s]+/);
      if (parts.length === 3 && parts[0].length <= 2 && parts[1].length <= 2 && parts[2].length === 4) {
        e.preventDefault();
        monthInput.value = parts[0].padStart(2, '0');
        if (dayInput) dayInput.value = parts[1].padStart(2, '0');
        if (yearInput) yearInput.value = parts[2];
        clearError();
        if (yearInput) yearInput.focus();
      }
    });
  }

  // Handle Date of Birth submission
  if (dobForm) {
    dobForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearError();

      const monthStr = monthInput ? monthInput.value.trim() : '';
      const dayStr = dayInput ? dayInput.value.trim() : '';
      const yearStr = yearInput ? yearInput.value.trim() : '';

      if (!monthStr || !dayStr || !yearStr) {
        showError('Please enter your complete date of birth (MM / DD / YYYY).');
        if (!monthStr && monthInput) monthInput.classList.add('input-error');
        if (!dayStr && dayInput) dayInput.classList.add('input-error');
        if (!yearStr && yearInput) yearInput.classList.add('input-error');
        return;
      }

      const m = parseInt(monthStr, 10);
      const d = parseInt(dayStr, 10);
      const y = parseInt(yearStr, 10);
      const currentYear = new Date().getFullYear();

      if (isNaN(m) || m < 1 || m > 12) {
        showError('Please enter a valid month (01 – 12).');
        if (monthInput) {
          monthInput.classList.add('input-error');
          monthInput.focus();
        }
        return;
      }

      function isLeap(year) {
        return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
      }
      const daysInMonth = [31, (isLeap(y) ? 29 : 28), 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
      const maxDays = daysInMonth[m - 1] || 31;

      if (isNaN(d) || d < 1 || d > maxDays) {
        showError('Please enter a valid day for the selected month.');
        if (dayInput) {
          dayInput.classList.add('input-error');
          dayInput.focus();
        }
        return;
      }

      if (isNaN(y) || y < 1900 || y > currentYear) {
        showError('Please enter a valid 4-digit birth year.');
        if (yearInput) {
          yearInput.classList.add('input-error');
          yearInput.focus();
        }
        return;
      }

      const birthDate = new Date(y, m - 1, d);
      if (
        birthDate.getFullYear() !== y ||
        birthDate.getMonth() !== m - 1 ||
        birthDate.getDate() !== d
      ) {
        showError('Please enter a valid date of birth.');
        return;
      }

      // Calculate age to exact day
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }

      if (age >= 21) {
        // AGE 21+ VERIFIED: Grant access
        if (submitBtn) {
          submitBtn.innerHTML = '<span>VERIFIED &bull; ENTERING...</span>';
          submitBtn.disabled = true;
        }
        grantAgeAccess();
      } else {
        // UNDER 21: Display restriction warning and prevent access
        try {
          sessionStorage.setItem(AGE_GATE_DENIED_KEY, 'true');
        } catch (err) {}
        switchView(viewDenied);
      }
    });
  }
}

