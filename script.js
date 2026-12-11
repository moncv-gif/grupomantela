/**
 * Grupo Mantela - Interacciones
 * Menú móvil, carrusel de propiedades (filtros + drag + dots + teclado),
 * preselección de servicio, modal de inventario, formulario y animaciones.
 */
(function () {
  'use strict';

  // 1) Menú móvil
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  if (mobileToggle && mobileDrawer) {
    const setMobileMenu = (open) => {
      mobileDrawer.classList.toggle('is-open', open);
      if (iconOpen) iconOpen.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
      mobileToggle.setAttribute('aria-expanded', String(open));
    };

    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('is-open');
      setMobileMenu(!isOpen);
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    // Cierra el menú móvil al hacer clic fuera
    document.addEventListener('click', (e) => {
      if (window.innerWidth >= 1024) return;
      const clickInsideMenu = mobileDrawer.contains(e.target);
      const clickOnToggle = mobileToggle.contains(e.target);
      if (!clickInsideMenu && !clickOnToggle && mobileDrawer.classList.contains('is-open')) {
        setMobileMenu(false);
      }
    });
  }

  // 1b) Header: transición al hacer scroll
  const topNavbar = document.getElementById('top-navbar');
  const syncNavbarScroll = () => {
    if (!topNavbar) return;
    topNavbar.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  syncNavbarScroll();
  window.addEventListener('scroll', syncNavbarScroll, { passive: true });

  // 1c) Hero reveal al cargar
  const heroRevealItems = document.querySelectorAll('.hero-reveal');
  if (heroRevealItems.length) {
    requestAnimationFrame(() => {
      heroRevealItems.forEach((el) => el.classList.add('is-visible'));
    });
  }

  // 2) Datos de propiedades
  const PROPERTIES = [
    {
      operation: 'Venta',
      badge: 'VENTA',
      location: 'LA CIMA, ZAPOPAN, JALISCO',
      title: 'Residencia La Cima',
      price: '$12,850,000 MXN',
      description: 'Residencia contemporánea con espacios abiertos, acabados de calidad y excelente iluminación natural en zona residencial.',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      alt: 'Residencia La Cima, casa en venta en Zapopan',
      specs: [['Medidas', '430 m² construcción'], ['Habitaciones', '4 recámaras'], ['Sala / Comedor', 'Sala-comedor integrados'], ['Estacionamiento', '3 cajones']]
    },
    {
      operation: 'Venta',
      badge: 'VENTA',
      location: 'PUERTA DE HIERRO, ZAPOPAN, JALISCO',
      title: 'Departamento Andares',
      price: '$7,490,000 MXN',
      description: 'Departamento de lujo con vista panorámica, distribución funcional y acceso a amenidades de primer nivel.',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      alt: 'Departamento Andares en venta en Puerta de Hierro, Zapopan',
      specs: [['Medidas', '188 m²'], ['Habitaciones', '3 recámaras'], ['Sala / Comedor', 'Área sala-comedor'], ['Estacionamiento', '2 cajones']]
    },
    {
      operation: 'Renta',
      badge: 'RENTA',
      location: 'PROVIDENCIA, GUADALAJARA, JALISCO',
      title: 'Loft Punto Sao Paulo',
      price: '$38,000 MXN / mes',
      description: 'Loft moderno en zona premium, ideal para vivienda ejecutiva o inversión con alta demanda de renta.',
      image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80',
      alt: 'Loft Punto Sao Paulo en renta en Providencia, Guadalajara',
      specs: [['Medidas', '136 m²'], ['Habitaciones', '2 recámaras'], ['Sala / Comedor', 'Sala-comedor con terraza'], ['Estacionamiento', '2 cajones']]
    },
    {
      operation: 'Venta',
      badge: 'VENTA',
      location: 'COLINAS DE SAN JAVIER, GUADALAJARA, JALISCO',
      title: 'Casa Colinas de San Javier',
      price: '$9,750,000 MXN',
      description: 'Casa familiar en zona consolidada, con amplios espacios sociales, jardín y excelente conectividad.',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      alt: 'Casa en venta en Colinas de San Javier, Guadalajara',
      specs: [['Medidas', '320 m² construcción / 280 m² terreno'], ['Habitaciones', '3 recámaras'], ['Sala / Comedor', 'Sala y comedor independientes'], ['Estacionamiento', '2 cajones']]
    },
    {
      operation: 'Renta',
      badge: 'RENTA',
      location: 'PROVIDENCIA, GUADALAJARA, JALISCO',
      title: 'Local Comercial Providencia',
      price: '$45,000 MXN / mes',
      description: 'Local comercial en avenida de alto flujo, ideal para oficina, showroom o servicio especializado.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      alt: 'Local comercial en renta en Providencia, Guadalajara',
      specs: [['Medidas', '210 m²'], ['Distribución', 'Área abierta + 2 privados'], ['Sala / Comedor', 'Área de recepción / espera'], ['Estacionamiento', '4 cajones']]
    },
    {
      operation: 'Venta',
      badge: 'VENTA',
      location: 'CIUDAD GRANJA, ZAPOPAN, JALISCO',
      title: 'Departamento Ciudad Granja',
      price: '$4,950,000 MXN',
      description: 'Departamento funcional con buena distribución, iluminación natural y ubicación estratégica al sur de Zapopan.',
      image: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1200&q=80',
      alt: 'Departamento en venta en Ciudad Granja, Zapopan',
      specs: [['Medidas', '145 m²'], ['Habitaciones', '3 recámaras'], ['Sala / Comedor', 'Sala-comedor corrido'], ['Estacionamiento', '2 cajones']]
    }
  ];

  // 3) Carrusel de propiedades + filtros
  const trackEl = document.getElementById('properties-track');
  const viewportEl = document.getElementById('properties-viewport');
  const dotsEl = document.getElementById('properties-dots');
  const prevBtn = document.getElementById('prop-prev');
  const nextBtn = document.getElementById('prop-next');
  const filterButtons = document.querySelectorAll('.filter-pill');

  let activeFilter = 'Todos';
  let visibleProperties = PROPERTIES.slice();
  let activeIndex = 0;
  let isDragging = false;
  let didDrag = false;
  let startX = 0;
  let currentDeltaX = 0;

  function getFiltered() {
    return activeFilter === 'Todos' ? PROPERTIES.slice() : PROPERTIES.filter((p) => p.operation === activeFilter);
  }

  function getCircularOffset(index, total, current) {
    let diff = index - current;
    const half = Math.floor(total / 2);
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
    return diff;
  }

  function renderCarousel() {
    if (!trackEl || !dotsEl) return;
    visibleProperties = getFiltered();
    if (visibleProperties.length === 0) {
      trackEl.innerHTML = '<div class="p-8 text-sm text-stonegray">No hay propiedades en esta categoría.</div>';
      dotsEl.innerHTML = '';
      return;
    }
    if (activeIndex >= visibleProperties.length) activeIndex = 0;

    trackEl.innerHTML = '';
    visibleProperties.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = 'property-slide';
      card.setAttribute('aria-label', item.title);

      const specsHtml = item.specs.map(([label, value]) => `
        <div>
          <dt class="uppercase tracking-[0.08em] text-[9px] text-mutedgray">${label}</dt>
          <dd class="text-obsidian/85 mt-0.5">${value}</dd>
        </div>`).join('');

      card.innerHTML = `
        <div>
          <div class="slide-media">
            <img src="${item.image}" alt="${item.alt}" loading="lazy" onerror="this.onerror=null;this.src='https://placehold.co/800x600/e5e3dc/090909?text=Propiedad';" />
            <span class="absolute top-3.5 left-3.5 bg-obsidian text-white text-[10px] font-semibold tracking-[0.16em] uppercase px-2.5 py-1">${item.badge}</span>
          </div>
          <div class="slide-body space-y-3">
            <div class="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-stonegray">
              <svg class="w-3.5 h-3.5 shrink-0 text-obsidian/70" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>
              <span>${item.location}</span>
            </div>
            <h3 class="font-editorial text-2xl sm:text-[27px] font-normal text-obsidian leading-tight">${item.title}</h3>
            <p class="text-sm sm:text-[15px] font-semibold text-obsidian">${item.price}</p>
            <p class="text-xs leading-relaxed text-stonegray">${item.description}</p>
          </div>
        </div>
        <div class="slide-specs">
          <dl class="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px] text-stonegray">${specsHtml}</dl>
        </div>
      `;

      card.addEventListener('click', () => {
        if (didDrag) return;
        if (index !== activeIndex) {
          activeIndex = index;
          layoutCarousel();
          return;
        }
        openPropertyDetail(item);
      });

      trackEl.appendChild(card);
    });

    renderDots();
    layoutCarousel();
  }

  function layoutCarousel(dragDeltaX) {
    const total = visibleProperties.length;
    const cards = trackEl ? trackEl.querySelectorAll('.property-slide') : [];
    if (!total || !cards.length) return;
    const dragX = dragDeltaX || 0;
    const isMobile = window.innerWidth <= 768;
    const stepX = isMobile ? Math.min(window.innerWidth * 0.34, 150) : Math.min(window.innerWidth * 0.22, 300);

    cards.forEach((card, idx) => {
      const offset = getCircularOffset(idx, total, activeIndex);
      const abs = Math.abs(offset);
      const dragShift = dragX * (1 - Math.min(abs, 2) * 0.25);

      let translateX = offset * stepX + dragShift;
      let translateY = 0;
      let scale = 0.82;
      let zIndex = 5;
      let opacity = 0;
      let blur = 'blur(0px)';

      if (offset === 0) {
        translateY = -8;
        scale = 1.03;
        zIndex = 30;
        opacity = 1;
      } else if (abs === 1) {
        translateY = 10;
        scale = 0.9;
        zIndex = 20;
        opacity = 0.92;
      } else if (abs === 2) {
        translateY = 18;
        scale = 0.82;
        zIndex = 10;
        opacity = isMobile ? 0 : 0.55;
      } else {
        translateY = 24;
        scale = 0.76;
        zIndex = 1;
        opacity = 0;
      }

      card.dataset.offset = String(offset);
      card.style.zIndex = String(zIndex);
      card.style.opacity = String(opacity);
      card.style.pointerEvents = abs <= 2 ? 'auto' : 'none';
      card.style.filter = blur;
      card.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`;
    });

    updateDots();
  }

  function renderDots() {
    if (!dotsEl) return;
    dotsEl.innerHTML = '';
    visibleProperties.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'carousel-dot';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-label', `Ir a ${item.title}`);
      btn.addEventListener('click', () => {
        activeIndex = idx;
        layoutCarousel();
      });
      dotsEl.appendChild(btn);
    });
    updateDots();
  }

  function updateDots() {
    if (!dotsEl) return;
    const dotBtns = dotsEl.querySelectorAll('.carousel-dot');
    dotBtns.forEach((btn, idx) => {
      const isCurrent = idx === activeIndex;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });
  }

  function stepSlide(delta) {
    const total = visibleProperties.length;
    if (!total) return;
    activeIndex = (activeIndex + delta + total) % total;
    layoutCarousel();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => stepSlide(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepSlide(1));

  // Teclado (cuando el carrusel tiene foco)
  if (viewportEl) {
    viewportEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); stepSlide(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); stepSlide(-1); }
    });
  }

  // Drag / swipe
  function beginDrag(clientX) {
    isDragging = true;
    didDrag = false;
    startX = clientX;
    currentDeltaX = 0;
    if (viewportEl) viewportEl.classList.add('is-dragging');
    if (trackEl) trackEl.querySelectorAll('.property-slide').forEach((c) => c.classList.add('is-dragging-card'));
  }
  function moveDrag(clientX) {
    if (!isDragging) return;
    currentDeltaX = clientX - startX;
    if (Math.abs(currentDeltaX) > 7) didDrag = true;
    layoutCarousel(currentDeltaX);
  }
  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    if (viewportEl) viewportEl.classList.remove('is-dragging');
    if (trackEl) trackEl.querySelectorAll('.property-slide').forEach((c) => c.classList.remove('is-dragging-card'));
    const threshold = 55;
    if (currentDeltaX < -threshold) stepSlide(1);
    else if (currentDeltaX > threshold) stepSlide(-1);
    else layoutCarousel(0);
    currentDeltaX = 0;
    setTimeout(() => { didDrag = false; }, 40);
  }

  if (viewportEl) {
    viewportEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, a, select, input, textarea')) return;
      beginDrag(e.clientX);
    });
    window.addEventListener('pointermove', (e) => { if (isDragging) moveDrag(e.clientX); });
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
  }

  window.addEventListener('resize', () => layoutCarousel());

  // Filtros
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.getAttribute('data-filter') || 'Todos';
      activeIndex = 0;

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.setAttribute('aria-pressed', String(isActive));
        if (isActive) {
          btn.className = 'filter-pill px-4 py-2 rounded-full text-xs font-medium bg-obsidian text-white transition-all cursor-pointer';
        } else {
          btn.className = 'filter-pill px-4 py-2 rounded-full text-xs font-medium bg-alabaster text-stonegray hover:text-obsidian border border-black/10 transition-all cursor-pointer';
        }
      });

      renderCarousel();
    });
  });

  // Render inicial
  renderCarousel();

  // 3b) Modal de detalle de propiedad
  const propertyDetailModal = document.getElementById('property-detail-modal');
  const propertyDetailImage = document.getElementById('property-detail-image');
  const propertyDetailBadge = document.getElementById('property-detail-badge');
  const propertyDetailLocation = document.getElementById('property-detail-location');
  const propertyDetailTitle = document.getElementById('property-detail-title');
  const propertyDetailPrice = document.getElementById('property-detail-price');
  const propertyDetailDescription = document.getElementById('property-detail-description');
  const propertyDetailSpecs = document.getElementById('property-detail-specs');
  const closePropertyDetailBtn = document.getElementById('close-property-detail');
  const closePropertyDetailSecondary = document.getElementById('property-detail-close-secondary');
  const propertyDetailContact = document.getElementById('property-detail-contact');

  let propertyDetailCloseTimer = null;

  function openPropertyDetail(item) {
    if (!propertyDetailModal || !item) return;

    // Si hay un cierre en curso, lo cancelamos para evitar parpadeos
    if (propertyDetailCloseTimer) {
      clearTimeout(propertyDetailCloseTimer);
      propertyDetailCloseTimer = null;
    }

    propertyDetailImage.src = item.image;
    propertyDetailImage.alt = item.alt || item.title;
    propertyDetailBadge.textContent = item.badge || item.operation;
    propertyDetailLocation.textContent = item.location || '';
    propertyDetailTitle.textContent = item.title || '';
    propertyDetailPrice.textContent = item.price || '';
    propertyDetailDescription.textContent = item.description || '';

    propertyDetailSpecs.innerHTML = (item.specs || []).map(([label, value]) =>
      '<div><dt class="property-spec-label">' + label + '</dt><dd class="property-spec-value">' + value + '</dd></div>'
    ).join('');

    propertyDetailModal.classList.remove('hidden');
    propertyDetailModal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    // Dispara la animación en el siguiente frame (evita salto sin transición)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        propertyDetailModal.classList.add('is-open');
      });
    });
  }

  function closePropertyDetail() {
    if (!propertyDetailModal || propertyDetailModal.classList.contains('hidden')) return;

    propertyDetailModal.classList.remove('is-open');

    const finalizeClose = () => {
      if (!propertyDetailModal || propertyDetailModal.classList.contains('hidden')) return;
      // Si se reabrió durante el cierre, no ocultar
      if (propertyDetailModal.classList.contains('is-open')) return;
      propertyDetailModal.classList.add('hidden');
      propertyDetailModal.classList.remove('flex');
      // Solo restaurar scroll si el otro modal no está abierto
      const inventoryOpen = inventoryModal && !inventoryModal.classList.contains('hidden');
      if (!inventoryOpen) document.body.style.overflow = '';
      propertyDetailModal.removeEventListener('transitionend', onTransitionEnd);
      propertyDetailCloseTimer = null;
    };

    const onTransitionEnd = (e) => {
      if (e.target !== propertyDetailModal || e.propertyName !== 'opacity') return;
      finalizeClose();
    };

    propertyDetailModal.addEventListener('transitionend', onTransitionEnd);
    // Fallback por si no dispara transitionend (reduced motion / cambios de render)
    clearTimeout(propertyDetailCloseTimer);
    propertyDetailCloseTimer = setTimeout(finalizeClose, 420);
  }

  if (closePropertyDetailBtn) closePropertyDetailBtn.addEventListener('click', closePropertyDetail);
  if (closePropertyDetailSecondary) closePropertyDetailSecondary.addEventListener('click', closePropertyDetail);
  if (propertyDetailContact) {
    propertyDetailContact.addEventListener('click', () => {
      preselectService('Inmobiliaria y corretaje');
      closePropertyDetail();
    });
  }
  if (propertyDetailModal) {
    propertyDetailModal.addEventListener('click', (e) => {
      if (e.target === propertyDetailModal) closePropertyDetail();
    });
  }
  // 4) Preselección de servicio en formulario de contacto
  const serviceSelect = document.getElementById('service-interest');

  function preselectService(serviceName) {
    if (!serviceSelect || !serviceName) return;
    const matchingOption = Array.from(serviceSelect.options).find(
      (opt) => opt.value.toLowerCase() === serviceName.toLowerCase()
    );
    if (matchingOption) serviceSelect.value = matchingOption.value;
  }

  // Preselección por parámetro URL (ej. index.html?servicio=Asesoría%20inmobiliaria#contacto)
  const serviceParam = new URLSearchParams(window.location.search).get('servicio');
  if (serviceParam) preselectService(serviceParam);

  document.querySelectorAll('.service-card').forEach((card) => {
    card.addEventListener('click', () => {
      preselectService(card.getAttribute('data-service-target'));
      const contactEl = document.getElementById('contacto');
      if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-preselect-service]').forEach((el) => {
    el.addEventListener('click', () => {
      preselectService(el.getAttribute('data-preselect-service'));
    });
  });

  // 5) Modal de inventario
  const inventoryModal = document.getElementById('inventory-modal');
  const openInventoryBtn = document.getElementById('open-inventory-btn');
  const closeInventoryBtn = document.getElementById('close-inventory-btn');
  const modalSecondaryClose = document.getElementById('modal-secondary-close');
  const modalRequestInfo = document.getElementById('modal-request-info');

  let inventoryCloseTimer = null;

  function openModal() {
    if (!inventoryModal) return;
    if (inventoryCloseTimer) {
      clearTimeout(inventoryCloseTimer);
      inventoryCloseTimer = null;
    }
    inventoryModal.classList.remove('hidden');
    inventoryModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        inventoryModal.classList.add('is-open');
      });
    });
  }

  function closeModal() {
    if (!inventoryModal || inventoryModal.classList.contains('hidden')) return;
    inventoryModal.classList.remove('is-open');

    const finalizeClose = () => {
      if (!inventoryModal || inventoryModal.classList.contains('hidden')) return;
      if (inventoryModal.classList.contains('is-open')) return;
      inventoryModal.classList.add('hidden');
      inventoryModal.classList.remove('flex');
      const detailOpen = propertyDetailModal && !propertyDetailModal.classList.contains('hidden');
      if (!detailOpen) document.body.style.overflow = '';
      inventoryModal.removeEventListener('transitionend', onTransitionEnd);
      inventoryCloseTimer = null;
    };

    const onTransitionEnd = (e) => {
      if (e.target !== inventoryModal || e.propertyName !== 'opacity') return;
      finalizeClose();
    };

    inventoryModal.addEventListener('transitionend', onTransitionEnd);
    clearTimeout(inventoryCloseTimer);
    inventoryCloseTimer = setTimeout(finalizeClose, 420);
  }

  if (openInventoryBtn) openInventoryBtn.addEventListener('click', openModal);
  if (closeInventoryBtn) closeInventoryBtn.addEventListener('click', closeModal);
  if (modalSecondaryClose) modalSecondaryClose.addEventListener('click', closeModal);
  if (modalRequestInfo) {
    modalRequestInfo.addEventListener('click', () => {
      preselectService('Inmobiliaria y corretaje');
      closeModal();
    });
  }
  if (inventoryModal) {
    inventoryModal.addEventListener('click', (e) => {
      if (e.target === inventoryModal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (propertyDetailModal && !propertyDetailModal.classList.contains('hidden')) {
        closePropertyDetail();
      }
      if (inventoryModal && !inventoryModal.classList.contains('hidden')) {
        closeModal();
      }
    }
  });

  // 6) Formulario de contacto (validación front-end)
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameVal = (document.getElementById('full-name')?.value || '').trim();
      const phoneVal = (document.getElementById('phone')?.value || '').trim();
      const emailVal = (document.getElementById('email')?.value || '').trim();
      const messageVal = (document.getElementById('project-details')?.value || '').trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nameVal || !phoneVal || !emailPattern.test(emailVal) || !messageVal) {
        formFeedback.className = 'text-xs px-4 py-3 border border-red-800/30 bg-red-50 text-red-900';
        formFeedback.textContent = 'Por favor complete nombre, teléfono, correo válido y mensaje para dar seguimiento a su solicitud.';
        formFeedback.classList.remove('hidden');
        return;
      }

      formFeedback.className = 'text-xs px-4 py-3 border border-obsidian/25 bg-white text-obsidian';
      formFeedback.textContent = `Gracias, ${nameVal}. Hemos recibido su solicitud y un asesor de Grupo Mantela se pondrá en contacto con usted a la brevedad.`;
      formFeedback.classList.remove('hidden');
      contactForm.reset();
    });
  }

  // 7) Animación de aparición en scroll
  const revealElements = document.querySelectorAll('.reveal-item');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
})();




