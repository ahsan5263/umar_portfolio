$(document).ready(function () {

    // -------------------------------------------------------------------------
    // CUSTOM CURSOR
    // -------------------------------------------------------------------------
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');

    window.addEventListener("mousemove", function (e) {
        const posX = e.clientX;
        const posY = e.clientY;

        // Dot follows instantly
        if (cursorDot) {
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
        }

        // Outline follows with slight delay (animation)
        if (cursorOutline) {
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        }
    });

    // Cursor Hover Effects
    $('a, button, .project-card, .info-item, .contact-card, .social-btn, .filter-btn').on('mouseenter', function () {
        if (cursorOutline) {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorOutline.style.backgroundColor = 'rgba(var(--bg-rgb), 0.1)';
            cursorOutline.style.borderColor = 'var(--primary-color)';
        }
    });

    $('a, button, .project-card, .info-item, .contact-card, .social-btn, .filter-btn').on('mouseleave', function () {
        if (cursorOutline) {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorOutline.style.backgroundColor = 'transparent';
            cursorOutline.style.borderColor = 'var(--text-color)';
        }
    });

    // -------------------------------------------------------------------------
    // THEME TOGGLE
    // -------------------------------------------------------------------------
    const themeBtn = $('#theme-toggle');
    const htmlElement = $('html');
    const icon = themeBtn.find('i');

    // Check local storage
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        htmlElement.attr('data-theme', currentTheme);
        updateIcon(currentTheme);
    }

    themeBtn.on('click', function () {
        let theme = htmlElement.attr('data-theme');
        let newTheme = theme === 'dark' ? 'light' : 'dark';

        htmlElement.attr('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateIcon(newTheme);
    });

    function updateIcon(theme) {
        if (theme === 'dark') {
            icon.removeClass('fa-moon').addClass('fa-sun');
        } else {
            icon.removeClass('fa-sun').addClass('fa-moon');
        }
    }

    // -------------------------------------------------------------------------
    // AMBIENT BACKGROUND & GLASS MODE TOGGLE
    // -------------------------------------------------------------------------
    const bgBtn = $('#bg-toggle');
    const bgIcon = bgBtn.find('i');
    const body = $('body');

    // Check local storage for Glass Mode
    if (localStorage.getItem('glass-mode') === 'on') {
        body.addClass('glass-mode');
        bgIcon.removeClass('fa-slash').addClass('fa-image');
    } else {
        // Default is off
        bgIcon.removeClass('fa-image').addClass('fa-slash');
    }

    bgBtn.on('click', function () {
        body.toggleClass('glass-mode');

        if (body.hasClass('glass-mode')) {
            localStorage.setItem('glass-mode', 'on');
            bgIcon.removeClass('fa-slash').addClass('fa-image');
        } else {
            localStorage.setItem('glass-mode', 'off');
            bgIcon.removeClass('fa-image').addClass('fa-slash');
        }
    });

    // -------------------------------------------------------------------------
    // NAVIGATION & SCROLL
    // -------------------------------------------------------------------------
    const navbar = $('.navbar');
    const hamburger = $('.hamburger');
    const mobileMenu = $('.mobile-menu');
    const navLinks = $('.nav-link, .mobile-link');

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 50) {
            navbar.addClass('scrolled');
            // Check current theme to set right RGB
            const isDark = htmlElement.attr('data-theme') === 'dark';
            const rgb = isDark ? '18, 18, 18' : '248, 249, 250';
            gsap.to(navbar, { backgroundColor: `rgba(${rgb}, 0.98)`, duration: 0.3 });
        } else {
            navbar.removeClass('scrolled');
        }

        // Active Link Highlighting
        $('section').each(function () {
            const top = $(window).scrollTop();
            const offset = $(this).offset().top - 150;
            const height = $(this).outerHeight();
            const id = $(this).attr('id');

            if (top >= offset && top < offset + height) {
                navLinks.removeClass('active');
                $('.nav-links a[href="#' + id + '"]').addClass('active');
            }
        });
    });

    // Mobile Menu Toggle
    hamburger.on('click', function () {
        $(this).toggleClass('active');
        mobileMenu.toggleClass('active');

        if (mobileMenu.hasClass('active')) {
            gsap.fromTo('.mobile-link',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.3 }
            );
        }
    });

    // Smooth Scroll for Links
    $('a[href^="#"]').on('click', function (e) {
        e.preventDefault();
        const target = $($(this).attr('href'));
        if (target.length) {
            // Close mobile menu if open
            hamburger.removeClass('active');
            mobileMenu.removeClass('active');

            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });

    // -------------------------------------------------------------------------
    // GSAP ANIMATIONS
    // -------------------------------------------------------------------------
    gsap.registerPlugin(ScrollTrigger);

    // Hero Animations
    const tl = gsap.timeline();

    tl.from('.hero-content .greeting', { y: 20, opacity: 0, duration: 0.5, delay: 0.2 })
        .from('.hero-content .hero-title', { y: 30, opacity: 0, duration: 0.8 }, "-=0.3")
        .from('.hero-content .hero-subtitle', { y: 20, opacity: 0, duration: 0.6 }, "-=0.4")
        .from('.hero-content .hero-description', { y: 20, opacity: 0, duration: 0.6 }, "-=0.4")
        .from('.hero-btns .btn', { y: 20, opacity: 0, stagger: 0.2, duration: 0.5 }, "-=0.2")
        .from('.hero-visual', { x: 30, opacity: 0, duration: 1 }, "-=0.8");

    // Code Block Float Animation
    gsap.to('.code-block-wrapper', {
        y: -15,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });

    // Section Headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: "top 80%",
            },
            y: 30,
            opacity: 0,
            duration: 0.8
        });
    });

    // About Section
    gsap.from('.about-image-placeholder', {
        scrollTrigger: {
            trigger: '.about',
            start: "top 70%",
        },
        x: -50,
        opacity: 0,
        duration: 1
    });

    gsap.from('.about-text', {
        scrollTrigger: {
            trigger: '.about',
            start: "top 70%",
        },
        x: 50,
        opacity: 0,
        duration: 1,
        delay: 0.2
    });

    // Skills Animation
    gsap.utils.toArray('.skill-bar').forEach(bar => {
        const percentage = bar.getAttribute('data-percentage');
        const fill = bar.querySelector('.bar-fill');

        ScrollTrigger.create({
            trigger: bar,
            start: "top 85%",
            onEnter: () => {
                gsap.to(fill, { width: percentage, duration: 1.5, ease: "power2.out" });
            }
        });
    });

    // -------------------------------------------------------------------------
    // ISOTOPE FILTERING
    // -------------------------------------------------------------------------
    // Wait for images/layout to load
    const $grid = $('.projects-grid').isotope({
        itemSelector: '.project-item',
        layoutMode: 'fitRows'
    });

    $('.filter-buttons').on('click', 'button', function () {
        const filterValue = $(this).attr('data-filter');
        $grid.isotope({ filter: filterValue });

        // Animation for filtered items
        gsap.from('.project-item:visible', {
            y: 20,
            opacity: 0,
            stagger: 0.1,
            duration: 0.4
        });

        // Active class toggle
        $('.filter-buttons button').removeClass('active');
        $(this).addClass('active');
    });

    // -------------------------------------------------------------------------
    // ADD YEAR TO FOOTER
    // -------------------------------------------------------------------------
    $('#year').text(new Date().getFullYear());

    // -------------------------------------------------------------------------
    // FORM VALIDATION (Basic)
    // -------------------------------------------------------------------------
    $('#contactForm').on('submit', function (e) {
        e.preventDefault();

        // Simple validation
        let valid = true;
        $(this).find('input, textarea').each(function () {
            if ($(this).val() === '') {
                valid = false;
                $(this).addClass('error'); // Add error styling class if needed
            } else {
                $(this).removeClass('error');
            }
        });

        if (valid) {
            // Mock submission
            const btn = $(this).find('.submit-btn');
            const originalText = btn.html();

            btn.html('<i class="fas fa-check"></i> Sent!').prop('disabled', true);

            setTimeout(() => {
                $(this)[0].reset();
                btn.html(originalText).prop('disabled', false);
                alert('Thank you for contacting me! I will get back to you shortly.');
            }, 2000);
        } else {
            alert('Please fill in all fields.');
        }
    });

    // -------------------------------------------------------------------------
    // PARALLAX BACKGROUND EFFECT
    // -------------------------------------------------------------------------
    $(document).on('mousemove', function (e) {
        if ($('body').hasClass('glass-mode')) {
            const moveX = (e.pageX - window.innerWidth / 2) * 0.015;
            const moveY = (e.pageY - window.innerHeight / 2) * 0.015;

            gsap.to('#ambient-background', {
                x: -moveX,
                y: -moveY,
                duration: 1,
                ease: "power2.out"
            });
        }
    });

});
