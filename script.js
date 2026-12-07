document.addEventListener('DOMContentLoaded', () => {
    // 1. HEADER STICKY AL HACER SCROLL
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. MENÚ HAMBURGUESA RESPONSIVO (CELULARES)
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // 3. SLIDER HERO AUTOMÁTICO E INTERACTIVO POR PILARES
    const slides = document.querySelectorAll('.hero-slide');
    const pillars = document.querySelectorAll('.pillar-item');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        pillars.forEach((pillar, i) => {
            pillar.classList.toggle('active', i === index);
        });
        currentSlide = index;
    }

    pillars.forEach((pillar, index) => {
        pillar.addEventListener('click', () => {
            showSlide(index);
        });
    });

    setInterval(() => {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }, 6000);

    // 4. ANIMACIÓN DE CONTADORES EN SECCIÓN EMPRESA
    const counters = document.querySelectorAll('.stat-number');
    let countersStarted = false;

    function animateCounters() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const increment = Math.ceil(target / 50);
            let count = 0;

            const updateCount = () => {
                count += increment;
                if (count < target) {
                    counter.innerText = count;
                    requestAnimationFrame(updateCount);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    }

    // 5. SCROLL REVEAL SUAVE
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                if (entry.target.classList.contains('about-text') && !countersStarted) {
                    animateCounters();
                    countersStarted = true;
                }
            }
        });
    }, { threshold: 0.15 });

    reveals.forEach(el => observer.observe(el));

    // 6. FILTROS DE GALERÍA / PORTAFOLIO
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // 7. LIGHTBOX PARA AMPLIAR IMÁGENES DE GALERÍA
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeLightbox = document.querySelector('.close-lightbox');

    galleryItems.forEach(item => {
        const viewBtn = item.querySelector('.view-btn');
        viewBtn.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.querySelector('h4').innerText;
            const loc = item.querySelector('p').innerText;

            lightboxImg.src = img.src;
            lightboxCaption.innerText = `${title} — ${loc}`;
            lightbox.classList.add('open');
        });
    });

    closeLightbox.addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) lightbox.classList.remove('open');
    });

    // 8. CALCULADORA DE COTIZACIÓN EN TIEMPO REAL
    const serviceSelect = document.getElementById('q-service');
    const qualitySelect = document.getElementById('q-quality');
    const areaRange = document.getElementById('q-area');
    const areaDisplay = document.getElementById('area-display');
    const estimateResult = document.getElementById('estimate-result');

    function calculateQuote() {
        const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
        const baseRate = parseFloat(selectedOption.getAttribute('data-rate'));
        const qualityMultiplier = parseFloat(qualitySelect.value);
        const area = parseInt(areaRange.value, 10);

        areaDisplay.innerText = `${area} m²`;
        const total = baseRate * qualityMultiplier * area;

        estimateResult.innerText = total.toLocaleString('es-MX', {
            style: 'currency',
            currency: 'MXN',
            maximumFractionDigits: 0
        }) + ' MXN';
    }

    serviceSelect.addEventListener('change', calculateQuote);
    qualitySelect.addEventListener('change', calculateQuote);
    areaRange.addEventListener('input', calculateQuote);
    calculateQuote(); // Inicializar cálculo

    // 9. ENVÍO DE FORMULARIOS (COTIZACIÓN, CONTACTO Y NEWSLETTER)
    const quoteForm = document.getElementById('quote-form');
    const quoteFeedback = document.getElementById('quote-feedback');

    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('q-name').value;
        const estimate = estimateResult.innerText;
        quoteFeedback.innerText = `¡Gracias, ${name}! Hemos registrado tu solicitud por ${estimate}. Un arquitecto de EAC te contactará pronto.`;
        quoteForm.reset();
        calculateQuote();
    });

    const contactForm = document.getElementById('contact-form');
    const contactFeedback = document.getElementById('contact-feedback');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('c-name').value;
        contactFeedback.innerText = `Mensaje enviado con éxito, ${name}. El equipo de Estudio de Arq. Colectiva responderá a la brevedad.`;
        contactForm.reset();
    });

    const newsletterForm = document.getElementById('newsletter-form');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('¡Suscripción confirmada al boletín de Estudio de Arquitectura Colectiva!');
        newsletterForm.reset();
    });

    // Asegurar enlace correcto al Instagram de la captura (@estudiodearquitecturacolectiva)
    const igHandle = 'estudiodearquitecturacolectiva';
    const igUrl = `https://www.instagram.com/${igHandle}/`;
    const igProfileLink = document.getElementById('ig-profile-link');
    const socialIg = document.getElementById('social-ig');
    const igFooter = document.getElementById('ig-handle-footer');

    if (igProfileLink) {
        igProfileLink.href = igUrl;
        igProfileLink.innerHTML = `<i class="fa-brands fa-instagram"></i> Síguenos en @${igHandle}`;
    }
    if (socialIg) socialIg.href = igUrl;
    if (igFooter) igFooter.innerText = `@${igHandle}`;
});