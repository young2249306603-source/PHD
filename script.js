/* ─── Navbar scroll effect ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ─── Counter animation ─── */
function animateCounters() {
    document.querySelectorAll('.stat-num').forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        let current = 0;
        const step = Math.ceil(target / 40);
        const timer = setInterval(() => {
            current = Math.min(current + step, target);
            el.textContent = current;
            if (current >= target) clearInterval(timer);
        }, 40);
    });
}

/* ─── Intersection Observer ─── */
const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;

            // skill cards
            if (el.classList.contains('skill-card')) {
                const delay = parseInt(el.dataset.delay || 0);
                setTimeout(() => el.classList.add('visible'), delay);
            }

            // timeline items
            if (el.classList.contains('timeline-item')) {
                el.classList.add('visible');
            }

            // hero stats
            if (el.classList.contains('hero-stats')) {
                animateCounters();
            }

            io.unobserve(el);
        }
    });
}, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.skill-card, .timeline-item, .hero-stats').forEach(el => io.observe(el));

// Trigger visible for anything already in viewport
setTimeout(() => {
    document.querySelectorAll('.skill-card, .timeline-item').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.classList.add('visible');
        }
    });
}, 300);

/* ─── Smooth active nav link highlight ─── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const navIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(a => a.style.color = '');
            const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
            if (active) active.style.color = 'var(--primary-light)';
        }
    });
}, { threshold: 0.4 });

sections.forEach(s => navIO.observe(s));

/* ─── Contact form handler ─── */
function handleSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('submit-btn');
    const success = document.getElementById('form-success');

    btn.disabled = true;
    btn.textContent = '傳送中…';

    setTimeout(() => {
        btn.style.display = 'none';
        success.style.display = 'block';
        document.getElementById('contact-form').reset();

        setTimeout(() => {
            btn.style.display = '';
            btn.textContent = '送出訊息 ✉️';
            btn.disabled = false;
            success.style.display = 'none';
        }, 5000);
    }, 1200);
}

/* ─── Parallax orbs on mouse move ─── */
document.addEventListener('mousemove', (e) => {
    const { innerWidth: w, innerHeight: h } = window;
    const dx = (e.clientX / w - 0.5) * 30;
    const dy = (e.clientY / h - 0.5) * 30;
    const orbs = document.querySelectorAll('.orb');
    orbs.forEach((orb, i) => {
        const factor = (i + 1) * 0.4;
        orb.style.transform = `translate(${dx * factor}px, ${dy * factor}px)`;
    });
});

/* ─── Page entrance animation trigger ─── */
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    requestAnimationFrame(() => {
        document.body.style.transition = 'opacity 0.6s ease';
        document.body.style.opacity = '1';
    });
});
