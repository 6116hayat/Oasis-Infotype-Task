// ============================================================================
// HYTZONE - Complete Scroll Animations & Responsive JavaScript
// ============================================================================

class ScrollAnimationController {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.setupMobileMenu();
        this.setupResponsiveHandling();
    }

    init() {
        // Initialize intersection observer for scroll animations
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        this.observer = new IntersectionObserver(
            this.handleIntersection.bind(this),
            this.observerOptions
        );

        // Start observing elements after DOM is loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.observeElements();
            });
        } else {
            this.observeElements();
        }
    }

    observeElements() {
        // Section 2 - Block animations
        const section2Elements = [
            '.block',
            '.reverse-block',
            '.cylinder-img',
            '.block-content',
            '.heading-section',
            '.dash2',
            '.block-content h2',
            '.block-content p',
            '.read-link'
        ];

        // Section 3 - Gallery and content animations
        const section3Elements = [
            '.sec3-top-block',
            '.left-block',
            '.left-block h1',
            '.sec3-btn',
            '.right-block',
            '.card-img-section',
            '.img-container'
        ];

        // Section 4 - Statistics and overlay animations
        const section4Elements = [
            '#section4 .upper-block',
            '.sec4-head',
            '.cent',
            '.cent h1',
            '.cent h4',
            '.cent img',
            '.sec4-foot',
            '.sec4-foot img',
            '.sec4-overlay',
            '.sec4-overlay h1',
            '.sec4-overlay p',
            '.sec4-overlay a'
        ];

        // Section 5 - Footer animations
        const section5Elements = [
            '.sec5-end',
            '.fade-in-up',
            '.fade-in-left',
            '.fade-in-right',
            '.scale-in'
        ];

        // Combine all elements and observe them
        const allElements = [
            ...section2Elements,
            ...section3Elements,
            ...section4Elements,
            ...section5Elements
        ];

        allElements.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => this.observer.observe(el));
        });

        // Special handling for elements with staggered animations
        this.setupStaggeredAnimations();
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;

                // Add appropriate animation class based on element type
                this.triggerAnimation(element);

                // Stop observing once animated (performance optimization)
                this.observer.unobserve(element);
            }
        });
    }

    triggerAnimation(element) {
        const classList = element.classList;

        // Section 2 animations
        if (classList.contains('block') || classList.contains('reverse-block')) {
            element.classList.add('animate');
            this.animateChildElements(element);
        }

        if (classList.contains('cylinder-img')) {
            element.classList.add('animate');
        }

        if (classList.contains('block-content')) {
            element.classList.add('animate');
            this.animateBlockContentChildren(element);
        }

        // Section 3 animations
        if (classList.contains('sec3-top-block')) {
            element.classList.add('animate');
            this.animateSection3Children(element);
        }

        if (classList.contains('card-img-section')) {
            element.classList.add('animate');
            this.animateCardsStaggered(element);
        }

        // Section 4 animations
        if (element.closest('#section4')) {
            if (classList.contains('upper-block')) {
                element.classList.add('animate');
                const heading = element.querySelector('.sec4-head');
                if (heading) {
                    setTimeout(() => heading.classList.add('animate'), 200);
                }
            }

            if (classList.contains('cent')) {
                element.classList.add('animate');
                this.animateCentChildren(element);
            }

            if (classList.contains('sec4-foot')) {
                element.classList.add('animate');
                const img = element.querySelector('img');
                const overlay = element.querySelector('.sec4-overlay');
                if (img) {
                    setTimeout(() => img.classList.add('animate'), 300);
                }
                if (overlay) {
                    setTimeout(() => {
                        overlay.classList.add('animate');
                        this.animateOverlayChildren(overlay);
                    }, 600);
                }
            }
        }

        // Section 5 animations
        if (element.closest('#section5')) {
            if (classList.contains('fade-in-up') ||
                classList.contains('fade-in-left') ||
                classList.contains('fade-in-right') ||
                classList.contains('scale-in')) {
                element.classList.add('active');
            }
        }

        // Generic animate class
        element.classList.add('animate');
    }

    animateChildElements(parent) {
        const children = [
            parent.querySelector('.cylinder-img'),
            parent.querySelector('.block-content'),
            parent.querySelector('.heading-section'),
            parent.querySelector('.dash2'),
            parent.querySelector('h2'),
            parent.querySelector('p'),
            parent.querySelector('.read-link')
        ].filter(Boolean);

        children.forEach((child, index) => {
            setTimeout(() => {
                child.classList.add('animate');
            }, index * 100);
        });
    }

    animateBlockContentChildren(parent) {
        const elements = [
            parent.querySelector('.heading-section'),
            parent.querySelector('.dash2'),
            parent.querySelector('h2'),
            parent.querySelector('p'),
            parent.querySelector('.read-link')
        ].filter(Boolean);

        elements.forEach((el, index) => {
            setTimeout(() => el.classList.add('animate'), index * 200);
        });
    }

    animateSection3Children(parent) {
        const leftBlock = parent.querySelector('.left-block');
        const rightBlock = parent.querySelector('.right-block');

        if (leftBlock) {
            setTimeout(() => {
                leftBlock.classList.add('animate');
                const title = leftBlock.querySelector('h1');
                const btn = leftBlock.querySelector('.sec3-btn');
                if (title) setTimeout(() => title.classList.add('animate'), 300);
                if (btn) setTimeout(() => btn.classList.add('animate'), 500);
            }, 100);
        }

        if (rightBlock) {
            setTimeout(() => rightBlock.classList.add('animate'), 200);
        }
    }

    animateCardsStaggered(parent) {
        const cards = parent.querySelectorAll('.img-container');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('animate');
            }, index * 100);
        });
    }

    animateCentChildren(parent) {
        const elements = [
            parent.querySelector('img'),
            parent.querySelector('h1'),
            parent.querySelector('h4')
        ].filter(Boolean);

        elements.forEach((el, index) => {
            setTimeout(() => el.classList.add('animate'), (index + 1) * 200);
        });
    }

    animateOverlayChildren(overlay) {
        const elements = [
            overlay.querySelector('h1'),
            overlay.querySelector('p'),
            overlay.querySelector('a')
        ].filter(Boolean);

        elements.forEach((el, index) => {
            setTimeout(() => el.classList.add('animate'), (index + 1) * 200);
        });
    }

    setupStaggeredAnimations() {
        // Section 5 footer items with staggered delays
        const footerItems = document.querySelectorAll('[class*="foot-item-"]');
        footerItems.forEach(item => {
            const match = item.className.match(/foot-item-(\d+)/);
            if (match) {
                const delay = parseInt(match[1]) * 100;
                item.style.transitionDelay = `${delay}ms`;
            }
        });

        // Social links staggered animation
        const socialLinks = document.querySelectorAll('.social-link');
        socialLinks.forEach((link, index) => {
            link.style.animationDelay = `${(index + 1) * 0.2}s`;
        });
    }

    setupEventListeners() {
        // Smooth scrolling for navigation links
        this.setupSmoothScrolling();

        // Window resize handler
        window.addEventListener('resize', this.debounce(this.handleResize.bind(this), 250));

        // Scroll performance optimization
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    setupSmoothScrolling() {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;

                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupMobileMenu() {
        const menuToggle = document.querySelector('.menu-toggle');
        const mobileMenu = document.querySelector('.mobile-menu');
        const mobileLinks = document.querySelectorAll('.mobile-menu a');

        if (menuToggle && mobileMenu) {
            menuToggle.addEventListener('click', () => {
                mobileMenu.classList.toggle('active');

                // Update aria attributes for accessibility
                const isActive = mobileMenu.classList.contains('active');
                menuToggle.setAttribute('aria-expanded', isActive);

                // Animate hamburger icon
                menuToggle.innerHTML = isActive ? '✕' : '☰';
            });

            // Close mobile menu when clicking on links
            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.remove('active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                    menuToggle.innerHTML = '☰';
                });
            });

            // Close mobile menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                    mobileMenu.classList.remove('active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                    menuToggle.innerHTML = '☰';
                }
            });
        }
    }

    setupResponsiveHandling() {
        // Handle responsive image loading
        this.setupResponsiveImages();

        // Handle responsive animations
        this.handleResponsiveAnimations();

        // Initial call
        this.handleResize();
    }

    setupResponsiveImages() {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.addEventListener('load', () => {
                img.classList.add('loaded');
            });

            // Error handling for images
            img.addEventListener('error', () => {
                img.style.display = 'none';
                console.warn(`Failed to load image: ${img.src}`);
            });
        });
    }

    handleResponsiveAnimations() {
        const mediaQuery = window.matchMedia('(max-width: 768px)');

        const handleMobileAnimations = (e) => {
            if (e.matches) {
                // Mobile: Reduce animation complexity
                document.body.classList.add('mobile-animations');
                this.optimizeForMobile();
            } else {
                // Desktop: Full animations
                document.body.classList.remove('mobile-animations');
                this.optimizeForDesktop();
            }
        };

        mediaQuery.addListener(handleMobileAnimations);
        handleMobileAnimations(mediaQuery);
    }

    optimizeForMobile() {
        // Reduce animation duration and complexity for mobile
        const style = document.createElement('style');
        style.id = 'mobile-optimization';
        style.textContent = `
            .mobile-animations * {
                transition-duration: 0.3s !important;
                animation-duration: 0.3s !important;
            }
            
            .mobile-animations .social-link:hover {
                transform: scale(1.1) !important;
            }
            
            .mobile-animations .img-container:hover {
                transform: translateY(-5px) scale(1.02) !important;
            }
        `;

        if (!document.getElementById('mobile-optimization')) {
            document.head.appendChild(style);
        }
    }

    optimizeForDesktop() {
        const mobileStyles = document.getElementById('mobile-optimization');
        if (mobileStyles) {
            mobileStyles.remove();
        }
    }

    handleResize() {
        // Handle responsive layout adjustments
        this.adjustLayoutForScreenSize();

        // Recalculate observer thresholds for different screen sizes
        this.updateObserverOptions();
    }

    adjustLayoutForScreenSize() {
        const width = window.innerWidth;

        // Adjust animation thresholds based on screen size
        if (width <= 768) {
            this.observerOptions.rootMargin = '0px 0px -20px 0px';
        } else if (width <= 1024) {
            this.observerOptions.rootMargin = '0px 0px -30px 0px';
        } else {
            this.observerOptions.rootMargin = '0px 0px -50px 0px';
        }
    }

    updateObserverOptions() {
        // Disconnect current observer and create new one with updated options
        this.observer.disconnect();
        this.observer = new IntersectionObserver(
            this.handleIntersection.bind(this),
            this.observerOptions
        );

        // Re-observe elements that haven't been animated yet
        const unanimatedElements = document.querySelectorAll(':not(.animate):not(.active)');
        unanimatedElements.forEach(el => {
            if (this.shouldObserveElement(el)) {
                this.observer.observe(el);
            }
        });
    }

    shouldObserveElement(element) {
        // Check if element should be observed for animations
        const animationClasses = [
            'block', 'reverse-block', 'cylinder-img', 'block-content',
            'sec3-top-block', 'left-block', 'right-block', 'card-img-section', 'img-container',
            'upper-block', 'cent', 'sec4-foot', 'sec4-overlay',
            'fade-in-up', 'fade-in-left', 'fade-in-right', 'scale-in'
        ];

        return animationClasses.some(className => element.classList.contains(className));
    }

    handleScroll() {
        // Additional scroll-based functionality can be added here
        // For now, the intersection observer handles most scroll animations

        // Add scroll-to-top button functionality
        this.handleScrollToTop();

        // Handle navbar background on scroll
        this.handleNavbarScroll();
    }

    handleScrollToTop() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        let scrollToTopBtn = document.getElementById('scroll-to-top');

        if (scrollTop > 300) {
            if (!scrollToTopBtn) {
                scrollToTopBtn = this.createScrollToTopButton();
            }
            scrollToTopBtn.classList.add('visible');
        } else if (scrollToTopBtn) {
            scrollToTopBtn.classList.remove('visible');
        }
    }

    createScrollToTopButton() {
        const btn = document.createElement('button');
        btn.id = 'scroll-to-top';
        btn.innerHTML = '↑';
        btn.setAttribute('aria-label', 'Scroll to top');
        btn.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background-color: var(--secondary-color);
            color: var(--accent-color);
            border: none;
            font-size: 20px;
            cursor: pointer;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        `;

        // Add visible state styles
        const style = document.createElement('style');
        style.textContent = `
            #scroll-to-top.visible {
                opacity: 1;
                transform: translateY(0);
            }
            #scroll-to-top:hover {
                background-color: #FBBF24;
                transform: translateY(-3px) scale(1.1);
            }
        `;
        document.head.appendChild(style);

        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        document.body.appendChild(btn);
        return btn;
    }

    handleNavbarScroll() {
        const navbar = document.querySelector('.top-navbar');
        if (navbar) {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            if (scrollTop > 100) {
                navbar.style.backgroundColor = 'rgba(17, 24, 39, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            } else {
                navbar.style.backgroundColor = 'transparent';
                navbar.style.backdropFilter = 'none';
            }
        }
    }

    // Utility function for debouncing
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Public method to manually trigger animations (if needed)
    triggerManualAnimation(selector) {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => this.triggerAnimation(el));
    }

    // Cleanup method
    destroy() {
        this.observer.disconnect();
        window.removeEventListener('resize', this.handleResize);
        window.removeEventListener('scroll', this.handleScroll);
    }
}

// ============================================================================
// INITIALIZATION
// ============================================================================

// Initialize the scroll animation controller when DOM is ready
const initializeAnimations = () => {
    window.scrollController = new ScrollAnimationController();

    // Add some performance monitoring in development
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.log('🎬 HYTZONE Scroll Animations Initialized');
        console.log('📱 Mobile optimizations active');
        console.log('🔍 Intersection Observer ready');
    }
};

// Initialize immediately if DOM is already loaded, otherwise wait for DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeAnimations);
} else {
    initializeAnimations();
}

// ============================================================================
// ADDITIONAL UTILITIES
// ============================================================================

// Preload critical images for better performance
const preloadImages = () => {
    const criticalImages = [
        './bg-1.jpg',
        './sec2-bg.jpg',
        './map1.jpg',
        './trans2.jpg'
    ];

    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = src;
        link.as = 'image';
        document.head.appendChild(link);
    });
};

// Call preload function
preloadImages();

// Export for module use (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ScrollAnimationController;
}