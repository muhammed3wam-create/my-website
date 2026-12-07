document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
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

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // --- Active Link Highlighting on Scroll ---
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100; // Offset

        // Include header in the check
        if (header && scrollPosition >= header.offsetTop) {
            current = 'home';
        }

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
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

    // --- Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-section');
                // Optional: Unobserve after showing
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const hiddenSections = document.querySelectorAll('.hidden-section');
    hiddenSections.forEach(el => observer.observe(el));

    // --- Custom Cursor ---
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // Dot follows immediately
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Outline follows with slight delay (handled by CSS transition, but we update pos)
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Cursor hover effects
    const hoverElements = document.querySelectorAll('a, button, .card-icon, .skill-card');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorOutline.style.backgroundColor = 'rgba(6, 182, 212, 0.1)';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorOutline.style.backgroundColor = 'transparent';
        });
    });

    // --- Theme Toggle ---
    // Check local storage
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
    const textToType = "Professional Web Developer | Specializing in Modern UI & Responsive Design";

    // Clear initial content
    if (typingElement) {
        typingElement.textContent = "";
        typingElement.classList.add('typing');

        let charIndex = 0;

        function type() {
            if (charIndex < textToType.length) {
                // Handle <br> if we encounter special pipe marker or just simple manual wrap,
                // but simpler is to just type chars.
                // If we want multiple lines, we can check for a special char, but let's keep it simple string for now
                // or replicate original HTML.
                // The original had a <br>, so let's handle it manually or just let it wrap.

                typingElement.textContent += textToType.charAt(charIndex);
                charIndex++;
                setTimeout(type, 50); // Speed
            } else {
                // Remove cursor blinking after done? Or keep it.
                // typingElement.classList.remove('typing');
            }
        }

        // Start typing after a small delay
        setTimeout(type, 1000);
    }

    // --- 3D Tilt Effect ---
    const tiltCards = document.querySelectorAll('.project-card, .skill-card, .service-card');

    tiltCards.forEach(card => {
        card.classList.add('tilt-card');
        // Wrap content if not already wrapped (simple check)
        if (!card.querySelector('.tilt-content')) {
            const children = Array.from(card.childNodes);
            const wrapper = document.createElement('div');
            wrapper.classList.add('tilt-content');
            // Move children
            children.forEach(child => wrapper.appendChild(child));
            card.appendChild(wrapper);
        }

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate center
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Calculate rotation (max 15deg)
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            const content = card.querySelector('.tilt-content');
            if (content) {
                content.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
            }
        });

        card.addEventListener('mouseleave', () => {
            const content = card.querySelector('.tilt-content');
            if (content) {
                content.style.transform = `perspective(1000px) rotateX(0) rotateY(0) translateZ(20px)`;
                // Smooth reset
                content.style.transition = 'transform 0.5s ease';
                setTimeout(() => {
                    content.style.transition = ''; // Remove transition so mousemove is fast
                }, 500);
            }
        });

        // Remove transition on enter to make it responsive
        card.addEventListener('mouseenter', () => {
            const content = card.querySelector('.tilt-content');
            if (content) content.style.transition = '';
        });
    });
});
