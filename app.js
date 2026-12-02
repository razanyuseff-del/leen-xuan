/* ==========================================================================
   LEEN XUAN | لين شوان — Interactive Storefront & Multi-Image Product Browser
   ========================================================================== */

(() => {
  'use strict';

  // ==================== PRODUCT CATALOG ====================
  const PRODUCTS = [
    {
      id: 'cloud-necklace',
      inGrid: true,
      eyebrow: 'إصدار مجوهرات فاخرة',
      eyebrowClass: 'eyebrow-gold',
      title: 'عقد سحاب شوان',
      modalTitle: '«عقد سحاب شوان»',
      price: 5900,
      reviews: 18,
      description:
        'عقد منحوت بدقة مستوحى من غيوم الحظ الصينية، يتدلّى منه ثلاث ميداليات شمسية نجدية مرصّعة بعرق اللؤلؤ الطبيعي.',
      materialTitle: 'ذهب مصقول وعرق اللؤلؤ',
      materialSub: 'صياغة يدوية فاخرة',
      sizes: ['40cm', '42cm', '45cm', 'قابل للتعديل'],
      defaultSize: 'قابل للتعديل',
      cardObjectPosition: 'center center',
      images: [
        { src: 'assets/images/cloud-necklace-1.jpg', label: 'العرض الأساسي' },
        { src: 'assets/images/cloud-necklace-2.jpg', label: 'تفاصيل مقربة' },
        { src: 'assets/images/cloud-necklace-3.jpg', label: 'إطلالة الارتداء' },
      ],
    },
    {
      id: 'oasis-skirt',
      inGrid: true,
      eyebrow: 'تشكيلة الساتان المبتكر',
      eyebrowClass: 'eyebrow-burgundy',
      title: 'تنورة نخيل الواحة',
      modalTitle: '«تنورة نخيل الواحة»',
      price: 2850,
      reviews: 19,
      description:
        'تنورة حريرية بقصة أنثوية انسيابية، مزيّنة بتطريز سعف النخل التراثي وأزرار ذهبية ممتدة مع حزام منسوج بنقوش شرقية.',
      materialTitle: 'حرير التوت الطبيعي',
      materialSub: 'فاخر نخب أول 6A',
      sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
      defaultSize: 'S',
      cardObjectPosition: 'center 68%',
      images: [
        { src: 'assets/images/oasis-skirt-1.jpg', label: 'العرض الأمامي' },
        { src: 'assets/images/oasis-skirt-2.jpg', label: 'العرض الجانبي' },
      ],
    },
    {
      id: 'najd-dress',
      inGrid: true,
      eyebrow: 'الأخضر الملكي والذهب',
      eyebrowClass: 'eyebrow-olive',
      title: 'فستان سنابل نجد',
      modalTitle: '«فستان سنابل نجد»',
      price: 3400,
      reviews: 27,
      description:
        'فستان متوسط الطول بدرجة الأخضر الملكي، يجمع بين تطريز سنابل نجد الذهبية وزخارف السحاب الصيني على الأكمام الواسعة والحاشية.',
      materialTitle: 'حرير التوت الطبيعي',
      materialSub: 'فاخر نخب أول 6A',
      sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
      defaultSize: 'S',
      cardObjectPosition: 'center 16%',
      images: [
        { src: 'assets/images/najd-dress-1.jpg', label: 'العرض الأمامي' },
        { src: 'assets/images/najd-dress-2.jpg', label: 'العرض الجانبي' },
      ],
    },
    {
      id: 'diriyah-set',
      inGrid: true,
      eyebrow: 'الأكثر طلباً',
      eyebrowClass: 'eyebrow-green',
      title: 'طقم بريق الدرعية',
      modalTitle: '«طقم بريق الدرعية»',
      price: 3650,
      reviews: 31,
      description:
        'طقم راقٍ من قطعتين يجمع بلوزة بلون المريمية بأكمام مطوية مبطّنة بالذهب وتطريز شمسية نجدية مع تنورة كريمية مزيّنة بشراشيب ذهبية منسدلة.',
      materialTitle: 'حرير التوت الطبيعي',
      materialSub: 'فاخر نخب أول 6A',
      sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
      defaultSize: 'S',
      cardObjectPosition: 'center 34%',
      images: [
        { src: 'assets/images/diriyah-set-1.jpg', label: 'العرض الأمامي' },
        { src: 'assets/images/diriyah-set-2.jpg', label: 'العرض الجانبي' },
      ],
    },
    {
      id: 'xuan-pants',
      inGrid: true,
      eyebrow: 'القطعة الأيقونية',
      eyebrowClass: 'eyebrow-burgundy',
      title: 'بنطلون عقدة شوان',
      modalTitle: '«بنطلون عقدة شوان»',
      price: 2200,
      reviews: 22,
      description:
        'بنطلون بقصة واسعة انسيابية بلون القهوة الداكنة، مزيّن بأقفال بانكو الصينية الذهبية وطيّات الشيفون الكريمي مع حزام تراثي نجدي.',
      materialTitle: 'حرير التوت الطبيعي',
      materialSub: 'فاخر نخب أول 6A',
      sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
      defaultSize: 'S',
      cardObjectPosition: 'center 92%',
      images: [
        { src: 'assets/images/xuan-pants-1.jpg', label: 'العرض الأمامي' },
        { src: 'assets/images/xuan-pants-2.jpg', label: 'العرض الجانبي' },
      ],
    },
    {
      id: 'alula-kaftan',
      inGrid: false,
      eyebrow: 'القطعة الرئيسية ٠١ • تصميم حصري',
      eyebrowClass: 'eyebrow-burgundy',
      title: 'قفطان شمسة العُلا وسحاب شوان',
      modalTitle: '«قفطان شمسة العُلا وسحاب شوان»',
      price: 4200,
      reviews: 24,
      description:
        'قصة محتشمة بلون صخور العُلا، بتفاصيل تجمع شمسية نجد المطرّزة بالقصب الذهبي مع ياقة تشيونغسام عالية وأقفال بانكو ونقوش سحاب الحظ.',
      materialTitle: 'حرير التوت الطبيعي',
      materialSub: 'فاخر نخب أول 6A',
      sizes: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
      defaultSize: 'S',
      cardObjectPosition: 'center top',
      images: [
        { src: 'assets/images/kaftan-1.jpg', label: 'العرض الأمامي' },
        { src: 'assets/images/kaftan-2.jpg', label: 'العرض الجانبي' },
      ],
    },
  ];

  const FREE_GIFT_THRESHOLD_SAR = 1125; // ~$300 USD
  const STORAGE_KEY = 'leen_xuan_bag_v1';

  // ==================== HELPERS ====================
  const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

  function toArabicDigits(value) {
    return String(value).replace(/\d/g, (d) => ARABIC_DIGITS[Number(d)]);
  }

  function formatSAR(amount) {
    const formatted = Number(amount).toLocaleString('en-US');
    return `${toArabicDigits(formatted)} ر.س`;
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  // ==================== STATE ====================
  let cart = loadCart();
  let activeProduct = null;
  let activeImageIndex = 0;
  let selectedSize = 'S';
  let introTimer = null;
  let toastTimer = null;
  let touchStartX = 0;

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved)) return saved;
    } catch (_) {
      // ignore storage errors
    }
    return [];
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (_) {
      // ignore storage errors
    }
  }

  // ==================== DOM ELEMENTS ====================
  const introSplash = document.getElementById('intro-splash');
  const introSkipBtn = document.getElementById('intro-skip-btn');
  const replayIntroBtn = document.getElementById('replay-intro-btn');

  const headerBagBtn = document.getElementById('header-bag-btn');
  const headerBagCount = document.getElementById('header-bag-count');
  const heroBagBtn = document.getElementById('hero-bag-btn');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavPanel = document.getElementById('mobile-nav-panel');

  const productsGrid = document.getElementById('products-grid');

  // Featured Kaftan elements
  const featuredMainImg = document.getElementById('featured-main-img');
  const featuredImageTrigger = document.getElementById('featured-image-trigger');
  const featuredTitleTrigger = document.getElementById('featured-title-trigger');
  const featuredAddBtn = document.getElementById('featured-add-btn');
  const featuredBrowseBtn = document.getElementById('featured-browse-btn');
  const featuredAngleBtns = document.querySelectorAll('[data-featured-idx]');

  // Product Modal elements
  const productModal = document.getElementById('product-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalMainImage = document.getElementById('modal-main-image');
  const modalAngleLabel = document.getElementById('modal-angle-label');
  const modalCounterLabel = document.getElementById('modal-counter-label');
  const modalThumbs = document.getElementById('modal-thumbs');
  const galleryPrevBtn = document.getElementById('gallery-prev-btn');
  const galleryNextBtn = document.getElementById('gallery-next-btn');
  const galleryZoomBtn = document.getElementById('gallery-zoom-btn');

  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalTitle = document.getElementById('modal-product-title');
  const modalReviewsCount = document.getElementById('modal-reviews-count');
  const modalPrice = document.getElementById('modal-price');
  const modalDescription = document.getElementById('modal-description');
  const modalSelectedSize = document.getElementById('modal-selected-size');
  const modalSizeBar = document.getElementById('modal-size-bar');
  const modalBuyNowBtn = document.getElementById('modal-buy-now-btn');
  const modalAddCartBtn = document.getElementById('modal-add-cart-btn');
  const modalMaterialTitle = document.getElementById('modal-material-title');
  const modalMaterialSub = document.getElementById('modal-material-sub');

  // Lightbox elements
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
  const lightboxNextBtn = document.getElementById('lightbox-next-btn');

  // Size Guide elements
  const sizeGuideModal = document.getElementById('size-guide-modal');
  const openSizeGuideBtn = document.getElementById('open-size-guide-btn');
  const closeSizeGuideBtn = document.getElementById('close-size-guide-btn');

  // Bag Drawer elements
  const bagDrawerBackdrop = document.getElementById('bag-drawer-backdrop');
  const closeBagBtn = document.getElementById('close-bag-btn');
  const bagDrawerSubtitle = document.getElementById('bag-drawer-subtitle');
  const bagItemsList = document.getElementById('bag-items-list');
  const bagDrawerFooter = document.getElementById('bag-drawer-footer');
  const bagSubtotal = document.getElementById('bag-subtotal');
  const giftProgressText = document.getElementById('gift-progress-text');
  const giftProgressFill = document.getElementById('gift-progress-fill');
  const proceedCheckoutBtn = document.getElementById('proceed-checkout-btn');

  // Checkout Modal elements
  const checkoutModal = document.getElementById('checkout-modal');
  const closeCheckoutBtn = document.getElementById('close-checkout-btn');
  const checkoutForm = document.getElementById('checkout-form');
  const checkoutOrderSummary = document.getElementById('checkout-order-summary');
  const checkoutSuccess = document.getElementById('checkout-success');
  const checkoutSuccessMsg = document.getElementById('checkout-success-msg');
  const checkoutOrderRef = document.getElementById('checkout-order-ref');
  const checkoutDoneBtn = document.getElementById('checkout-done-btn');

  const toastBar = document.getElementById('toast-bar');

  // ==================== 1. INTRO SPLASH LOGIC ====================
  function startIntroSplash(durationMs = 2650) {
    clearTimeout(introTimer);
    introSplash.classList.remove('is-hidden', 'is-exiting');
    document.body.classList.add('intro-active');

    // Restart CSS animations cleanly when replaying
    const inner = introSplash.querySelector('.intro-inner');
    if (inner) {
      const clone = inner.cloneNode(true);
      inner.parentNode.replaceChild(clone, inner);
    }

    introTimer = setTimeout(() => {
      dismissIntroSplash();
    }, durationMs);
  }

  function dismissIntroSplash() {
    clearTimeout(introTimer);
    if (introSplash.classList.contains('is-exiting')) return;
    introSplash.classList.add('is-exiting');
    document.body.classList.remove('intro-active');
    setTimeout(() => {
      introSplash.classList.add('is-hidden');
    }, 880);
  }

  introSplash.addEventListener('click', dismissIntroSplash);
  introSkipBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dismissIntroSplash();
  });
  replayIntroBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    startIntroSplash(2800);
  });

  // ==================== 2. RENDER 5-CARD COLLECTION GRID ====================
  function renderCollectionGrid() {
    const gridProducts = PRODUCTS.filter((p) => p.inGrid);
    productsGrid.innerHTML = gridProducts
      .map((product) => {
        const primary = product.images[0];
        const secondary = product.images[1] || primary;
        const countLabel =
          product.images.length === 3
            ? '٣ صور'
            : `${toArabicDigits(product.images.length)} صور`;

        return `
          <article class="product-card" data-product-id="${product.id}" tabindex="0" role="button" aria-label="تصفح ${product.title}">
            <div class="product-card-media">
              <div class="product-img-viewport">
                <img
                  src="${primary.src}"
                  alt="${product.title} - ${primary.label}"
                  class="product-card-img img-primary"
                  style="object-position: ${product.cardObjectPosition}"
                  loading="lazy"
                />
                <img
                  src="${secondary.src}"
                  alt="${product.title} - ${secondary.label}"
                  class="product-card-img img-secondary"
                  style="object-position: ${product.cardObjectPosition}"
                  loading="lazy"
                />
                <span class="card-photo-badge" aria-label="يحتوي على ${countLabel}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <circle cx="8.5" cy="10.5" r="1.5" />
                    <path d="M21 15l-5-5L5 21" />
                  </svg>
                  ${countLabel}
                </span>
                <span class="card-browse-chip">تصفح القطعة</span>
              </div>
            </div>

            <div class="product-card-body">
              <span class="product-eyebrow ${product.eyebrowClass}">${product.eyebrow}</span>
              <h3 class="product-card-title">${product.title}</h3>
              <div class="product-card-price">${formatSAR(product.price)}</div>
            </div>
          </article>
        `;
      })
      .join('');

    productsGrid.querySelectorAll('.product-card').forEach((card) => {
      const openHandler = () => openProductModal(card.dataset.productId);
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  // ==================== 3. FEATURED KAFTAN CONTROLS ====================
  const kaftanProduct = getProductById('alula-kaftan');

  featuredAngleBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(btn.dataset.featuredIdx);
      if (!kaftanProduct || !kaftanProduct.images[idx]) return;

      featuredAngleBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      featuredMainImg.style.opacity = '0.35';
      setTimeout(() => {
        featuredMainImg.src = kaftanProduct.images[idx].src;
        featuredMainImg.alt = `${kaftanProduct.title} - ${kaftanProduct.images[idx].label}`;
        featuredMainImg.style.opacity = '1';
      }, 150);
    });
  });

  function openKaftanModal() {
    openProductModal('alula-kaftan');
  }

  featuredImageTrigger.addEventListener('click', openKaftanModal);
  featuredImageTrigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openKaftanModal();
    }
  });
  featuredTitleTrigger.addEventListener('click', openKaftanModal);
  featuredTitleTrigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openKaftanModal();
    }
  });
  featuredBrowseBtn.addEventListener('click', openKaftanModal);

  featuredAddBtn.addEventListener('click', () => {
    addToCart('alula-kaftan', kaftanProduct.defaultSize);
    showToast(`تمت إضافة «${kaftanProduct.title}» إلى حقيبة التسوق`);
  });

  // ==================== 4. PRODUCT DETAIL MODAL & MULTI-IMAGE GALLERY ====================
  function openProductModal(productId, startIdx = 0) {
    const product = getProductById(productId);
    if (!product) return;

    activeProduct = product;
    activeImageIndex = startIdx;
    selectedSize = product.defaultSize;

    modalEyebrow.textContent = product.eyebrow;
    modalTitle.textContent = product.modalTitle;
    modalReviewsCount.textContent = `${product.reviews} تقييماً`;
    modalPrice.textContent = formatSAR(product.price);
    modalDescription.textContent = product.description;
    modalMaterialTitle.textContent = product.materialTitle;
    modalMaterialSub.textContent = product.materialSub;

    renderModalSizes();
    renderModalThumbnails();
    updateGalleryImage(false);

    productModal.hidden = false;
    syncBodyScrollLock();
  }

  function closeProductModal() {
    productModal.hidden = true;
    syncBodyScrollLock();
  }

  function renderModalSizes() {
    if (!activeProduct) return;
    modalSelectedSize.textContent = selectedSize;
    modalSizeBar.innerHTML = activeProduct.sizes
      .map(
        (size) => `
        <button
          type="button"
          class="size-btn ${size === selectedSize ? 'active' : ''}"
          data-size="${size}"
          role="radio"
          aria-checked="${size === selectedSize}"
        >${size}</button>
      `
      )
      .join('');

    modalSizeBar.querySelectorAll('.size-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.size;
        modalSelectedSize.textContent = selectedSize;
        modalSizeBar.querySelectorAll('.size-btn').forEach((b) => {
          const isSelected = b.dataset.size === selectedSize;
          b.classList.toggle('active', isSelected);
          b.setAttribute('aria-checked', String(isSelected));
        });
      });
    });
  }

  function renderModalThumbnails() {
    if (!activeProduct) return;
    modalThumbs.innerHTML = activeProduct.images
      .map(
        (img, idx) => `
        <button
          type="button"
          class="gallery-thumb-btn ${idx === activeImageIndex ? 'active' : ''}"
          data-thumb-idx="${idx}"
          role="tab"
          aria-selected="${idx === activeImageIndex}"
          aria-label="${img.label}"
        >
          <img src="${img.src}" alt="${activeProduct.title} - ${img.label}" />
          <span class="thumb-caption">${img.label}</span>
        </button>
      `
      )
      .join('');

    modalThumbs.querySelectorAll('.gallery-thumb-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeImageIndex = Number(btn.dataset.thumbIdx);
        updateGalleryImage(true);
      });
    });
  }

  function updateGalleryImage(animate = true) {
    if (!activeProduct) return;
    const total = activeProduct.images.length;
    const current = activeProduct.images[activeImageIndex];

    const applyImage = () => {
      modalMainImage.src = current.src;
      modalMainImage.alt = `${activeProduct.title} - ${current.label}`;
      modalAngleLabel.textContent = current.label;
      modalCounterLabel.textContent = `${toArabicDigits(activeImageIndex + 1)} / ${toArabicDigits(total)}`;
      modalMainImage.classList.remove('is-swapping');
    };

    if (animate) {
      modalMainImage.classList.add('is-swapping');
      setTimeout(applyImage, 130);
    } else {
      applyImage();
    }

    modalThumbs.querySelectorAll('.gallery-thumb-btn').forEach((btn, idx) => {
      const isActive = idx === activeImageIndex;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    // Keep lightbox synced if open
    if (!lightboxModal.hidden) {
      lightboxImg.src = current.src;
      lightboxImg.alt = `${activeProduct.title} - ${current.label}`;
      lightboxCaption.textContent = `${activeProduct.title} — ${current.label} (${toArabicDigits(activeImageIndex + 1)} / ${toArabicDigits(total)})`;
    }
  }

  function stepGallery(delta) {
    if (!activeProduct) return;
    const len = activeProduct.images.length;
    activeImageIndex = (activeImageIndex + delta + len) % len;
    updateGalleryImage(true);
  }

  galleryPrevBtn.addEventListener('click', () => stepGallery(-1));
  galleryNextBtn.addEventListener('click', () => stepGallery(1));

  // Touch swipe inside product gallery
  modalMainImage.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );

  modalMainImage.addEventListener(
    'touchend',
    (e) => {
      const deltaX = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(deltaX) > 42) {
        stepGallery(deltaX > 0 ? -1 : 1);
      }
    },
    { passive: true }
  );

  // Lightbox Zoom
  function openLightbox() {
    if (!activeProduct) return;
    const current = activeProduct.images[activeImageIndex];
    const total = activeProduct.images.length;
    lightboxImg.src = current.src;
    lightboxImg.alt = `${activeProduct.title} - ${current.label}`;
    lightboxCaption.textContent = `${activeProduct.title} — ${current.label} (${toArabicDigits(activeImageIndex + 1)} / ${toArabicDigits(total)})`;
    lightboxModal.hidden = false;
    syncBodyScrollLock();
  }

  function closeLightbox() {
    lightboxModal.hidden = true;
    syncBodyScrollLock();
  }

  modalMainImage.addEventListener('click', openLightbox);
  galleryZoomBtn.addEventListener('click', openLightbox);
  lightboxCloseBtn.addEventListener('click', closeLightbox);
  lightboxPrevBtn.addEventListener('click', () => stepGallery(-1));
  lightboxNextBtn.addEventListener('click', () => stepGallery(1));
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Modal Close handlers
  modalCloseBtn.addEventListener('click', closeProductModal);
  productModal.addEventListener('click', (e) => {
    if (e.target === productModal) closeProductModal();
  });

  // Modal Cart & Buy Now actions
  modalAddCartBtn.addEventListener('click', () => {
    if (!activeProduct) return;
    addToCart(activeProduct.id, selectedSize);
    showToast(`تمت إضافة ${activeProduct.title} (${selectedSize}) إلى السلة`);
  });

  modalBuyNowBtn.addEventListener('click', () => {
    if (!activeProduct) return;
    addToCart(activeProduct.id, selectedSize);
    closeProductModal();
    openCheckoutModal();
  });

  // ==================== 5. SIZE GUIDE MODAL ====================
  openSizeGuideBtn.addEventListener('click', () => {
    sizeGuideModal.hidden = false;
    syncBodyScrollLock();
  });

  function closeSizeGuide() {
    sizeGuideModal.hidden = true;
    syncBodyScrollLock();
  }

  closeSizeGuideBtn.addEventListener('click', closeSizeGuide);
  sizeGuideModal.addEventListener('click', (e) => {
    if (e.target === sizeGuideModal) closeSizeGuide();
  });

  // ==================== 6. SHOPPING BAG DRAWER ====================
  function addToCart(productId, size) {
    const product = getProductById(productId);
    if (!product) return;

    const existing = cart.find((item) => item.id === productId && item.size === size);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: productId,
        size,
        qty: 1,
      });
    }
    saveCart();
    renderCartUI();
  }

  function updateItemQty(productId, size, delta) {
    const idx = cart.findIndex((item) => item.id === productId && item.size === size);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart();
    renderCartUI();
  }

  function removeCartItem(productId, size) {
    cart = cart.filter((item) => !(item.id === productId && item.size === size));
    saveCart();
    renderCartUI();
  }

  function getCartTotals() {
    let totalItems = 0;
    let subtotal = 0;
    cart.forEach((item) => {
      const p = getProductById(item.id);
      if (p) {
        totalItems += item.qty;
        subtotal += p.price * item.qty;
      }
    });
    return { totalItems, subtotal };
  }

  function renderCartUI() {
    const { totalItems, subtotal } = getCartTotals();

    headerBagCount.textContent = toArabicDigits(totalItems);
    bagDrawerSubtitle.textContent =
      totalItems === 0
        ? 'حقيبتك فارغة حالياً'
        : `${toArabicDigits(totalItems)} ${totalItems === 1 ? 'قطعة' : 'قطع'} في حقيبتك`;

    // Gift threshold progress
    const progressPct = Math.min(100, Math.round((subtotal / FREE_GIFT_THRESHOLD_SAR) * 100));
    giftProgressFill.style.width = `${progressPct}%`;
    if (subtotal >= FREE_GIFT_THRESHOLD_SAR) {
      giftProgressText.textContent = 'مبارك! تأهل طلبك لهدية لين شوان المجانية الفاخرة ✦';
    } else {
      const remaining = FREE_GIFT_THRESHOLD_SAR - subtotal;
      giftProgressText.textContent = `أضيفي قطعًا بقيمة ${formatSAR(remaining)} للحصول على هدية مجانية فاخرة ✦`;
    }

    if (cart.length === 0) {
      bagItemsList.innerHTML = `
        <div class="bag-empty-state">
          <div class="bag-empty-icon">✦</div>
          <p>لم تضيفي أي قطعة بعد.<br />تصفحي تشكيلة الخريف الحصرية لاختيار إطلالتك.</p>
        </div>
      `;
      bagDrawerFooter.hidden = true;
      return;
    }

    bagDrawerFooter.hidden = false;
    bagSubtotal.textContent = formatSAR(subtotal);

    bagItemsList.innerHTML = cart
      .map((item) => {
        const p = getProductById(item.id);
        if (!p) return '';
        return `
          <div class="bag-item-row">
            <img src="${p.images[0].src}" alt="${p.title}" class="bag-item-thumb" />
            <div class="bag-item-info">
              <div class="bag-item-top">
                <div class="bag-item-title">${p.title}</div>
                <button type="button" class="bag-remove-btn" data-remove-id="${item.id}" data-remove-size="${item.size}" aria-label="حذف القطعة">✕</button>
              </div>
              <div class="bag-item-meta">المقاس: ${item.size}</div>
              <div class="bag-item-bottom">
                <div class="bag-item-price">${formatSAR(p.price * item.qty)}</div>
                <div class="qty-controls">
                  <button type="button" class="qty-btn" data-qty-id="${item.id}" data-qty-size="${item.size}" data-qty-delta="1" aria-label="زيادة">+</button>
                  <span>${toArabicDigits(item.qty)}</span>
                  <button type="button" class="qty-btn" data-qty-id="${item.id}" data-qty-size="${item.size}" data-qty-delta="-1" aria-label="إنقاص">−</button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    bagItemsList.querySelectorAll('.bag-remove-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        removeCartItem(btn.dataset.removeId, btn.dataset.removeSize);
      });
    });

    bagItemsList.querySelectorAll('.qty-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateItemQty(btn.dataset.qtyId, btn.dataset.qtySize, Number(btn.dataset.qtyDelta));
      });
    });
  }

  function openBagDrawer() {
    renderCartUI();
    bagDrawerBackdrop.hidden = false;
    syncBodyScrollLock();
  }

  function closeBagDrawer() {
    bagDrawerBackdrop.hidden = true;
    syncBodyScrollLock();
  }

  headerBagBtn.addEventListener('click', openBagDrawer);
  heroBagBtn.addEventListener('click', openBagDrawer);
  closeBagBtn.addEventListener('click', closeBagDrawer);
  bagDrawerBackdrop.addEventListener('click', (e) => {
    if (e.target === bagDrawerBackdrop) closeBagDrawer();
  });

  // ==================== 7. CHECKOUT MODAL ====================
  function openCheckoutModal() {
    const { subtotal } = getCartTotals();
    if (cart.length === 0) {
      showToast('حقيبة التسوق فارغة، اختاري قطعة أولاً');
      return;
    }

    closeBagDrawer();
    checkoutForm.hidden = false;
    checkoutSuccess.hidden = true;

    const linesHtml = cart
      .map((item) => {
        const p = getProductById(item.id);
        if (!p) return '';
        return `
          <div class="checkout-summary-line">
            <span>${p.title} (${item.size}) × ${toArabicDigits(item.qty)}</span>
            <strong>${formatSAR(p.price * item.qty)}</strong>
          </div>
        `;
      })
      .join('');

    const giftLine =
      subtotal >= FREE_GIFT_THRESHOLD_SAR
        ? `<div class="checkout-summary-line"><span>هدية لين شوان الفاخرة ✦</span><strong class="free-tag">مجانية</strong></div>`
        : '';

    checkoutOrderSummary.innerHTML = `
      ${linesHtml}
      ${giftLine}
      <div class="checkout-summary-line"><span>الشحن الدولي المؤمّن</span><strong class="free-tag">مجاني</strong></div>
      <div class="checkout-summary-line checkout-summary-total">
        <span>الإجمالي المستحق</span>
        <strong>${formatSAR(subtotal)}</strong>
      </div>
    `;

    checkoutModal.hidden = false;
    syncBodyScrollLock();
  }

  function closeCheckoutModal() {
    checkoutModal.hidden = true;
    syncBodyScrollLock();
  }

  proceedCheckoutBtn.addEventListener('click', openCheckoutModal);
  closeCheckoutBtn.addEventListener('click', closeCheckoutModal);
  checkoutDoneBtn.addEventListener('click', closeCheckoutModal);
  checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) closeCheckoutModal();
  });

  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(checkoutForm);
    const fullName = String(data.get('fullName') || '').trim();
    const city = String(data.get('city') || '').trim();
    const orderNum = `LX-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    checkoutForm.hidden = true;
    checkoutSuccess.hidden = false;
    checkoutOrderRef.textContent = `رقم الطلب: ${orderNum}`;
    checkoutSuccessMsg.textContent = `شكراً لكِ يا ${fullName}. سيتم تجهيز قطعك الحصرية وتغليفها بعناية فائقة وشحنها مجاناً إلى ${city}.`;

    cart = [];
    saveCart();
    renderCartUI();
    checkoutForm.reset();
  });

  // ==================== 8. MOBILE NAV & GLOBAL KEYBOARD ====================
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileNavPanel.classList.toggle('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobileNavPanel.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNavPanel.classList.remove('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  function syncBodyScrollLock() {
    const anyModalOpen =
      !productModal.hidden ||
      !lightboxModal.hidden ||
      !sizeGuideModal.hidden ||
      !bagDrawerBackdrop.hidden ||
      !checkoutModal.hidden;
    document.body.classList.toggle('modal-open', anyModalOpen);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!lightboxModal.hidden) return closeLightbox();
      if (!sizeGuideModal.hidden) return closeSizeGuide();
      if (!checkoutModal.hidden) return closeCheckoutModal();
      if (!bagDrawerBackdrop.hidden) return closeBagDrawer();
      if (!productModal.hidden) return closeProductModal();
    }

    // Keyboard arrow navigation when browsing product images
    if (!productModal.hidden || !lightboxModal.hidden) {
      if (e.key === 'ArrowRight') {
        stepGallery(-1);
      } else if (e.key === 'ArrowLeft') {
        stepGallery(1);
      }
    }
  });

  // ==================== 9. TOAST NOTIFICATION ====================
  function showToast(message) {
    clearTimeout(toastTimer);
    toastBar.textContent = message;
    toastBar.classList.add('is-visible');
    toastTimer = setTimeout(() => {
      toastBar.classList.remove('is-visible');
    }, 3000);
  }

  // ==================== INIT ====================
  renderCollectionGrid();
  renderCartUI();
  startIntroSplash(2800);
})();
