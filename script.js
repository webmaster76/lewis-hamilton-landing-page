document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor Makeover
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorGlow = document.querySelector('.cursor-glow');
    const interactiveElements = document.querySelectorAll('a, button, input, .gallery-item');

    // Only apply custom cursor on non-touch devices
    if(window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;
            
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
            
            // Slight lag for glow effect for smooth feel
            cursorGlow.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    }

    // Current Year snippet
    document.getElementById('year').textContent = new Date().getFullYear();

    // Mobile Navigation Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if(menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                if(navLinks.classList.contains('active')) {
                    menuToggle.classList.remove('active');
                    navLinks.classList.remove('active');
                }
            }
        });
    });

    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            if (currentTheme === 'light') {
                document.documentElement.removeAttribute('data-theme');
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
            }
        });
    }

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const animateOnScrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // If it's the stats section, animate numbers
                if(entry.target.classList.contains('stat-card')) {
                    const numberElement = entry.target.querySelector('.stat-number');
                    if(numberElement && !numberElement.classList.contains('animated')) {
                        animateValue(numberElement, 0, parseInt(numberElement.getAttribute('data-target')), 2000);
                        numberElement.classList.add('animated');
                    }
                }
                
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up').forEach(element => {
        animateOnScrollObserver.observe(element);
    });

    // Number Animation Function
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // easeOutQuart
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            obj.innerHTML = Math.floor(easeProgress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end; // ensure exact final number
            }
        };
        window.requestAnimationFrame(step);
    }
    
    // --- Image Sequence logic ---

    // 1. Hero frames
    const heroCanvas = document.getElementById('hero-canvas');
    if (heroCanvas) {
        const heroCtx = heroCanvas.getContext('2d');
        const heroFrameCount = 21;
        const heroFrames = [];
        
        for (let i = 1; i <= heroFrameCount; i++) {
            const img = new Image();
            img.src = `assets/hero-frames/ezgif-frame-${i.toString().padStart(3, '0')}.jpg`;
            heroFrames.push(img);
        }

        let heroFrameIndex = 0;
        function playHeroSequence() {
            if(heroFrames[heroFrameIndex] && heroFrames[heroFrameIndex].complete && heroFrames[heroFrameIndex].naturalWidth > 0) {
                heroCtx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
                heroCtx.drawImage(heroFrames[heroFrameIndex], 0, 0, 1920, 1080);
            }
            heroFrameIndex = (heroFrameIndex + 1) % heroFrameCount;
            setTimeout(() => requestAnimationFrame(playHeroSequence), 90); // ~11fps
        }
        setTimeout(() => playHeroSequence(), 100);
    }

    // 2. Second Hero (Stats section BG) frames
    const secondCanvas = document.getElementById('second-hero-canvas');
    if (secondCanvas) {
        const secondCtx = secondCanvas.getContext('2d');
        const secondFrameNames = [
            "hf_20260408_165126_f46c38b0-f3a0-4a79-8ca2-37eaa0bc6787.png",
            "hf_20260408_165126_fd6474e6-68c4-4a05-83a8-8f5990dc7ae0.png",
            "hf_20260408_165320_c8afe0b5-1622-4eba-99e4-f8edd63e928a.png",
            "hf_20260408_165320_e2cf45e8-56b1-4346-bb76-343e5606c53c.png",
            "hf_20260408_165456_5db01b01-498f-47fd-851b-11e396272647.png",
            "hf_20260408_165456_df90a2ba-0f1a-4309-b1b0-0d0340c9cab2.png"
        ];
        const secondFrames = [];
        secondFrameNames.forEach(name => {
            const img = new Image();
            img.src = `assets/2ndhero/${name}`;
            secondFrames.push(img);
        });

        let secondFrameIndex = 0;
        function playSecondSequence() {
            if(secondFrames[secondFrameIndex] && secondFrames[secondFrameIndex].complete && secondFrames[secondFrameIndex].naturalWidth > 0) {
                secondCtx.clearRect(0, 0, secondCanvas.width, secondCanvas.height);
                secondCtx.drawImage(secondFrames[secondFrameIndex], 0, 0, 1920, 1080);
            }
            secondFrameIndex = (secondFrameIndex + 1) % secondFrames.length;
            setTimeout(() => requestAnimationFrame(playSecondSequence), 150);
        }
        setTimeout(() => playSecondSequence(), 100);
    }
});
