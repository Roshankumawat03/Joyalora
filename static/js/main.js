// ============================================================
// JOYALORA — Main JavaScript
// ============================================================

// Social Media Platform Data for Carousel
const socialPlatforms = [
    {
        name: 'Instagram',
        icon: `<svg viewBox="0 0 24 24" fill="currentColor" style="color:#E1306C"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
        stat: '500+', statLabel: 'Beauty Creators',
        desc: 'Reels, stories & feed posts that build brand love',
        bg: 'rgba(225, 48, 108, 0.12)',
        border: 'rgba(225, 48, 108, 0.35)',
        glow: 'rgba(225, 48, 108, 0.4)',
        gradient: 'linear-gradient(135deg, #E1306C, #F56040)'
    },
    {
        name: 'YouTube',
        icon: `<svg viewBox="0 0 24 24" fill="currentColor" style="color:#FF0000"><path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>`,
        stat: '10M+', statLabel: 'Views Generated',
        desc: 'Long-form reviews, hauls & brand integrations',
        bg: 'rgba(255, 0, 0, 0.08)',
        border: 'rgba(255, 0, 0, 0.3)',
        glow: 'rgba(255, 0, 0, 0.35)',
        gradient: 'linear-gradient(135deg, #FF0000, #CC0000)'
    },
    {
        name: 'Facebook',
        icon: `<svg viewBox="0 0 24 24" fill="currentColor" style="color:#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
        stat: '40+', statLabel: 'Brand Campaigns',
        desc: 'Targeted reach, community building & paid amplification',
        bg: 'rgba(24, 119, 242, 0.10)',
        border: 'rgba(24, 119, 242, 0.35)',
        glow: 'rgba(24, 119, 242, 0.4)',
        gradient: 'linear-gradient(135deg, #1877F2, #0C63D4)'
    },
    {
        name: 'LinkedIn',
        icon: `<svg viewBox="0 0 24 24" fill="currentColor" style="color:#0A66C2"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
        stat: '50+', statLabel: 'B2B Connections',
        desc: 'Professional brand authority & B2B lead generation',
        bg: 'rgba(10, 102, 194, 0.10)',
        border: 'rgba(10, 102, 194, 0.35)',
        glow: 'rgba(10, 102, 194, 0.4)',
        gradient: 'linear-gradient(135deg, #0A66C2, #0054A3)'
    },
    {
        name: 'Twitter / X',
        icon: `<svg viewBox="0 0 24 24" fill="currentColor" style="color:#ffffff"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
        stat: '5M+', statLabel: 'Impressions',
        desc: 'Trend campaigns, hashtag movements & real-time buzz',
        bg: 'rgba(255, 255, 255, 0.05)',
        border: 'rgba(255, 255, 255, 0.2)',
        glow: 'rgba(255, 255, 255, 0.2)',
        gradient: 'linear-gradient(135deg, #ffffff, #aaaaaa)'
    },
];

// ============================================================
// CAROUSEL
// ============================================================
let currentIndex = 0;
const carousel = document.getElementById('carousel');
const indicatorsContainer = document.getElementById('indicators');

function buildCarousel() {
    if (!carousel) return;
    socialPlatforms.forEach((platform, index) => {
        const item = document.createElement('div');
        item.className = 'carousel-item';
        item.dataset.index = index;
        item.style.setProperty('--card-bg', platform.bg);
        item.style.setProperty('--card-border', platform.border);
        item.style.setProperty('--card-glow', platform.glow);
        item.style.setProperty('--card-gradient', platform.gradient);

        item.innerHTML = `
            <div class="carousel-card">
                <div class="card-platform-icon" style="background:${platform.bg}; border-color:${platform.border}">
                    ${platform.icon}
                </div>
                <div class="card-platform-name" style="background:${platform.gradient}; -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;">
                    ${platform.name}
                </div>
                <div class="card-platform-desc">${platform.desc}</div>
                <div class="card-platform-stat">${platform.stat}</div>
                <div class="card-platform-stat-label">${platform.statLabel}</div>
            </div>
        `;

        item.addEventListener('click', () => goToSlide(index));
        carousel.appendChild(item);

        // Indicator dot
        const dot = document.createElement('div');
        dot.className = 'indicator' + (index === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(index));
        indicatorsContainer.appendChild(dot);
    });

    updateCarousel();
}

function updateCarousel() {
    const items = document.querySelectorAll('.carousel-item');
    const dots = document.querySelectorAll('.indicator');
    const total = items.length;
    const isMobile = window.innerWidth <= 600;
    const isTablet = window.innerWidth <= 900;

    items.forEach((item, index) => {
        let offset = index - currentIndex;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;
        const abs = Math.abs(offset);
        const sign = offset < 0 ? -1 : 1;

        const sp1 = isMobile ? 250 : isTablet ? 320 : 380;
        const sp2 = isMobile ? 390 : isTablet ? 490 : 580;
        const sp3 = isMobile ? 510 : isTablet ? 630 : 740;

        item.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';

        if (abs === 0) {
            item.style.transform = 'translate(-50%, -50%) translateZ(0) scale(1)';
            item.style.opacity = '1';
            item.style.zIndex = '10';
        } else if (abs === 1) {
            item.style.transform = `translate(-50%,-50%) translateX(${sign * sp1}px) translateZ(-200px) rotateY(${-sign * 28}deg) scale(0.85)`;
            item.style.opacity = '0.75';
            item.style.zIndex = '5';
        } else if (abs === 2) {
            item.style.transform = `translate(-50%,-50%) translateX(${sign * sp2}px) translateZ(-350px) rotateY(${-sign * 40}deg) scale(0.7)`;
            item.style.opacity = '0.45';
            item.style.zIndex = '3';
        } else if (abs === 3) {
            item.style.transform = `translate(-50%,-50%) translateX(${sign * sp3}px) translateZ(-450px) rotateY(${-sign * 48}deg) scale(0.58)`;
            item.style.opacity = '0.2';
            item.style.zIndex = '2';
        } else {
            item.style.transform = 'translate(-50%,-50%) translateZ(-550px) scale(0.4)';
            item.style.opacity = '0';
            item.style.zIndex = '1';
        }
    });

    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
}

function nextSlide() { currentIndex = (currentIndex + 1) % socialPlatforms.length; updateCarousel(); }
function prevSlide() { currentIndex = (currentIndex - 1 + socialPlatforms.length) % socialPlatforms.length; updateCarousel(); }
function goToSlide(i) { currentIndex = i; updateCarousel(); }

const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
if (nextBtn) nextBtn.addEventListener('click', nextSlide);
if (prevBtn) prevBtn.addEventListener('click', prevSlide);

let autoSlide = setInterval(nextSlide, 4500);
if (carousel) {
    carousel.addEventListener('mouseenter', () => clearInterval(autoSlide));
    carousel.addEventListener('mouseleave', () => { autoSlide = setInterval(nextSlide, 4500); });
}

document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
});

let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateCarousel, 200);
});

// Touch / swipe
let touchStartX = 0;
if (carousel) {
    carousel.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) diff > 0 ? nextSlide() : prevSlide();
    }, { passive: true });
}

// ============================================================
// BRANDS GRID (if on homepage)
// ============================================================
const brandsData = [
    { name: 'Ecowrap', image: '/static/images/Ecowrap_logo.png' },
    { name: 'Catalyst Programmers', image: '/static/images/catalystprogrammers_logo.jpeg' },
];

function buildBrandsGrid() {
    const grid = document.getElementById('brandsGrid');
    if (!grid) return;
    brandsData.forEach(brand => {
        const card = document.createElement('div');
        card.className = 'brand-card';
        if (brand.image) {
            card.innerHTML = `<img src="${brand.image}" alt="${brand.name}" onerror="this.style.display='none'; this.nextSibling.style.display='flex'">
                <span class="brand-card-text" style="display:none">${brand.name}</span>`;
        } else {
            card.innerHTML = `<span class="brand-card-text">${brand.name}</span>`;
        }
        grid.appendChild(card);
    });
}

// ============================================================
// PARTICLES
// ============================================================
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    for (let i = 0; i < 18; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.top = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 20 + 's';
        p.style.animationDuration = (16 + Math.random() * 10) + 's';
        container.appendChild(p);
    }
}

// ============================================================
// STATS COUNTER
// ============================================================
function animateCounter(el) {
    const raw = el.dataset.target;
    const target = parseInt(raw);
    const duration = 2200;
    const steps = duration / 16;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            el.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.stat-number').forEach(el => {
                if (!el.dataset.animated) {
                    el.dataset.animated = '1';
                    animateCounter(el);
                }
            });
        }
    });
}, { threshold: 0.4 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) statsObserver.observe(statsSection);

// ============================================================
// NAV
// ============================================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const header = document.getElementById('header');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
}

window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 80);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href*="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        const hashIndex = href.indexOf('#');
        if (hashIndex === -1) return;

        const hash = href.substring(hashIndex + 1);
        const samePageTarget = href.startsWith('#') || href.startsWith(window.location.pathname + '#');

        if (samePageTarget || href.startsWith('/')) {
            const target = document.getElementById(hash);
            if (target && (href.startsWith('#') || window.location.pathname === href.split('#')[0])) {
                e.preventDefault();
                const headerH = header ? header.offsetHeight : 80;
                window.scrollTo({ top: target.offsetTop - headerH, behavior: 'smooth' });
                if (navMenu) navMenu.classList.remove('active');
                if (menuToggle) menuToggle.classList.remove('active');
            }
        }
    });
});

// Active nav on scroll
function updateActiveNav() {
    const pos = window.scrollY + 120;
    document.querySelectorAll('section[id]').forEach(sec => {
        const top = sec.offsetTop;
        const bottom = top + sec.offsetHeight;
        const id = sec.id;
        if (pos >= top && pos < bottom) {
            document.querySelectorAll('.nav-link').forEach(a => {
                const href = a.getAttribute('href');
                a.classList.toggle('active', href && href.includes('#' + id));
            });
        }
    });
}
window.addEventListener('scroll', updateActiveNav);

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    buildCarousel();
    buildBrandsGrid();
    initParticles();
});
