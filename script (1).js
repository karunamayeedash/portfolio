// Mobile menu toggle
const menu = document.querySelector("#menu");
const nav = document.querySelector(".links");
const navLinks = document.querySelectorAll(".links a");

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    nav.classList.toggle('active');
};

// Close menu when a nav link is clicked (bug fixed: was "foeEach" and wrong selector)
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menu.classList.remove("bx-x");
    });
});

// Scroll animation: fade-in elements as they enter viewport
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.box, .about-box, .home-content, .about-img, .timeline-card, .cert-card').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Active nav link highlight on scroll
const sections = document.querySelectorAll('section');
const navAnchors = document.querySelectorAll('.links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navAnchors.forEach(a => {
        a.classList.remove('active-link');
        if (a.getAttribute('href') === `#${current}`) {
            a.classList.add('active-link');
        }
    });
});

// Contact form submit handler
const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('.submit-btn');
        btn.textContent = 'Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #00b09b, #1a7a5e)';
        setTimeout(() => {
            btn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
            btn.style.background = '';
            form.reset();
        }, 3000);
    });
}