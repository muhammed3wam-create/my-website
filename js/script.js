document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const header = document.querySelector('header');
    const themeToggle = document.getElementById('theme-toggle');
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');
    const html = document.documentElement;

    // --- Mobile Menu ---
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // --- Active Link Highlighting on Scroll ---
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 120;

        if (header && scrollPosition >= header.offsetTop) {
            current = 'home';
        }

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollPosition >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // --- Scroll Animations ---
    const observerOptions = {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-section');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.hidden-section').forEach(el => observer.observe(el));

    // --- Custom Cursor ---
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    const hoverElements = document.querySelectorAll('a, button, .skill-card, .service-card, .project-card');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorOutline.style.backgroundColor = 'rgba(16, 185, 129, 0.12)';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorOutline.style.backgroundColor = 'transparent';
        });
    });

    // --- Theme Toggle ---
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        html.setAttribute('data-theme', currentTheme);
        updateThemeIcon(currentTheme);
    }

    themeToggle.addEventListener('click', () => {
        let theme = html.getAttribute('data-theme');
        let newTheme = theme === 'dark' ? 'light' : 'dark';

        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector('i');
        if (theme === 'light') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }

    // --- Typing Effect ---
    const typingElement = document.querySelector('.hero-role');
    const textToType = "Junior Penetration Tester | Network Security & Ethical Hacking";

    if (typingElement) {
        typingElement.textContent = "";
        typingElement.classList.add('typing');
        let charIndex = 0;

        function type() {
            if (charIndex < textToType.length) {
                typingElement.textContent += textToType.charAt(charIndex);
                charIndex++;
                setTimeout(type, 45);
            }
        }
        setTimeout(type, 800);
    }

    // --- 3D Tilt Effect ---
    const tiltCards = document.querySelectorAll('.project-card, .skill-card, .service-card');

    tiltCards.forEach(card => {
        card.classList.add('tilt-card');
        if (!card.querySelector('.tilt-content')) {
            const children = Array.from(card.childNodes);
            const wrapper = document.createElement('div');
            wrapper.classList.add('tilt-content');
            children.forEach(child => wrapper.appendChild(child));
            card.appendChild(wrapper);
        }

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;

            const content = card.querySelector('.tilt-content');
            if (content) {
                content.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(15px)`;
            }
        });

        card.addEventListener('mouseleave', () => {
            const content = card.querySelector('.tilt-content');
            if (content) {
                content.style.transform = `perspective(1000px) rotateX(0) rotateY(0) translateZ(15px)`;
                content.style.transition = 'transform 0.5s ease';
                setTimeout(() => {
                    content.style.transition = '';
                }, 500);
            }
        });

        card.addEventListener('mouseenter', () => {
            const content = card.querySelector('.tilt-content');
            if (content) content.style.transition = '';
        });
    });
});
