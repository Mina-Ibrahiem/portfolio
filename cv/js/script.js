/* ============================================
   Portfolio Website - Futuristic Premium JavaScript
   Senior Developer Portfolio
   GSAP Animations, Interactions, Form Handling
   ============================================ */

// Register GSAP Plugins
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

// ========== Initialize Everything on DOM Load ==========
document.addEventListener('DOMContentLoaded', function() {
    // Ensure all cards are visible before any animations
    ensureCardsVisible();
    
    initNavbar();
    initLightAnimation();
    initHeroParticles();
    
    // Wait a tick to ensure DOM is fully ready before scroll animations
    requestAnimationFrame(() => {
        initScrollAnimations();
        
        // Refresh ScrollTrigger after a short delay to ensure all elements are positioned
        if (typeof ScrollTrigger !== 'undefined') {
            setTimeout(() => {
                ScrollTrigger.refresh();
            }, 100);
        }
    });
    
    initSkillsAnimation();
    initContactForm();
    initMobileMenu();
    initSmoothScroll();
    initDownloadCV();
});

// ========== Ensure Cards Are Visible ==========
function ensureCardsVisible() {
    // Force all cards to be visible immediately
    const cards = document.querySelectorAll('.project-card, .service-card');
    cards.forEach(card => {
        card.style.opacity = '1';
        card.style.visibility = 'visible';
        card.style.transform = 'none';
    });
    
    // Also ensure hero h1 is visible immediately
    const heroH1 = document.querySelector('.hero-content h1');
    if (heroH1) {
        heroH1.style.opacity = '1';
        heroH1.style.visibility = 'visible';
    }
}

// ========== Navigation Bar Functions ==========
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Set active navigation link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// ========== Light Animation Around X Logo ==========
function initLightAnimation() {
    const logoX = document.getElementById('logoX');
    const lightPath = document.getElementById('navbarLightPath');
    
    if (!logoX || !lightPath) return;

    // Only run animation once on page load
    let animationPlayed = sessionStorage.getItem('lightAnimationPlayed');
    
    if (!animationPlayed) {
        // Wait a bit for page to load
        setTimeout(() => {
            // Start the light path animation
            lightPath.classList.add('animate');
            
            // After animation completes, add glow to X logo
            setTimeout(() => {
                lightPath.classList.remove('animate');
                logoX.classList.add('glow');
                sessionStorage.setItem('lightAnimationPlayed', 'true');
            }, 3000);
        }, 500);
    } else {
        // If animation already played, just show the glow
        logoX.classList.add('glow');
    }
}

// ========== Create Floating Particles in Hero ==========
function initHeroParticles() {
    const particlesContainer = document.getElementById('heroParticles');
    if (!particlesContainer) return;

    // Create 9 floating particles
    for (let i = 0; i < 9; i++) {
        const particle = document.createElement('div');
        particle.className = 'hero-particle';
        particlesContainer.appendChild(particle);
    }
}

// ========== GSAP Scroll Animations ==========
function initScrollAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        // Fallback to Intersection Observer if GSAP not available
        initFallbackScrollAnimations();
        return;
    }

    // Animate hero content on page load with enhanced futuristic effects - Fixed to prevent flickering
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        const heroH1 = document.querySelector('.hero-content h1');
        
        // Ensure h1 is visible first - critical for preventing flicker
        if (heroH1) {
            // Force visibility immediately before any animation
            heroH1.style.opacity = '1';
            heroH1.style.visibility = 'visible';
            
            gsap.set(heroH1, { 
                opacity: 1, 
                visibility: 'visible',
                y: 0,
                scale: 1,
                clearProps: 'all' // Clear any conflicting properties
            });
            
            // Title with scale, fade, and glow effect - using fromTo to prevent flickering
            const h1Animation = gsap.fromTo(heroH1, 
                { opacity: 0, y: 60, scale: 0.9 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 1.2,
                    ease: 'power4.out',
                    immediateRender: false, // Critical: prevents initial hiding
                    onStart: function() {
                        // Ensure visible when animation starts
                        heroH1.style.opacity = '1';
                        heroH1.style.visibility = 'visible';
                    },
                    onComplete: function() {
                        // Lock opacity at 1 permanently
                        heroH1.style.opacity = '1';
                        heroH1.style.visibility = 'visible';
                        gsap.set(heroH1, { opacity: 1, visibility: 'visible' });
                        
                        // Add pulsing glow effect after animation (only affects textShadow, not opacity)
                        gsap.to(heroH1, {
                            textShadow: '0 0 40px rgba(0, 246, 255, 0.5), 0 0 80px rgba(168, 85, 247, 0.3)',
                            duration: 2,
                            ease: 'sine.inOut',
                            yoyo: true,
                            repeat: -1,
                            // Explicitly lock opacity - never let it change
                            opacity: 1,
                            onUpdate: function() {
                                // Force opacity to stay at 1 on every frame
                                heroH1.style.opacity = '1';
                            }
                        });
                    }
                }
            );
            
            // Add continuous subtle floating animation to title (only affects y position, not opacity)
            // Start this after the initial animation completes
            setTimeout(() => {
                gsap.to(heroH1, {
                    y: '+=6',
                    duration: 4,
                    ease: 'sine.inOut',
                    yoyo: true,
                    repeat: -1,
                    // Explicitly keep opacity at 1 and never change it
                    opacity: 1,
                    visibility: 'visible',
                    onUpdate: function() {
                        // Force opacity to stay at 1 on every frame
                        heroH1.style.opacity = '1';
                        heroH1.style.visibility = 'visible';
                    }
                });
            }, 1200);
        }
        
        // Job title with slide and fade
        const jobTitle = document.querySelector('.hero-content .job-title');
        if (jobTitle) {
            gsap.set(jobTitle, { opacity: 1, visibility: 'visible' });
            gsap.fromTo(jobTitle,
                { opacity: 0, y: 40, x: -20 },
                {
                    opacity: 1,
                    y: 0,
                    x: 0,
                    duration: 1,
                    delay: 0.3,
                    ease: 'power3.out',
                    immediateRender: false
                }
            );
        }
        
        // Description with fade and slight delay
        const heroP = heroContent.querySelector('p');
        if (heroP) {
            gsap.set(heroP, { opacity: 1, visibility: 'visible' });
            gsap.fromTo(heroP,
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    delay: 0.5,
                    ease: 'power3.out',
                    immediateRender: false
                }
            );
        }
        
        // Buttons with stagger effect and enhanced bounce
        const heroButtons = document.querySelectorAll('.hero-buttons .btn');
        if (heroButtons.length > 0) {
            gsap.set(heroButtons, { opacity: 1, visibility: 'visible' });
            gsap.fromTo(heroButtons,
                { opacity: 0, y: 40, scale: 0.8, rotation: -5 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotation: 0,
                    duration: 0.8,
                    delay: 0.7,
                    stagger: {
                        amount: 0.3,
                        from: 'start'
                    },
                    ease: 'back.out(2)',
                    immediateRender: false,
                    onComplete: function() {
                        // Add subtle hover-like glow (only affects boxShadow, not opacity)
                        gsap.to(heroButtons, {
                            boxShadow: '0 0 30px rgba(0, 246, 255, 0.3)',
                            duration: 2,
                            ease: 'sine.inOut',
                            yoyo: true,
                            repeat: -1,
                            stagger: 0.2,
                            // Ensure opacity never changes
                            opacity: 1
                        });
                    }
                }
            );
        }
    }

    // Animate sections on scroll - Fixed to prevent flickering
    const animateElements = [
        { selector: '.section-title', animation: 'fade-up' },
        { selector: '.about-container > div', animation: 'fade-left' },
        { selector: '.project-card', animation: 'fade-up' },
        { selector: '.service-card', animation: 'fade-up' },
        { selector: '.timeline-item', animation: 'fade-right' },
        { selector: '.contact-container > div', animation: 'fade-up' },
        { selector: '.profile-image', animation: 'fade-right' },
        { selector: '.bio-content', animation: 'fade-left' }
    ];

    animateElements.forEach(({ selector, animation }) => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, index) => {
            // Ensure element is visible by default - critical for preventing flicker
            gsap.set(el, { 
                opacity: 1, 
                visibility: 'visible',
                clearProps: 'transform' // Clear any transform that might cause jumping
            });
            
            // Check if element is already in viewport - if so, skip animation
            const rect = el.getBoundingClientRect();
            const isInViewport = rect.top < window.innerHeight * 0.85;
            
            if (isInViewport) {
                // Element already visible, just ensure it's fully visible
                gsap.set(el, { opacity: 1, visibility: 'visible', y: 0, x: 0, scale: 1 });
                return; // Skip animation for elements already in viewport
            }
            
            let fromProps = {};
            let toProps = { opacity: 1, visibility: 'visible' };
            
            switch(animation) {
                case 'fade-up':
                    fromProps = { opacity: 0, y: 40, scale: 0.96 };
                    toProps = { opacity: 1, y: 0, scale: 1 };
                    break;
                case 'fade-left':
                    fromProps = { opacity: 0, x: -40, scale: 0.96 };
                    toProps = { opacity: 1, x: 0, scale: 1 };
                    break;
                case 'fade-right':
                    fromProps = { opacity: 0, x: 40, scale: 0.96 };
                    toProps = { opacity: 1, x: 0, scale: 1 };
                    break;
                case 'zoom-in':
                    fromProps = { opacity: 0, scale: 0.9 };
                    toProps = { opacity: 1, scale: 1 };
                    break;
            }

            // Use fromTo with immediateRender: false to prevent flickering
            gsap.fromTo(el, fromProps, {
                ...toProps,
                duration: 0.8,
                ease: 'power3.out',
                immediateRender: false, // Critical: don't render initial state immediately
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                    once: true,
                    markers: false, // Set to true for debugging if needed
                    refreshPriority: -1, // Lower priority to ensure layout is ready
                    onEnter: () => {
                        // Ensure visibility when entering
                        gsap.set(el, { visibility: 'visible' });
                    }
                },
                delay: index * 0.1
            });
        });
    });
}

// ========== Fallback Scroll Animations (if GSAP not available) ==========
function initFallbackScrollAnimations() {
    // Ensure all cards are visible first
    const cards = document.querySelectorAll('.project-card, .service-card');
    cards.forEach(card => {
        card.style.opacity = '1';
        card.style.visibility = 'visible';
    });
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Only add animation class, don't change visibility
                entry.target.style.opacity = '1';
                entry.target.style.visibility = 'visible';
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.project-card, .service-card, .skill-item, .timeline-item, .section-title').forEach(el => {
        // Ensure visible before observing
        el.style.opacity = '1';
        el.style.visibility = 'visible';
        observer.observe(el);
    });
}

// ========== Skills Progress Bar Animation ==========
function initSkillsAnimation() {
    const progressBars = document.querySelectorAll('.progress-fill');
    if (progressBars.length === 0) return;

    const progressObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const percentage = progressBar.getAttribute('data-percentage');
                
                if (percentage && progressBar.style.width === '0px' || !progressBar.style.width) {
                    // Use GSAP if available for smoother animation
                    if (typeof gsap !== 'undefined') {
                        gsap.to(progressBar, {
                            width: percentage + '%',
                            duration: 1.5,
                            ease: 'power2.out'
                        });
                    } else {
                        // Fallback animation
                        setTimeout(() => {
                            progressBar.style.width = percentage + '%';
                        }, 200);
                    }
                }
                progressObserver.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
}

// ========== Contact Form Handling ==========
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    const submitBtn = contactForm.querySelector('.form-submit-btn');
    const btnText = submitBtn?.querySelector('.btn-text');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form fields
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');
        
        let isValid = true;

        // Reset previous errors
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
        });

        // Validate Name
        if (!nameInput || !validateName(nameInput.value.trim())) {
            if (nameInput) showError(nameInput, 'Name must be at least 2 characters');
            isValid = false;
        }

        // Validate Email
        if (!emailInput || !validateEmail(emailInput.value.trim())) {
            if (emailInput) showError(emailInput, 'Please enter a valid email address');
            isValid = false;
        }

        // Validate Subject
        if (!subjectInput || !validateSubject(subjectInput.value.trim())) {
            if (subjectInput) showError(subjectInput, 'Subject must be at least 3 characters');
            isValid = false;
        }

        // Validate Message
        if (!messageInput || !validateMessage(messageInput.value.trim())) {
            if (messageInput) showError(messageInput, 'Message must be at least 10 characters');
            isValid = false;
        }

        // If form is valid, show loading and submit
        if (isValid) {
            // Show loading state
            if (submitBtn) {
                submitBtn.classList.add('loading');
                if (btnText) btnText.textContent = 'Sending...';
            }

            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                showSuccessModal();
                contactForm.reset();
                
                // Reset button
                if (submitBtn) {
                    submitBtn.classList.remove('loading');
                    if (btnText) btnText.textContent = 'Send Message';
                }
            }, 1500);
        }
    });

    // Real-time validation
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            if (this.parentElement.classList.contains('error')) {
                validateField(this);
            }
        });
    });
}

// ========== Form Validation Functions ==========
function validateName(name) {
    return name.length >= 2;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateSubject(subject) {
    return subject.length >= 3;
}

function validateMessage(message) {
    return message.length >= 10;
}

function validateField(input) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.remove('error');

    let isValid = true;
    let errorMessage = '';

    if (input.id === 'name') {
        if (!input.value.trim()) {
            errorMessage = 'Name is required';
            isValid = false;
        } else if (!validateName(input.value.trim())) {
            errorMessage = 'Name must be at least 2 characters';
            isValid = false;
        }
    } else if (input.id === 'email') {
        if (!input.value.trim()) {
            errorMessage = 'Email is required';
            isValid = false;
        } else if (!validateEmail(input.value.trim())) {
            errorMessage = 'Please enter a valid email address';
            isValid = false;
        }
    } else if (input.id === 'subject') {
        if (!input.value.trim()) {
            errorMessage = 'Subject is required';
            isValid = false;
        } else if (!validateSubject(input.value.trim())) {
            errorMessage = 'Subject must be at least 3 characters';
            isValid = false;
        }
    } else if (input.id === 'message') {
        if (!input.value.trim()) {
            errorMessage = 'Message is required';
            isValid = false;
        } else if (!validateMessage(input.value.trim())) {
            errorMessage = 'Message must be at least 10 characters';
            isValid = false;
        }
    }

    if (!isValid) {
        showError(input, errorMessage);
    }

    return isValid;
}

function showError(input, message) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.add('error');
    const errorElement = formGroup.querySelector('.form-error');
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.add('active');
        
        // Close modal after 4 seconds or on click
        setTimeout(() => {
            modal.classList.remove('active');
        }, 4000);
    }
}

// ========== Mobile Menu Toggle ==========
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        });
    }
}

// ========== Smooth Scroll for Anchor Links ==========
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// ========== Download CV Button ==========
function initDownloadCV() {
    const downloadCVBtn = document.getElementById('downloadCVBtn');
    const downloadCV = document.getElementById('downloadCV');
    
    const handleDownload = (btn) => {
        if (btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                // In a real scenario, this would download a PDF file
                // For now, we'll show an alert
                const link = btn.getAttribute('href');
                if (link && link.endsWith('.pdf')) {
                    // Try to download the file
                    const a = document.createElement('a');
                    a.href = link;
                    a.download = 'CV.pdf';
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                } else {
                    alert('CV download functionality would be implemented here. In a real scenario, this would download your CV.pdf file.');
                }
            });
        }
    };

    handleDownload(downloadCVBtn);
    handleDownload(downloadCV);
}

// ========== Close Modal on Click ==========
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal || e.target.classList.contains('modal-close')) {
                modal.classList.remove('active');
            }
        });
    }
});

// ========== Enhanced Card Animations ==========
document.addEventListener('DOMContentLoaded', function() {
    if (typeof gsap === 'undefined') return;

    // Enhanced stagger animation to project cards - Fixed to prevent flickering
    const projectCards = document.querySelectorAll('.project-card');
    if (projectCards.length > 0) {
        // Ensure all cards are visible first - critical
        gsap.set(projectCards, { 
            opacity: 1, 
            visibility: 'visible', 
            clearProps: 'transform',
            y: 0,
            scale: 1
        });
        
        const projectsGrid = document.querySelector('.projects-grid');
        if (projectsGrid) {
            // Check if grid is already in viewport
            const rect = projectsGrid.getBoundingClientRect();
            const isInViewport = rect.top < window.innerHeight * 0.8;
            
            if (!isInViewport) {
                // Only animate if not already in viewport
                gsap.fromTo(projectCards, 
                    { opacity: 0, y: 40, scale: 0.96 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        stagger: {
                            amount: 0.5,
                            from: 'start'
                        },
                        ease: 'power3.out',
                        immediateRender: false, // Critical: prevents initial hiding
                        scrollTrigger: {
                            trigger: projectsGrid,
                            start: 'top 80%',
                            toggleActions: 'play none none none',
                            once: true,
                            refreshPriority: -1,
                            onEnter: () => {
                                // Ensure visibility when entering
                                gsap.set(projectCards, { visibility: 'visible' });
                            }
                        }
                    }
                );
            } else {
                // Already in viewport, ensure fully visible
                gsap.set(projectCards, { opacity: 1, visibility: 'visible', y: 0, scale: 1 });
            }
        }
    }

    // Enhanced stagger animation to service cards - Fixed to prevent flickering
    const serviceCards = document.querySelectorAll('.service-card');
    if (serviceCards.length > 0) {
        // Ensure all cards are visible first - critical
        gsap.set(serviceCards, { 
            opacity: 1, 
            visibility: 'visible', 
            clearProps: 'transform',
            y: 0,
            scale: 1
        });
        
        const servicesGrid = document.querySelector('.services-grid');
        if (servicesGrid) {
            // Check if grid is already in viewport
            const rect = servicesGrid.getBoundingClientRect();
            const isInViewport = rect.top < window.innerHeight * 0.8;
            
            if (!isInViewport) {
                // Only animate if not already in viewport
                gsap.fromTo(serviceCards,
                    { opacity: 0, y: 40, scale: 0.96 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        stagger: {
                            amount: 0.5,
                            from: 'start'
                        },
                        ease: 'power3.out',
                        immediateRender: false, // Critical: prevents initial hiding
                        scrollTrigger: {
                            trigger: servicesGrid,
                            start: 'top 80%',
                            toggleActions: 'play none none none',
                            once: true,
                            refreshPriority: -1,
                            onEnter: () => {
                                // Ensure visibility when entering
                                gsap.set(serviceCards, { visibility: 'visible' });
                            }
                        }
                    }
                );
            } else {
                // Already in viewport, ensure fully visible
                gsap.set(serviceCards, { opacity: 1, visibility: 'visible', y: 0, scale: 1 });
            }
        }
    }

    // Enhanced 3D hover animations with GSAP for smoother effects
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            gsap.to(this, {
                scale: 1.02,
                y: -12,
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 0.4,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            gsap.to(this, {
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 0.2,
                ease: 'power1.out'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                scale: 1,
                y: 0,
                rotateX: 0,
                rotateY: 0,
                duration: 0.4,
                ease: 'power2.out'
            });
        });
    });

    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            gsap.to(this, {
                scale: 1.02,
                y: -12,
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 0.4,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            gsap.to(this, {
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 0.2,
                ease: 'power1.out'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                scale: 1,
                y: 0,
                rotateX: 0,
                rotateY: 0,
                duration: 0.4,
                ease: 'power2.out'
            });
        });
    });
});
