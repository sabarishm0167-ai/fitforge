
// FITFORGE - JAVASCRIPT

// 1. Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// 2. Navbar scroll effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 3. Program card animation
const cards = document.querySelectorAll('.program-card');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.2
});

cards.forEach(card => {
    observer.observe(card);
});

// 4. Contact button interaction
const contactButton = document.querySelector('.contact .main-btn');

contactButton.addEventListener('click', () => {
    console.log('Welcome to FitForge!');
});

// 5. Current year in footer
const footerText = document.querySelector('footer p');

footerText.textContent =
    `© ${new Date().getFullYear()} FITFORGE. ALL RIGHTS RESERVED.`;

