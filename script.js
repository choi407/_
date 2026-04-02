/* ═══════════════════════════════════════════
   CHOI — GLOBAL SCRIPT
   Product mapping, cursor, nav, reveal
═══════════════════════════════════════════ */

/* ── PRODUCT DATA ────────────────────────── */
const PRODUCTS = {
  black: {
    name: 'Black pini pekok',
    subtitle: 'Black motif phiphi‘s garden pini Pekok dress set Silk composition: mulberry silk with eri silk Set includes: Pini, Pekok, vamkok and blouse piece',
    collection: 'CHOI Essentials',
    thumbnail: 'black.jpg',
    images: ['black.jpg', 'Bside.png', 'Btop.png'],
    description: 'A study in restraint. The Black piece strips away the superfluous, leaving only what endures — clean lines born from the hills of Karbi Anglong. Crafted for those who understand that true luxury speaks in silence.',
    material: 'Heritage Cotton Blend',
    origin: 'Karbi Anglong, Assam',
    season: 'Perennial',
    fit: 'Structured',
    price: '₹ 4,800'
  },
  maroon: {
    name: 'Maroon pini pekok',
    subtitle: 'Maroon motif Nothengpi pini Pekok dress set Silk composition: mulberry silk with eri silk. Set includes: Pini, Pekok, vamkok and blouse piece',
    collection: 'CHOI Archive',
    thumbnail: 'maroon.jpg',
    images: ['maroon.jpg', 'Mside.png', 'Mtop.png'],
    description: 'Maroon — the colour of ritual and reverence. Steeped in the ceremonial hues of Northeastern India, this piece carries centuries of textile tradition into contemporary silhouette. Each fold is a conversation between past and present.',
    material: 'Handwoven Muga Blend',
    origin: 'Karbi Anglong, Assam',
    season: 'Autumn/Winter',
    fit: 'Relaxed Drape',
    price: '₹ 6,200'
  },
  gold: {
    name: 'Gold pini pekok',
    subtitle: 'Gold Nothengpi pini Pekok dress set Silk composition: mulberry silk with eri silk Set includes: Pini, Pekok, vamkok and blouse piece',
    collection: 'CHOI Prestige',
    thumbnail: 'Gold.jpg',
    images: ['Gfar.png', 'G.png', 'Gtop.png'],
    description: 'The Gold Edition is CHOI\'s most opulent expression. Where regional craft meets global vision — each garment is a testament to the artisans of the Brahmaputra valley. To wear Gold is to carry light.',
    material: 'Zari-threaded Silk Cotton',
    origin: 'Karbi Anglong, Assam',
    season: 'Festive / Resort',
    fit: 'Ceremonial',
    price: '₹ 9,500'
  },
  nehru: {
    name: 'Nehru jacket',
    subtitle: 'The Collar Reimagined',
    collection: 'CHOI Cultural',
    thumbnail: 'nehru.jpg',
    images: ['Nmix.png', 'Nside.png'],
    description: 'The Nehru — an icon reconstructed. CHOI takes the mandate collar and dissolves it into something fluid, something new. A garment that honours the political history of this subcontinent while refusing to be bound by it.',
    material: 'Linen Khadi Weave',
    origin: 'Karbi Anglong, Assam',
    season: 'Spring/Summer',
    fit: 'Contemporary Structured',
    price: '₹ 5,600'
  },
  ss19: {
    name: 'Pini pekok set',
    subtitle: 'Spring Summer Archive',
    collection: 'CHOI SS19',
    thumbnail: 'ss19.jpg',
    images: ['ss19.jpg'],
    description: 'The Spring/Summer 2019 piece that defined CHOI\'s ascent. Conceived during the monsoon months, this archive piece captures that particular tension between tradition and the urgency of the new. A collector\'s garment.',
    material: 'Fine Jersey Cotton',
    origin: 'Karbi Anglong, Assam',
    season: 'Spring/Summer 2019',
    fit: 'Oversized Archive',
    price: '₹ 7,800'
  }
};

/* ── CUSTOM CURSOR ───────────────────────── */
function initCursor() {
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Scale on hoverable elements
  const hoverables = document.querySelectorAll('a, button, .product-card, .showroom-card, .details-thumb, .filter-btn');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '20px';
      cursor.style.height = '20px';
      follower.style.width = '60px';
      follower.style.height = '60px';
      follower.style.borderColor = 'rgba(212,175,55,0.8)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '10px';
      cursor.style.height = '10px';
      follower.style.width = '36px';
      follower.style.height = '36px';
      follower.style.borderColor = 'rgba(212,175,55,0.5)';
    });
  });
}

/* ── NAVIGATION ──────────────────────────── */
function initNav() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  // Scroll behaviour
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // Mobile hamburger
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Active link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    if (link.getAttribute('href') === path) {
      link.classList.add('active');
    }
  });
}

/* ── SCROLL REVEAL ───────────────────────── */
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  reveals.forEach(el => observer.observe(el));
}

/* ── DETAILS PAGE ────────────────────────── */
function initDetails() {
  const mainImg = document.getElementById('details-main-img');
  const thumbsContainer = document.getElementById('details-thumbs');
  const productName = document.getElementById('details-name');
  const productSubtitle = document.getElementById('details-subtitle');
  const productCollection = document.getElementById('details-collection');
  const productDescription = document.getElementById('details-description');
  const metaMaterial = document.getElementById('meta-material');
  const metaOrigin = document.getElementById('meta-origin');
  const metaSeason = document.getElementById('meta-season');
  const metaFit = document.getElementById('meta-fit');

  if (!mainImg) return;

  // Read URL param
  const params = new URLSearchParams(window.location.search);
  const productKey = (params.get('product') || 'black').toLowerCase();
  const product = PRODUCTS[productKey] || PRODUCTS['black'];

  // Set page title
  document.title = `${product.name} — CHOI`;

  // Populate text
  if (productName) productName.textContent = product.name;
  if (productSubtitle) productSubtitle.textContent = product.subtitle;
  if (productCollection) productCollection.textContent = product.collection;
  if (productDescription) productDescription.textContent = product.description;
  if (metaMaterial) metaMaterial.textContent = product.material;
  if (metaOrigin) metaOrigin.textContent = product.origin;
  if (metaSeason) metaSeason.textContent = product.season;
  if (metaFit) metaFit.textContent = product.fit;
  const metaPrice = document.getElementById('meta-price');
  if (metaPrice) metaPrice.textContent = product.price;

  // Set main image
  mainImg.src = product.images[0];
  mainImg.alt = product.name;

  // Build thumbnails
  if (thumbsContainer) {
    thumbsContainer.innerHTML = '';
    product.images.forEach((src, i) => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = `${product.name} view ${i + 1}`;
      img.className = 'details-thumb' + (i === 0 ? ' active' : '');
      img.addEventListener('click', () => switchImage(src, img));
      thumbsContainer.appendChild(img);
    });
  }

  function switchImage(src, thumbEl) {
    mainImg.style.opacity = '0';
    mainImg.style.transform = 'scale(1.04)';
    setTimeout(() => {
      mainImg.src = src;
      mainImg.style.opacity = '1';
      mainImg.style.transform = '';
    }, 300);

    // Update active thumb
    document.querySelectorAll('.details-thumb').forEach(t => t.classList.remove('active'));
    thumbEl.classList.add('active');
  }
}

/* ── CONTACT FORM ────────────────────────── */
function initContact() {
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('success-msg');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn-primary');
    btn.style.pointerEvents = 'none';
    btn.querySelector('span').textContent = 'Sending...';

    setTimeout(() => {
      form.style.display = 'none';
      if (successMsg) {
        successMsg.classList.add('show');
      }
    }, 1200);
  });
}

/* ── SHOWROOM FILTERS ────────────────────── */
function initFilters() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.showroom-card');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'block';
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ── IMAGE LOAD FALLBACK ─────────────────── */
function initImageFallbacks() {
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
      // Elegant placeholder with gold gradient
      this.style.background = 'linear-gradient(135deg, #1a1a1a 0%, #111 50%, #1a1a1a 100%)';
      this.style.opacity = '0.8';
      this.removeAttribute('src');
    });
  });
}

/* ── INIT ────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initNav();
  initReveal();
  initDetails();
  initContact();
  initFilters();
  initImageFallbacks();
});
