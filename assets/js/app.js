/**
 * ============================================================================
 * TIME DISPLAY FUNCTIONALITY
 * Purpose: Updates the current time display in real-time across all elements
 * ============================================================================
 */

/**
 * Updates all elements with data-time attribute to show current time
 * Format: HH:MM:SS with timezone abbreviation
 */
function updateTime() {
    const now = new Date();
    const options = { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit', 
        timeZoneName: 'short' 
    };
    const currentTime = new Intl.DateTimeFormat([], options).format(now);

    const timeDisplays = document.querySelectorAll('[data-time]');
    timeDisplays.forEach(element => {
        element.textContent = currentTime;
    });
}

updateTime();
setInterval(updateTime, 1000);

document.getElementById('current-year').textContent = new Date().getFullYear();



/**
 * ============================================================================
 * MARQUEE SLIDER CLASS
 * Purpose: Creates infinite horizontal scrolling marquee effect
 * Used for: Hero section, footer, and various decorative text animations
 * ============================================================================
 */
class MarqueeSlider {
    /**
     * Initialize marquee slider with custom options
     * @param {HTMLElement} container - The parent container element
     * @param {Object} options - Configuration options
     */
    constructor(container, options = {}) {
        if (!container) {
            console.warn('MarqueeSlider: Container element not found');
            return;
        }
        
        this.container = container;
        this.options = {
            speed: options.speed || 0.0006,
            text: options.text || 'MARQUEE TEXT',
            htmlContent: options.htmlContent || null, // NEW: HTML content option
            showIcons: options.showIcons || false,
            initialDirection: options.initialDirection || 1,
            itemCount: options.itemCount || 200,
            iconSize: options.iconSize || 128,
            ...options
        };
        
        this.firstText = null;
        this.slider = null;
        this.direction = this.options.initialDirection;
        this.xPercent = 0;
        
        this.svgIcon = `
            <svg xmlns="http://www.w3.org/2000/svg" width="${this.options.iconSize}" height="${this.options.iconSize}" fill="currentColor" viewBox="0 0 256 256" class="icon">
                <rect width="256" height="256" fill="none"></rect>
                <line x1="128" y1="40" x2="128" y2="216" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></line>
                <line x1="51.1" y1="84" x2="204.2" y2="172" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></line>
                <line x1="51.8" y1="172" x2="204.2" y2="84" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></line>
            </svg>
        `;
        
        this.init();
    }
    
    init() {
        this.setupElements();
        this.createItems();
        this.setupAnimation();
    }
    
    setupElements() {
        this.slider = this.container.querySelector('.marquee-slider');
        this.firstText = this.container.querySelector('.marquee-list');
        
        if (!this.slider || !this.firstText) {
            console.error('MarqueeSlider: Required elements (.marquee-slider or .marquee-list) not found');
            return;
        }
    }

    /**
     * Create marquee items (text or HTML content) with optional icons
     * Duplicates content multiple times for seamless infinite scroll
     */
    createItems() {
        const duplicatedData = Array.from({ length: this.options.itemCount }, () => ({
            text: this.options.text,
            htmlContent: this.options.htmlContent, // NEW: Pass HTML content
            showIcon: this.options.showIcons,
        }));
        
        this.firstText.innerHTML = '';
        
        duplicatedData.forEach((item, index) => {
            const li = document.createElement('li');
            li.className = 'marquee-item flex items-center gap-4';
            
            // NEW: Check if we have HTML content or regular text
            if (item.htmlContent) {
                // Create a wrapper div for HTML content
                const htmlWrapper = document.createElement('div');
                htmlWrapper.className = 'html-content-wrapper';
                htmlWrapper.innerHTML = item.htmlContent;
                li.appendChild(htmlWrapper);
            } else {
                // Regular text content
                const span = document.createElement('span');
                span.className = 'small font-bold uppercase';
                span.textContent = item.text;
                li.appendChild(span);
            }
            
            if (item.showIcon) {
                const iconWrapper = document.createElement('div');
                iconWrapper.className = 'icon-wrapper';
                iconWrapper.innerHTML = this.svgIcon;
                li.appendChild(iconWrapper);
            }
            
            this.firstText.appendChild(li);
        });
    }
    
    /**
     * Set up the animation loop and scroll direction control
     * Uses GSAP for smooth animation and ScrollTrigger for scroll-based direction change
     */
    setupAnimation() {
        gsap.registerPlugin(ScrollTrigger);
        
        /**
         * Main animation loop
         * Creates infinite horizontal scrolling by resetting position when it goes off-screen
         */
        const animate = () => {
            if (this.xPercent < -100) {
                this.xPercent = 0;
            } else if (this.xPercent > 0) {
                this.xPercent = -50;
            }
            
            gsap.set(this.firstText, { xPercent: this.xPercent });
            requestAnimationFrame(animate);
            this.xPercent += this.options.speed * this.direction;
        };
        
        /**
         * ScrollTrigger: Changes marquee direction based on scroll direction
         * Scrolling down = forward, scrolling up = reverse
         */
        ScrollTrigger.create({
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            repeat: -1,
            scrub: 0.5,
            onUpdate: (self) => {
                this.direction = self.direction === 1 ? this.options.initialDirection : -this.options.initialDirection;
                const iconWrappers = this.container.querySelectorAll('.icon-wrapper');
                iconWrappers.forEach(wrapper => {
                    if (self.direction === 1) {
                        wrapper.classList.add('rotate');
                    } else {
                        wrapper.classList.remove('rotate');
                    }
                });
            },
        });
        requestAnimationFrame(animate);
    }
}

/**
 * ============================================================================
 * MARQUEE INITIALIZATION
 * Purpose: Initialize all marquee instances on the page with custom settings
 * ============================================================================
 */
document.addEventListener('DOMContentLoaded', function () {
    // Hero section marquee (top of homepage)
    const heroMarquee = document.querySelector('.hero-marquee');
    if (heroMarquee) {
        new MarqueeSlider(heroMarquee, {
            text: 'Kai Archer — Web Designer',
            speed: 0.001,
            showIcons: false
        });
    }

    // About section marquee 1 (scrolls right)
    const aboutMarquee1 = document.querySelector('.about-marquee-1');
    if (aboutMarquee1) {
        new MarqueeSlider(aboutMarquee1, {
            text: 'About me',
            speed: 0.00040,
            showIcons: true,
        });
    }

    // About section marquee 2 (scrolls left - opposite direction)
    const aboutMarquee2 = document.querySelector('.about-marquee-2');
    if (aboutMarquee2) {
        new MarqueeSlider(aboutMarquee2, {
            text: 'About me',
            speed: 0.00040,
            showIcons: true,
            initialDirection: -1 // Opposite direction
        });
    }

    // About section mobile marquee
    const aboutMarqueeMobile = document.querySelector('.about-marquee-mobile');
    if (aboutMarqueeMobile) {
        new MarqueeSlider(aboutMarqueeMobile, {
            text: 'About me',
            speed: 0.0005,
            showIcons: true,
            initialDirection: 1
        });
    }

    // Services section marquee
    const servicesMarquee = document.querySelector('.services-marquee');
    if (servicesMarquee) {
        new MarqueeSlider(servicesMarquee, {
            text: 'Services',
            speed: 0.00040,
            showIcons: true,
            initialDirection: -1
        });
    }

    // CTA section marquee (before footer)
    const ctaMarquee = document.querySelector('.cta-marquee');
    if (ctaMarquee) {
        new MarqueeSlider(ctaMarquee, {
            text: 'Kai Archer — Web Designer',
            speed: 0.001,
            showIcons: false
        });
    }

    // Footer marquee
    const footerMarquee = document.querySelector('.footer-marquee');
    if (footerMarquee) {
        new MarqueeSlider(footerMarquee, {
            text: 'Kai Archer — Web Designer',
            speed: 0.001,
            showIcons: false
        });
    }

    // Work page header marquee
    const innerHeaderMarquee = document.querySelector('.inner-header-marquee');
    if (innerHeaderMarquee) {
        new MarqueeSlider(innerHeaderMarquee, {
            text: 'Work',
            speed: 0.001,
            showIcons: false
        });
    }

    // Blog page header marquee
    const innerHeaderBlogMarquee = document.querySelector('.inner-header-blog-marquee');
    if (innerHeaderBlogMarquee) {
        new MarqueeSlider(innerHeaderBlogMarquee, {
            text: 'Blog',
            speed: 0.001,
            showIcons: false
        });
    }

    // CTA marquee 2: Special marquee with HTML content (interactive button)
    const ctaMarquee2 = document.querySelector('.cta-marquee2');
    if (ctaMarquee2) {
        new MarqueeSlider(ctaMarquee2, {
            htmlContent: `
                <a 
                    href='/' 
                    class='theme-btn btn-large group hidden sm:flex flex-col items-center justify-center gap-1 lg:size-[180px] md:size-[150px] size-[130px] !rounded-full'
                >
                    <span class='font-bold md:text-[20px] text-[16px]'>Let's Collaborate</span>
                    <span class='relative size-6 md:size-8 flex items-center justify-center flex-col overflow-hidden'>
                        <i class='ph ph-arrow-up-right absolute text-white md:text-[32px] md:leading-8 text-[24px] leading-6 duration-500 translate-y-0 translate-x-0 group-hover:-translate-y-full group-hover:translate-x-full'></i>
                        <i class='ph ph-arrow-up-right absolute text-white md:text-[32px] md:leading-8 text-[24px] leading-6 duration-500 -translate-x-full translate-y-full group-hover:translate-y-0 group-hover:translate-x-0'></i>
                    </span>
                </a>
            `,
            speed: 0.008,
            showIcons: false,
            initialDirection: 1,
            itemCount: 50
        });
    }
});


/**
 * ============================================================================
 * HEADER THEME SYSTEM
 * Purpose: Manages header appearance (light/dark) based on section backgrounds
 * ============================================================================
 */

// DOM element references
const header = document.querySelector('header');
const logo = document.querySelector('header .logo');
const mobileBottomBar = document.querySelector('.mobile-bottom-bar');
const menuBtn = document.querySelector('.overlay-menu-btn');
const overlay = document.querySelector('.mobile-overlay');
const menuIcon = menuBtn.querySelector('.overlay-menu-btn i');
const navLinks = document.querySelectorAll('nav a, .small');
const jsHeader = document.getElementById('js-header');

let currentHeaderMode = 'light';
let observer = null;
let isMenuOpen = false;
let scrollTriggers = [];

// Logo image paths
const lightLogo = 'assets/img/logo-black.webp'; // Dark logo for light backgrounds
const darkLogo = 'assets/img/logo.webp'; // Light logo for dark backgrounds

/**
 * Background configuration for homepage
 * Defines section colors and when header should change theme
 */
const backgroundConfig = {
    colors: ['#ffffff', '#ffffff', '#ffffff', '#ffffff', '#0A0A0A', '#ffffff', '#ffffff'],
    sections: 'section, .section, [data-theme]',
    minWidth: 993
};

overlay.classList.add('-left-full');

/**
 * Determines default header theme based on current page
 * Homepage gets dark theme by default, other pages get light
 * @returns {string} 'dark' or 'light'
 */
function getDefaultHeaderTheme() {
    const currentPath = window.location.pathname;
    // Check if current page is homepage (various possible paths)
    if (currentPath === './' || 
        currentPath === '/' || 
        currentPath === '/index.html' || 
        currentPath.endsWith('/borix-html-3/') ||
        currentPath.endsWith('/borix-html-3') ||
        currentPath === '/borix-html-3/' ||
        currentPath === '/borix-html-3' ||
        currentPath === '/borix-html-3/index.html' ||
        (currentPath.match(/\/[^\/]+\/$/) && !currentPath.includes('.html'))) {
        return 'dark';
    }
    return 'light';
}

function initializeHeaderTheme() {
    const defaultTheme = getDefaultHeaderTheme();
    currentHeaderMode = defaultTheme;
    updateHeaderAppearance(defaultTheme, true);
}

/**
 * Detects background color of a section via data-theme attribute
 * @param {HTMLElement} element - Section element to check
 * @returns {string} 'dark' or 'light'
 */
function detectBackgroundColor(element) {
    if (!element) return getDefaultHeaderTheme();

    // Only check for data-theme attribute
    const dataTheme = element.getAttribute('data-theme');

    if (dataTheme === 'dark') {
        return 'dark';
    }
    if (dataTheme === 'light') {
        return 'light';
    }

    // If no data-theme attribute, use page default theme
    return getDefaultHeaderTheme();
}

/**
 * Updates header visual appearance based on theme mode
 * Changes logo, text colors, borders, and button styles
 * @param {string} mode - 'dark' or 'light'
 * @param {boolean} forceUpdate - Skip checks and force update
 */
function updateHeaderAppearance(mode, forceUpdate = false) {
    // FIRST CHECK: Don't change when menu is open (unless forced)
    if (isMenuOpen && !forceUpdate) return;
    
    // SECOND CHECK: Don't change if already in this mode (unless forced)
    if (currentHeaderMode === mode && !forceUpdate) return;
    
    currentHeaderMode = mode;

    const headerInner = header.querySelector('div');
    
    headerInner.style.transition = 'all 0.3s ease';
    
    if (mode === 'dark') {
        headerInner.classList.remove('border-black/25');
        headerInner.classList.add('border-white/25');
        
        if (logo) {
            logo.src = darkLogo;
        }
        
        navLinks.forEach(link => {
            link.classList.remove('text-black/75', 'hover:text-black');
            link.classList.add('text-white/75', 'hover:text-white');
        });
        
        const dropdownArrow = document.querySelector('.ph-caret-down');
        if (dropdownArrow) {
            dropdownArrow.classList.remove('text-black/75');
            dropdownArrow.classList.add('text-white/75');
        }
        
        menuBtn.classList.remove('bg-white');
        menuBtn.classList.add('bg-lightBg');
        menuIcon.classList.remove('text-black/75');
        menuIcon.classList.add('text-black/50');
        
    } else {
        headerInner.classList.remove('border-white/25');
        headerInner.classList.add('border-black/25');
        
        if (logo) {
            logo.src = lightLogo;
        }
        
        navLinks.forEach(link => {
            link.classList.remove('text-white/75', 'hover:text-white');
            link.classList.add('text-black/75', 'hover:text-black');
        });
        
        const dropdownArrow = document.querySelector('.ph-caret-down');
        if (dropdownArrow) {
            dropdownArrow.classList.remove('text-white/75');
            dropdownArrow.classList.add('text-black/75');
        }
        
        menuBtn.classList.remove('bg-lightBg');
        menuBtn.classList.add('bg-white');
        menuIcon.classList.remove('text-black/50');
        menuIcon.classList.add('text-black/75');
    }
}

/**
 * Cleanup function: Disconnects IntersectionObserver
 */
function cleanupObserver() {
    if (observer) {
        observer.disconnect();
        observer = null;
    }
}

/**
 * Cleanup function: Kills all ScrollTrigger instances
 */
function cleanupScrollTriggers() {
    if (typeof ScrollTrigger !== 'undefined') {
        scrollTriggers.forEach(trigger => trigger.kill());
        scrollTriggers = [];
    }
}

/**
 * ============================================================================
 * BACKGROUND ANIMATION SYSTEM (HOMEPAGE ONLY)
 * Purpose: Animates body background color as user scrolls through sections
 * Effect: Smooth color transitions between section background colors
 * ============================================================================
 */
function setupBackgroundAnimation() {
    const currentPath = window.location.pathname;
    // Check if current page is homepage
    const isHomepage = currentPath === './' || 
                       currentPath === '/' || 
                       currentPath === '/index.html' ||
                       currentPath.endsWith('/borix-html-3/') ||
                       currentPath.endsWith('/borix-html-3') ||
                       currentPath === '/borix-html-3/' ||
                       currentPath === '/borix-html-3/index.html' ||
                       (currentPath.match(/\/[^\/]+\/$/) && !currentPath.includes('.html'));
    
    if (!isHomepage) return;
    
    if (window.innerWidth < backgroundConfig.minWidth) return;
    
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.warn('GSAP or ScrollTrigger not available for background animation');
        return;
    }
    
    const sections = document.querySelectorAll(backgroundConfig.sections);
    const body = document.body;
    
    if (sections.length === 0) return;
    
    /**
     * Updates body background color based on section index
     * Also handles review section special styling
     * @param {number} index - Section index
     */
    const updateBackground = (index) => {
        const targetBgColor = backgroundConfig.colors[index] || '#ffffff';
        const sections = document.querySelectorAll(backgroundConfig.sections);
        const currentSection = sections[index];

        gsap.to(body, {
            backgroundColor: targetBgColor,
            duration: 0.6,
            ease: "power2.out"
        });

        // Handle review section styling (NOT header theme - that's handled by IntersectionObserver)
        const reviewSection = document.querySelector('#testimonial-sec, .review1-main, [class*="review"]');
        if (reviewSection) {
            if (currentSection === reviewSection) {
                reviewSection.classList.add('active-section');
            } else {
                reviewSection.classList.remove('active-section');
            }
        }
    };
    
    sections.forEach((section, index) => {
        const trigger = ScrollTrigger.create({
            trigger: section,
            start: 'top 50%',
            end: 'bottom 30%',
            onEnter: () => updateBackground(index),
            onEnterBack: () => updateBackground(index),
        });
        
        scrollTriggers.push(trigger);
    });
}

/**
 * ============================================================================
 * THEME DETECTION SYSTEM
 * Purpose: Detects which section is in view and updates header theme accordingly
 * Uses: IntersectionObserver for efficient viewport detection
 * ============================================================================
 */
function setupThemeDetection() {
    cleanupObserver();
    cleanupScrollTriggers();
    
    setupBackgroundAnimation();
    
    const sections = document.querySelectorAll(
        'section, .section, [data-theme], .hero, main > section, main > div'
    );
    
    if (sections.length === 0) {
        initializeHeaderTheme();
        return;
    }
    
    /**
     * IntersectionObserver Configuration
     * Purpose: Detect which section is most prominently in the viewport
     * This determines the header theme (light text on dark bg, or vice versa)
     */
    const observerOptions = {
        root: null,
        rootMargin: '-10% 0px -50% 0px',
        threshold: [0, 0.5, 1.0]
    };

    let lastDetectedTheme = null;
    let previousScrollY = window.scrollY;

    /**
     * IntersectionObserver Callback
     * Runs when sections enter/exit viewport
     * Determines which section should control header theme
     */
    observer = new IntersectionObserver((entries) => {
        if (isMenuOpen) return;

        const currentScrollY = window.scrollY;
        const scrollingDown = currentScrollY > previousScrollY;
        previousScrollY = currentScrollY;

        let bestSection = null;
        let bestScore = 0;
        const headerHeight = 100; // Approximate header height

        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const rect = entry.boundingClientRect;
                
                // Calculate how much of the section is visible in the viewport
                const visibleTop = Math.max(0, rect.top);
                const visibleBottom = Math.min(window.innerHeight, rect.bottom);
                const visibleHeight = visibleBottom - visibleTop;
                const totalHeight = rect.height;
                const visibilityRatio = visibleHeight / totalHeight;

                // Base score on intersection ratio
                let score = entry.intersectionRatio;

                // Strong boost for sections covering the header area
                if (rect.top <= headerHeight && rect.bottom > headerHeight) {
                    score += 2.0;
                }

                // Boost for sections with data-theme attributes
                if (entry.target.hasAttribute('data-theme')) {
                    score += 1.0;
                }

                // Consider how much of the section is actually visible
                score += visibilityRatio * 0.5;

                // Direction-based adjustments
                if (scrollingDown) {
                    // When scrolling down, prioritize sections that just entered from top
                    if (rect.top < headerHeight && rect.top >= -50) {
                        score += 0.5;
                    }
                } else {
                    // When scrolling up, prioritize sections higher up
                    if (rect.top >= 0 && rect.top < headerHeight) {
                        score += 0.5;
                    }
                }

                if (score > bestScore) {
                    bestScore = score;
                    bestSection = entry.target;
                }
            }
        });

        if (bestSection) {
            const detectedMode = detectBackgroundColor(bestSection);

            // Only update if theme actually changed to prevent flickering
            if (detectedMode !== lastDetectedTheme) {
                lastDetectedTheme = detectedMode;

                updateHeaderAppearance(detectedMode);
            }
        } else if (lastDetectedTheme === null) {
            const defaultTheme = getDefaultHeaderTheme();
            lastDetectedTheme = defaultTheme;
            updateHeaderAppearance(defaultTheme);
        }
    }, observerOptions);

    sections.forEach((section) => {
        if (section) observer.observe(section);
    });
    
    setTimeout(() => {
        initializeHeaderTheme();
    }, 100);
}

/**
 * ============================================================================
 * MOBILE MENU TOGGLE
 * Purpose: Opens/closes mobile overlay menu
 * Effect: Slides menu in from left, changes header to dark theme
 * ============================================================================
 */
function toggleMenu() {
    const isHidden = overlay.classList.contains('-left-full');
    
    if (isHidden) {
        isMenuOpen = true;
        
        // Force header to be visible
        if (jsHeader) {
            jsHeader.classList.remove('header-hide');
            isHeaderVisible = true; // Update the flag
        }

        header.classList.add('bg-black', 'active');
        mobileBottomBar.classList.add('bg-black');
        mobileBottomBar.classList.remove('bg-white/60');
        overlay.classList.remove('-left-full');
        overlay.classList.add('left-0');
        menuIcon.className = 'ph ph-x text-[24px] text-white/50';
        menuBtn.classList.add('bg-[#2F2F2F]', 'overlay-active');
        menuBtn.classList.remove('bg-lightBg');

        if (logo) {
            logo.src = darkLogo;
        }
    } else {
        header.classList.remove('bg-black', 'active');
        mobileBottomBar.classList.remove('bg-black');
        mobileBottomBar.classList.add('bg-white/60');
        overlay.classList.remove('left-0');
        overlay.classList.add('-left-full');
        menuIcon.className = 'ph ph-list text-[24px] text-black/50';
        menuBtn.classList.remove('bg-[#2F2F2F]', 'overlay-active');
        menuBtn.classList.add('bg-lightBg');

        setTimeout(() => {
            isMenuOpen = false;
            updateHeaderAppearance(currentHeaderMode, true);
        }, 50);
    }
}

/**
 * Initialize header system
 * Sets up theme detection and background animations
 */
function initializeHeader() {
    cleanupObserver();
    cleanupScrollTriggers();
    
    isMenuOpen = false;
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(setupThemeDetection, 50);
        });
    } else {
        setTimeout(setupThemeDetection, 50);
    }
}

window.addEventListener('resize', () => {
    setTimeout(() => {
        initializeHeader();
    }, 100);
});

menuBtn.addEventListener('click', toggleMenu);
overlay.addEventListener('click', function(e) {
    if (e.target === overlay) {
        toggleMenu();
    }
});

window.addEventListener('popstate', function() {
    initializeHeader();
});

document.addEventListener('visibilitychange', function() {
    if (!document.hidden && !isMenuOpen) {
        setTimeout(() => {
            updateHeaderAppearance(currentHeaderMode, true);
        }, 100);
    }
});

initializeHeader();


/**
 * ============================================================================
 * SMOOTH SCROLLING WITH LENIS
 * Purpose: Provides smooth, natural scrolling behavior
 * Integration: Syncs with GSAP ScrollTrigger for smooth animations
 * ============================================================================
 */
const lenis = new Lenis();
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);


/**
 * ============================================================================
 * TESTIMONIAL SLIDER
 * Purpose: Auto-playing review/testimonial carousel with progress bars
 * Library: Swiper.js
 * ============================================================================
 */
var swiper = new Swiper(".reviewSlider", {
    speed: 2000,
    spaceBetween: 24,
    slidesPerView: 1,
    loop: true,
    autoplay: {
        delay: 8000,
        disableOnInteraction: false,
    },
    pagination: {
        clickable: true,
        el: ".swiper-pagination",
    },
    on: {
        slideChangeTransitionStart: function () {
            const bars = document.querySelectorAll(".review-progress");
            bars.forEach((bar) => {
                bar.style.animation = "none";
                bar.offsetHeight;
                bar.style.animation = "";
                bar.style.animation = "progressBar 7.8s linear forwards";
            });
        },
    },
});


/**
 * ============================================================================
 * HEADER AUTO-HIDE ON SCROLL
 * Purpose: Hides header when scrolling down, shows when scrolling up
 * Effect: Saves screen space, appears when needed
 * ============================================================================
 */
let isHeaderVisible = true;
let lastScrollTop = 0;

/**
 * Handles header hide/show based on scroll direction
 * Runs on every scroll event
 */
function handleHeaderScroll() {
    if (isMenuOpen) return;  // This is correct - prevents hiding when menu is open
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 50) {
        if (isHeaderVisible) {
            jsHeader.classList.add('header-hide');
            isHeaderVisible = false;
        }
    } else {
        if (!isHeaderVisible) {
            jsHeader.classList.remove('header-hide');
            isHeaderVisible = true;
        }
    }
    
    lastScrollTop = scrollTop;
}

window.addEventListener('scroll', handleHeaderScroll);