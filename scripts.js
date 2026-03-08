// =============================================================
// scripts.js
// Custom JavaScript for Royal Rangers ABKLD
// Centralized interactions: mobile menu, reveal animations,
// ripple button effects, table highlighting and smooth scroll.
// =============================================================


// -------------------- Mobile Menu Logic -----------------------
function toggleMenu() {
    const mobileMenu = document.getElementById('mobile-menu');

    // prevent page scrolling when mobile menu is open
    document.body.classList.toggle('overflow-hidden');

    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }

}


// -------------------- Scroll Reveal --------------------------
function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    revealEls.forEach(el => observer.observe(el));

}


// -------------------- Button Ripple Effect ------------------
function initRipple() {
    document.querySelectorAll('.ripple').forEach(btn => {
        btn.addEventListener('click', function (e) {
            const circle = document.createElement('span');
            circle.classList.add('ripple-effect');

            const rect = btn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);

            circle.style.width = circle.style.height = size + 'px';
            circle.style.left = (e.clientX - rect.left - size / 2) + 'px';
            circle.style.top = (e.clientY - rect.top - size / 2) + 'px';

            btn.appendChild(circle);

            // remove element after animation
            setTimeout(() => circle.remove(), 600);
        });
    });

}


// -------------------- Table Row Highlight --------------------
function initTableHighlight() {
    document.querySelectorAll('tbody tr').forEach(row => {
        row.addEventListener('click', function () {
            document.querySelectorAll('tbody tr').forEach(r => r.classList.remove('bg-yellow-100'));
            this.classList.add('bg-yellow-100');
        });
    });

}


// -------------------- Smooth Scroll --------------------------
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // only handle internal anchors
            if (href && href.startsWith('#')) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

}


// -------------------- Initialize on DOMContentLoaded ---------
window.addEventListener('DOMContentLoaded', function () {
    initScrollReveal();
    initRipple();
    initTableHighlight();
    initSmoothScroll();

    // Attach toggleMenu to nav-toggle if present
    const navToggle = document.getElementById('nav-toggle');
    if (navToggle) navToggle.addEventListener('click', toggleMenu);

});
