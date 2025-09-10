// Mobile Menu Toggle
const toggleBtn = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (event) => {
        const isClickInsideMenu = mobileMenu.contains(event.target);
        const isClickOnToggle = toggleBtn.contains(event.target);

        if (!isClickInsideMenu && !isClickOnToggle && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
        }
    });
}

// ===== GLOBAL ANIMATION UTILITIES =====
// Debounce utility for performance
function debounce(func, wait) {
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

// Throttle utility for scroll events
function throttle(func, wait) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, wait);
        }
    }
}

// Check if element is in viewport with buffer
function isElementInViewport(element, buffer = 100) {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;

    return (
        rect.top < windowHeight - buffer &&
        rect.bottom > buffer &&
        rect.left < window.innerWidth &&
        rect.right > 0
    );
}

// ===== SECTION 2 - ENHANCED SCROLL ANIMATIONS =====
document.addEventListener('DOMContentLoaded', function () {
    // Use requestAnimationFrame for smoother animations
    let animationFrame;
    const animatedElements = new Set();

    const observerOptions = {
        threshold: [0.1, 0.15, 0.3],
        rootMargin: '50px 0px -50px 0px'
    };

    const section2Observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animatedElements.has(entry.target)) {
                animatedElements.add(entry.target);

                // Cancel any existing animation frame
                if (animationFrame) {
                    cancelAnimationFrame(animationFrame);
                }

                // Use requestAnimationFrame for smoother animations
                animationFrame = requestAnimationFrame(() => {
                    animateBlockElement(entry.target);
                });
            }
        });
    }, observerOptions);

    function animateBlockElement(element) {
        if (element.classList.contains('block') || element.classList.contains('reverse-block')) {
            // Use CSS transitions instead of timeouts for smoother performance
            element.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            element.classList.add('animate');

            // Animate child elements with staggered delays
            const cylinder = element.querySelector('.cylinder-img');
            const content = element.querySelector('.block-content');

            if (cylinder) {
                requestAnimationFrame(() => {
                    cylinder.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s';
                    cylinder.classList.add('animate');
                });
            }

            if (content) {
                requestAnimationFrame(() => {
                    content.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.4s';
                    content.classList.add('animate');

                    // Animate individual content elements
                    const contentElements = [
                        content.querySelector('.heading-section'),
                        content.querySelector('.dash2'),
                        content.querySelector('h2'),
                        content.querySelector('p'),
                        content.querySelector('.read-link')
                    ];

                    contentElements.forEach((el, index) => {
                        if (el) {
                            requestAnimationFrame(() => {
                                el.style.transition = `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${0.6 + index * 0.1}s`;
                                el.classList.add('animate');
                            });
                        }
                    });
                });
            }
        }
    }

    // Observe blocks for section 2
    const blocks = document.querySelectorAll('.block, .reverse-block');
    blocks.forEach(block => {
        section2Observer.observe(block);
    });

    // Smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth';
});

// ===== SECTION 3 - IMPROVED ANIMATIONS =====
document.addEventListener('DOMContentLoaded', () => {
    const section3ObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    };

    const section3Observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                requestAnimationFrame(() => {
                    entry.target.classList.add('animate');

                    // Handle top block animations
                    if (entry.target.classList.contains('sec3-top-block')) {
                        animateSection3TopBlock(entry.target);
                    }

                    // Handle card animations
                    if (entry.target.classList.contains('card-img-section')) {
                        animateSection3Cards(entry.target);
                    }
                });

                section3Observer.unobserve(entry.target);
            }
        });
    }, section3ObserverOptions);

    function animateSection3TopBlock(topBlock) {
        const leftBlock = topBlock.querySelector('.left-block');
        const rightBlock = topBlock.querySelector('.right-block');
        const title = topBlock.querySelector('.left-block h1');
        const button = topBlock.querySelector('.sec3-btn');

        const elements = [
            { el: leftBlock, delay: 0.1 },
            { el: rightBlock, delay: 0.1 },
            { el: title, delay: 0.3 },
            { el: button, delay: 0.5 }
        ];

        elements.forEach(({ el, delay }) => {
            if (el) {
                el.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}s`;
                requestAnimationFrame(() => {
                    el.classList.add('animate');
                });
            }
        });
    }

    function animateSection3Cards(cardSection) {
        const cards = cardSection.querySelectorAll('.img-container');
        cards.forEach((card, index) => {
            card.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
            requestAnimationFrame(() => {
                card.classList.add('animate');
            });
        });
    }

    // Observe section 3 elements
    const section3Targets = document.querySelectorAll('.sec3-top-block, .card-img-section');
    section3Targets.forEach(target => {
        section3Observer.observe(target);
    });
});

// ===== SECTION 4 - OPTIMIZED ANIMATIONS =====
document.addEventListener('DOMContentLoaded', function () {
    const section4ObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    };

    const section4Observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                requestAnimationFrame(() => {
                    entry.target.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                    entry.target.classList.add('animate');

                    // Animate child elements for center cards
                    if (entry.target.classList.contains('cent')) {
                        const childElements = entry.target.querySelectorAll('h1, h4, img');
                        childElements.forEach((child, index) => {
                            child.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
                            child.classList.add('animate');
                        });
                    }

                    // Animate overlay children
                    if (entry.target.classList.contains('sec4-overlay')) {
                        const childElements = entry.target.querySelectorAll('h1, p, a');
                        childElements.forEach((child, index) => {
                            child.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.2}s`;
                            child.classList.add('animate');
                        });
                    }
                });

                section4Observer.unobserve(entry.target);
            }
        });
    }, section4ObserverOptions);

    // Elements to observe for section 4
    const section4Elements = [
        document.querySelector('#section4 .upper-block'),
        document.querySelector('.sec4-head'),
        document.querySelector('.sec4-foot'),
        document.querySelector('.sec4-overlay'),
        ...document.querySelectorAll('.cent')
    ].filter(Boolean);

    section4Elements.forEach(element => {
        section4Observer.observe(element);
    });

    // Section 4 viewport tracking
    const section4ViewObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            document.body.classList.toggle('section4-in-view', entry.isIntersecting);
        });
    }, { threshold: 0.3 });

    const section4 = document.querySelector('#section4');
    if (section4) {
        section4ViewObserver.observe(section4);
    }
});

// ===== SECTION 5 - MXGRAPH RESPONSIVE & ANIMATIONS =====
let graphResizeObserver;
let graphElements = [];

// Improved mxGraph responsive functionality
function makeGraphResponsive() {
    const graphs = document.querySelectorAll('.mxgraph');

    // Clean up existing observers
    if (graphResizeObserver) {
        graphResizeObserver.disconnect();
    }

    graphElements = Array.from(graphs);

    if (graphElements.length === 0) return;

    // Use ResizeObserver for better performance
    graphResizeObserver = new ResizeObserver(debounce((entries) => {
        entries.forEach(entry => {
            const graph = entry.target;

            // Prevent layout thrashing
            requestAnimationFrame(() => {
                graph.style.width = '100%';
                graph.style.maxWidth = '100%';
                graph.style.height = 'auto';

                // Force mxGraph redraw if available
                if (window.GraphViewer && typeof window.GraphViewer.processElements === 'function') {
                    window.GraphViewer.processElements();
                }
            });
        });
    }, 100));

    graphElements.forEach(graph => {
        graphResizeObserver.observe(graph);

        // Ensure initial responsive setup
        graph.style.width = '100%';
        graph.style.maxWidth = '100%';
        graph.style.transition = 'all 0.3s ease';
    });
}

// Section 5 scroll animations
function initSection5ScrollAnimations() {
    const section5ObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    };

    const section5Observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                requestAnimationFrame(() => {
                    entry.target.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                    entry.target.classList.add('active');
                });

                section5Observer.unobserve(entry.target);
            }
        });
    }, section5ObserverOptions);

    // Observe animation elements in section 5
    const section5Elements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .scale-in');
    section5Elements.forEach(element => {
        section5Observer.observe(element);
    });
}

// ===== RESPONSIVE HANDLING =====
// Improved window resize handling
const handleResponsiveResize = debounce(() => {
    // Handle graph resizing
    graphElements.forEach(graph => {
        if (graph) {
            requestAnimationFrame(() => {
                graph.style.width = '100%';
                graph.style.maxWidth = '100%';
            });
        }
    });

    // Reset any transform-based animations that might cause issues
    const animatedElements = document.querySelectorAll('.animate, .active');
    animatedElements.forEach(el => {
        if (el.style.transform && el.style.transform.includes('translate')) {
            el.style.transform = el.style.transform.replace(/translate[XYZ]?\([^)]*\)/g, '');
        }
    });
}, 150);

// ===== INITIALIZATION =====
// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Add CSS for smoother transitions
    const style = document.createElement('style');
    style.textContent = `
        * {
            -webkit-backface-visibility: hidden;
            backface-visibility: hidden;
            -webkit-perspective: 1000px;
            perspective: 1000px;
        }
        
        .animate, .active {
            transform: translate3d(0, 0, 0);
        }
        
        @media (prefers-reduced-motion: reduce) {
            * {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        }
    `;
    document.head.appendChild(style);

    // Initialize section 5 animations
    initSection5ScrollAnimations();
});

// Initialize graphs after a delay to ensure proper loading
window.addEventListener('load', () => {
    setTimeout(() => {
        makeGraphResponsive();
    }, 500);
});

// Handle resize events with debouncing
window.addEventListener('resize', handleResponsiveResize);

// Optimize scroll performance
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            // Any scroll-based operations can go here
            ticking = false;
        });
        ticking = true;
    }
});

// Clean up on page unload
window.addEventListener('beforeunload', () => {
    if (graphResizeObserver) {
        graphResizeObserver.disconnect();
    }
});

// Force hardware acceleration for smooth animations
document.addEventListener('DOMContentLoaded', () => {
    const animatableElements = document.querySelectorAll('.block, .reverse-block, .cent, .img-container, .mxgraph');
    animatableElements.forEach(el => {
        el.style.willChange = 'transform, opacity';
        el.style.transform = 'translate3d(0, 0, 0)';
    });
});