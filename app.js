// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initNavigation();
    initTypedText();
    initScrollAnimations();
    initCounters();
    initBackToTop();
    initSmoothScrolling();
    initBitmojiAnimations();
});

// Navigation functionality
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Handle navbar background on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Update active nav link based on scroll position
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });
}

// Fixed typed text animation
function initTypedText() {
    const typedTextSpan = document.querySelector('.typed-text');
    if (!typedTextSpan) return;
    
    const textArray = ['Tawfeeq M D', 'Network Engineer', 'Technical Support Expert', 'Problem Solver'];
    const typingDelay = 150;
    const erasingDelay = 100;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;
    
    // Clear initial text
    typedTextSpan.textContent = '';
    
    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }
    
    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 500);
        }
    }
    
    // Start the animation immediately
    setTimeout(type, 500);
}

// Fixed smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const offsetTop = targetSection.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll animations
function initScrollAnimations() {
    const animationElements = document.querySelectorAll('.card, .timeline-item, .skill-category, .education-card, .project-card, .contact-item, .location-item');
    
    // Add fade-in class to elements
    animationElements.forEach(el => {
        el.classList.add('fade-in');
    });
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animationElements.forEach(el => {
        observer.observe(el);
    });
    
    // Parallax effect for hero section
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(function() {
                const scrolled = window.pageYOffset;
                const heroSection = document.querySelector('.hero-section');
                if (heroSection) {
                    const parallaxSpeed = scrolled * 0.3;
                    heroSection.style.transform = `translateY(${parallaxSpeed}px)`;
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

// Updated animated counters with correct numbers
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                let target = +counter.getAttribute('data-count');
                
                // Override with correct values based on the data
                const counterText = counter.parentElement.querySelector('.stat-label').textContent;
                if (counterText.includes('Years')) {
                    target = 2;
                } else if (counterText.includes('Projects')) {
                    target = 5;
                } else if (counterText.includes('Languages')) {
                    target = 5;
                } else if (counterText.includes('Certifications')) {
                    target = 1;
                }
                
                let count = 0;
                const increment = target / speed;
                
                const updateCount = () => {
                    if (count < target) {
                        count += increment;
                        counter.innerText = Math.ceil(count);
                        setTimeout(updateCount, 1);
                    } else {
                        counter.innerText = target;
                    }
                };
                
                updateCount();
                observer.unobserve(counter);
            }
        });
    });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Back to top button
function initBackToTop() {
    const backToTopButton = document.getElementById('backToTop');
    if (!backToTopButton) return;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Bitmoji animations and interactions
function initBitmojiAnimations() {
    const bitmojiImages = document.querySelectorAll('.animated-bitmoji');
    
    // Ensure images are loaded before adding interactions
    bitmojiImages.forEach(bitmoji => {
        // Add error handling for images
        bitmoji.addEventListener('error', function() {
            console.log('Image failed to load:', this.src);
        });
        
        bitmoji.addEventListener('load', function() {
            console.log('Image loaded successfully:', this.src);
        });
        
        // Add click interaction
        bitmoji.addEventListener('click', function() {
            this.style.animation = 'none';
            this.offsetHeight; // Trigger reflow
            if (this.classList.contains('hero-bitmoji')) {
                this.style.animation = 'float 6s ease-in-out infinite, pulse 4s ease-in-out infinite';
            } else if (this.classList.contains('about-bitmoji')) {
                this.style.animation = 'bounce 8s ease-in-out infinite';
            } else if (this.classList.contains('contact-bitmoji')) {
                this.style.animation = 'rotate 10s linear infinite';
            }
        });
        
        // Add mouse enter/leave effects
        bitmoji.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
        });
        
        bitmoji.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
        });
    });
    
    // Enhanced contact item interactions
    const contactItems = document.querySelectorAll('.contact-item-link');
    contactItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.contact-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.contact-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// Interactive hover effects
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add hover effects to skill badges
    const skillBadges = document.querySelectorAll('.skill-badge');
    
    skillBadges.forEach(badge => {
        badge.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'all 0.2s ease';
        });
        
        badge.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Add hover effects to tech badges
    const techBadges = document.querySelectorAll('.tech-badge');
    
    techBadges.forEach(badge => {
        badge.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(2deg)';
            this.style.transition = 'all 0.2s ease';
        });
        
        badge.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Add hover effects to language badges
    const languageBadges = document.querySelectorAll('.language-badge');
    
    languageBadges.forEach(badge => {
        badge.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'all 0.2s ease';
            this.style.borderColor = 'var(--color-primary)';
        });
        
        badge.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.borderColor = '#e0e0e0';
        });
    });
});

// Add loading animation for page load
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add a subtle loading animation for hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            heroContent.style.transition = 'all 0.8s ease-out';
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 200);
    }
    
    // Animate bitmoji images on load
    const bitmojiImages = document.querySelectorAll('.animated-bitmoji');
    bitmojiImages.forEach((bitmoji, index) => {
        bitmoji.style.opacity = '0';
        bitmoji.style.transform = 'scale(0.5)';
        
        setTimeout(() => {
            bitmoji.style.transition = 'all 0.8s ease-out';
            bitmoji.style.opacity = '1';
            bitmoji.style.transform = 'scale(1)';
        }, 300 + (index * 200));
    });
});

// Scroll progress indicator
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--color-primary), var(--color-teal-300));
        z-index: 9999;
        transition: width 0.1s ease-out;
    `;
    
    document.body.appendChild(progressBar);
    
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(function() {
                const scrollTop = window.pageYOffset;
                const docHeight = document.body.scrollHeight - window.innerHeight;
                const scrollPercent = (scrollTop / docHeight) * 100;
                progressBar.style.width = scrollPercent + '%';
                ticking = false;
            });
            ticking = true;
        }
    });
}

// Initialize scroll progress on load
document.addEventListener('DOMContentLoaded', initScrollProgress);

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Handle ESC key to close mobile menu
    if (e.key === 'Escape') {
        const navbarCollapse = document.querySelector('.navbar-collapse.show');
        if (navbarCollapse) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse);
            bsCollapse.hide();
        }
    }
    
    // Add spacebar to pause/resume bitmoji animations
    if (e.key === ' ' && e.target === document.body) {
        e.preventDefault();
        const bitmojiImages = document.querySelectorAll('.animated-bitmoji');
        bitmojiImages.forEach(bitmoji => {
            if (bitmoji.style.animationPlayState === 'paused') {
                bitmoji.style.animationPlayState = 'running';
            } else {
                bitmoji.style.animationPlayState = 'paused';
            }
        });
    }
});

// Add ARIA attributes for better accessibility
document.addEventListener('DOMContentLoaded', function() {
    const navToggler = document.querySelector('.navbar-toggler');
    const navCollapse = document.querySelector('.navbar-collapse');
    
    if (navToggler && navCollapse) {
        navToggler.setAttribute('aria-controls', 'navbarNav');
        navToggler.setAttribute('aria-expanded', 'false');
        
        navToggler.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
        });
    }
    
    // Add accessibility for bitmoji images
    const bitmojiImages = document.querySelectorAll('.animated-bitmoji');
    bitmojiImages.forEach(bitmoji => {
        bitmoji.setAttribute('tabindex', '0');
        bitmoji.setAttribute('role', 'button');
        bitmoji.setAttribute('aria-label', 'Interactive character avatar - click or press Enter to reset animation');
        
        bitmoji.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
});

// Add focus management for better keyboard navigation
document.addEventListener('DOMContentLoaded', function() {
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid var(--color-primary)';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
});

// Enhanced contact interactions
document.addEventListener('DOMContentLoaded', function() {
    const contactLinks = document.querySelectorAll('.contact-item-link');
    
    contactLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Add a subtle click animation
            const contactItem = this.querySelector('.contact-item-box, .contact-location-box');
            if (contactItem) {
                contactItem.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    contactItem.style.transform = '';
                }, 150);
            }
        });
    });
});

// Add intersection observer for enhanced animations
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Add specific animations based on element type
                if (element.classList.contains('skill-badge')) {
                    element.style.animationDelay = Math.random() * 0.5 + 's';
                    element.classList.add('skill-badge-animate');
                }
                
                if (element.classList.contains('stat-number')) {
                    element.classList.add('stat-animate');
                }
                
                if (element.classList.contains('timeline-item')) {
                    element.classList.add('timeline-animate');
                }
            }
        });
    }, observerOptions);
    
    // Observe skill badges
    const skillBadges = document.querySelectorAll('.skill-badge');
    skillBadges.forEach(badge => {
        animateOnScroll.observe(badge);
    });
    
    // Observe timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        animateOnScroll.observe(item);
    });
});

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Enhanced image loading with fallback
document.addEventListener('DOMContentLoaded', function() {
    const bitmojiImages = document.querySelectorAll('.animated-bitmoji');
    
    bitmojiImages.forEach(img => {
        // Show loading state
        img.style.background = 'linear-gradient(135deg, var(--color-primary), var(--color-teal-300))';
        
        // Handle successful load
        img.addEventListener('load', function() {
            this.style.background = '';
            console.log('Bitmoji loaded:', this.src);
        });
        
        // Handle load error
        img.addEventListener('error', function() {
            console.error('Failed to load bitmoji:', this.src);
            // Keep the gradient background as fallback
            this.alt = 'Animated Character Avatar';
        });
    });
});

// Add custom cursor effect for interactive elements
document.addEventListener('DOMContentLoaded', function() {
    const interactiveElements = document.querySelectorAll('.animated-bitmoji, .contact-item-link, .skill-badge, .social-link');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            document.body.style.cursor = 'pointer';
        });
        
        element.addEventListener('mouseleave', function() {
            document.body.style.cursor = '';
        });
    });
});

// Additional enhancements for professional visibility
document.addEventListener('DOMContentLoaded', function() {
    // Highlight experience cards on scroll
    const experienceCards = document.querySelectorAll('.experience-card');
    const experienceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.boxShadow = '0 15px 35px rgba(33, 128, 141, 0.15)';
                entry.target.style.borderColor = 'var(--color-primary)';
                entry.target.style.transform = 'translateY(-8px)';
            }
        });
    }, { threshold: 0.3 });
    
    experienceCards.forEach(card => {
        experienceObserver.observe(card);
    });
    
    // Enhanced visibility for skill cards
    const skillCards = document.querySelectorAll('.skills-card');
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.borderColor = 'var(--color-primary)';
            this.style.borderWidth = '3px';
            this.style.boxShadow = '0 15px 35px rgba(33, 128, 141, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.borderColor = '#e0e0e0';
            this.style.borderWidth = '2px';
            this.style.boxShadow = 'var(--shadow-md)';
        });
    });
    
    // Enhanced visibility for project cards
    const projectCards = document.querySelectorAll('.projects-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.borderColor = 'var(--color-primary)';
            this.style.borderWidth = '3px';
            this.style.boxShadow = '0 15px 35px rgba(33, 128, 141, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.borderColor = '#e0e0e0';
            this.style.borderWidth = '2px';
            this.style.boxShadow = 'var(--shadow-md)';
        });
    });
});