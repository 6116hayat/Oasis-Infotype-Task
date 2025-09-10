const toggleBtn = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

toggleBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

// ⛔ Close mobile menu when clicking outside
document.addEventListener('click', (event) => {
    const isClickInsideMenu = mobileMenu.contains(event.target);
    const isClickOnToggle = toggleBtn.contains(event.target);

    if (!isClickInsideMenu && !isClickOnToggle && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
    }
});

// Section 2

// Add this script at the end of your HTML file or in a separate JS file
// CHANGE 17: Enhanced Intersection Observer with better timing and staggered animations
document.addEventListener('DOMContentLoaded', function () {
    const observerOptions = {
        threshold: 0.15, // Trigger when 15% of element is visible
        rootMargin: '0px 0px -100px 0px' // Start animation 100px before element comes into view
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;

                // CHANGE 18: Different animation delays based on element type
                if (element.classList.contains('block') || element.classList.contains('reverse-block')) {
                    // Animate the main container first
                    setTimeout(() => {
                        element.classList.add('animate');
                    }, 100);

                    // CHANGE 19: Animate cylinder with delay
                    const cylinder = element.querySelector('.cylinder-img');
                    if (cylinder) {
                        setTimeout(() => {
                            cylinder.classList.add('animate');
                        }, 300); // 300ms delay for cylinder
                    }

                    // CHANGE 20: Animate content elements with staggered delays
                    const content = element.querySelector('.block-content');
                    if (content) {
                        setTimeout(() => {
                            content.classList.add('animate');
                        }, 500); // 500ms delay for content container

                        // CHANGE 21: Animate individual content elements with increasing delays
                        const headingSection = content.querySelector('.heading-section');
                        const dash = content.querySelector('.dash2');
                        const h2 = content.querySelector('h2');
                        const p = content.querySelector('p');
                        const link = content.querySelector('.read-link');

                        if (headingSection) {
                            setTimeout(() => headingSection.classList.add('animate'), 700);
                        }
                        if (dash) {
                            setTimeout(() => dash.classList.add('animate'), 800);
                        }
                        if (h2) {
                            setTimeout(() => h2.classList.add('animate'), 900);
                        }
                        if (p) {
                            setTimeout(() => p.classList.add('animate'), 1100);
                        }
                        if (link) {
                            setTimeout(() => link.classList.add('animate'), 1300);
                        }
                    }
                }

                // Stop observing after animation starts
                observer.unobserve(element);
            }
        });
    }, observerOptions);

    // CHANGE 22: Observe all blocks for scroll-triggered animations
    const blocks = document.querySelectorAll('.block, .reverse-block');
    blocks.forEach(block => {
        observer.observe(block);
    });

    // CHANGE 23: Add smooth scrolling behavior
    document.documentElement.style.scrollBehavior = 'smooth';
});

// CHANGE 24: Optional: Add scroll progress indicator (bonus feature)
window.addEventListener('scroll', function () {
    const section2 = document.getElementById('section2');
    const rect = section2.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Calculate progress through the section
    const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (windowHeight + rect.height)));

    // You can use this progress value for additional effects if needed
    // console.log('Section 2 progress:', progress);
});


// Section 3
// Intersection Observer for scroll-triggered animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add animate class to trigger animations
            entry.target.classList.add('animate');

            // For top block, animate children with stagger
            if (entry.target.classList.contains('sec3-top-block')) {
                setTimeout(() => {
                    const leftBlock = entry.target.querySelector('.left-block');
                    const rightBlock = entry.target.querySelector('.right-block');
                    const title = entry.target.querySelector('.left-block h1');
                    const button = entry.target.querySelector('.sec3-btn');

                    if (leftBlock) leftBlock.classList.add('animate');
                    if (rightBlock) rightBlock.classList.add('animate');

                    setTimeout(() => {
                        if (title) title.classList.add('animate');
                    }, 300);

                    setTimeout(() => {
                        if (button) button.classList.add('animate');
                    }, 600);
                }, 200);
            }

            // For card section, animate cards with stagger
            if (entry.target.classList.contains('card-img-section')) {
                const cards = entry.target.querySelectorAll('.img-container');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('animate');
                    }, index * 100);
                });
            }

            // Stop observing once animated
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animation targets
document.addEventListener('DOMContentLoaded', () => {
    const animationTargets = document.querySelectorAll('.sec3-top-block, .card-img-section');
    animationTargets.forEach(target => {
        observer.observe(target);
    });
});


// Section 4

// SCROLL ANIMATION: Intersection Observer for Section 4
document.addEventListener('DOMContentLoaded', function () {
    // Configuration for the intersection observer
    const observerOptions = {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before the element comes into full view
    };

    // Create intersection observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Add animate class when element comes into view
                entry.target.classList.add('animate');

                // For center cards, animate children elements as well
                if (entry.target.classList.contains('cent')) {
                    const childElements = entry.target.querySelectorAll('h1, h4, img');
                    childElements.forEach(child => {
                        child.classList.add('animate');
                    });
                }

                // For overlay, animate child elements
                if (entry.target.classList.contains('sec4-overlay')) {
                    const childElements = entry.target.querySelectorAll('h1, p, a');
                    childElements.forEach(child => {
                        child.classList.add('animate');
                    });
                }
            }
        });
    }, observerOptions);

    // Elements to observe for scroll animations
    const elementsToAnimate = [
        // Main section blocks
        document.querySelector('#section4 .upper-block'),
        document.querySelector('.sec4-head'),
        document.querySelector('.sec4-foot'),
        document.querySelector('.sec4-overlay'),

        // Center cards - observe each individually for staggered effect
        ...document.querySelectorAll('.cent')
    ];

    // Start observing elements
    elementsToAnimate.forEach(element => {
        if (element) {
            observer.observe(element);
        }
    });

    // Optional: Add a class to body when section 4 is in view for additional effects
    const section4Observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                document.body.classList.add('section4-in-view');
            } else {
                document.body.classList.remove('section4-in-view');
            }
        });
    }, { threshold: 0.3 });

    const section4 = document.querySelector('#section4');
    if (section4) {
        section4Observer.observe(section4);
    }
});

// SCROLL ANIMATION: Alternative method using scroll event (if Intersection Observer is not supported)
function initScrollAnimationFallback() {
    let animatedElements = [];

    function isElementInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    function checkAnimation() {
        const elements = document.querySelectorAll('#section4 .upper-block, .sec4-head, .cent, .sec4-foot, .sec4-overlay');

        elements.forEach((element, index) => {
            if (!animatedElements.includes(element) && isElementInViewport(element)) {
                element.classList.add('animate');
                animatedElements.push(element);
            }
        });
    }

    // Check if Intersection Observer is supported
    if (!window.IntersectionObserver) {
        window.addEventListener('scroll', checkAnimation);
        window.addEventListener('resize', checkAnimation);
        checkAnimation(); // Check on initial load
    }
}

// Initialize fallback if needed
initScrollAnimationFallback();


// Section 5

/* ===== MXGRAPH RESPONSIVE FUNCTIONALITY ===== */
// Force responsive behavior for mxGraph diagrams
function makeGraphResponsive() {
    const graphs = document.querySelectorAll('.mxgraph');
    graphs.forEach(graph => {
        // Use ResizeObserver to detect when container size changes
        const observer = new ResizeObserver(() => {
            // Force redraw when container size changes
            if (window.GraphViewer) {
                window.GraphViewer.processElements();
            }
        });
        observer.observe(graph);
    });
}

/* ===== SCROLL ANIMATION FUNCTIONALITY ===== */
// Intersection Observer for scroll animations
function initScrollAnimations() {
    // Create observer with custom options
    const observerOptions = {
        threshold: 0.1,          // Trigger when 10% of element is visible
        rootMargin: '0px 0px -50px 0px'  // Start animation 50px before element enters viewport
    };

    // Create the intersection observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add 'active' class to trigger animation
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll(
        '.fade-in-up, .fade-in-left, .fade-in-right, .scale-in'
    );

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

/* ===== WINDOW RESIZE HANDLING ===== */
// Handle window resize events for mxGraph
function handleWindowResize() {
    const graphs = document.querySelectorAll('.mxgraph');
    graphs.forEach(graph => {
        // Force width recalculation on resize
        graph.style.width = '100%';
        graph.style.maxWidth = '100%';
    });
}

/* ===== INITIALIZATION ===== */
// Initialize when page loads
window.addEventListener('load', () => {
    // Delay graph initialization to ensure proper loading
    setTimeout(() => {
        makeGraphResponsive();
    }, 1000);

    // Initialize scroll animations immediately
    initScrollAnimations();
});

// Handle window resize events
window.addEventListener('resize', handleWindowResize);

/* ===== PERFORMANCE OPTIMIZATION ===== */
// Debounce resize events to improve performance
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(handleWindowResize, 250);
});