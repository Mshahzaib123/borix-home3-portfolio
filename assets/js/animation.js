// Register GSAP ScrollTrigger plugin for scroll-based animations
gsap.registerPlugin(ScrollTrigger);

/**
 * UTILITY FUNCTION: Wrap Characters
 * Purpose: Splits text into individual characters and words for character-by-character animations
 * Used by: animateText() function for text reveal animations
 * 
 * @param {string} text - The text content to wrap
 * @returns {string} HTML string with wrapped characters and words
 */
function wrapCharacters(text) {
  return text
    .split(' ')
    .map((word) => {
      const wordWrapped = word
        .split('')
        .map((char) => `<span class="char font-fontBold opacity-0" style="display:inline-block;">${char}</span>`)
        .join('');
      return `<span class="word overflow-hidden" style="display:inline-block;">${wordWrapped}</span>`;
    })
    .join('<span style="display:inline-block;">&nbsp;</span>');
}

/**
 * CORE ANIMATION FUNCTION: Animate Text
 * Purpose: Creates character-by-character reveal animation for headings
 * Effect: Characters slide up from below with staggered timing
 * 
 * @param {HTMLElement} el - The element containing text to animate
 */
function animateText(el) {
  el.innerHTML = wrapCharacters(el.textContent);

  const duration = parseFloat(el.getAttribute('data-duration')) || 0.7; // Animation speed
  const delay = parseFloat(el.getAttribute('data-delay')) || 0; // Initial delay before animation starts
  const scrollStart = el.getAttribute('data-scroll-start') || "top 80%"; // When to trigger (viewport position)

  // Animate each character with GSAP
  gsap.fromTo(
    el.querySelectorAll(".char"),
    { y: 100, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: duration,
      delay: delay,
      stagger: 0.04,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: scrollStart,
        toggleActions: "restart none none reverse",
      },
    }
  );
}
/**
 * MAIN INITIALIZATION
 * Purpose: Set up all animations after DOM loads and portfolio animation completes
 * Delay: 600ms to ensure portfolio cards animation runs first (defined in project-cards-animation.js)
 */
document.addEventListener("DOMContentLoaded", () => {
  // Delay general animations to run after portfolio animation setup
  setTimeout(() => {
    /**
     * ANIMATION TYPE 1: Overlay Slide
     * Purpose: Creates a wipe/reveal effect by sliding an overlay across
     * Used for: Hero section image reveals, loader transitions
     * Effect: Overlay slides from left (0%) to right (100%)
     */
    document.querySelectorAll("[data-animate='overlay']").forEach((el) => {
      const duration = parseFloat(el.getAttribute('data-duration')) || 2; // Animation speed
      const delay = parseFloat(el.getAttribute('data-delay')) || 1.3; // Initial delay before animation starts

      gsap.fromTo(
        el,
        { x: "0%" },
        {
          x: "100%",
          duration: duration,
          ease: "power2.out",
          delay: delay,
        }
      );
    });
    /**
     * ANIMATION TYPE 2: Content Fade Up
     * Purpose: Fades in content while sliding up from below
     * Used for: Initial page load animations on hero section
     * Effect: Content slides up from 120% position to 0% while fading in
     */
    document.querySelectorAll("[data-animate='content']").forEach((el) => {
      const duration = parseFloat(el.getAttribute('data-duration')) || 1; // Animation speed
      const delay = parseFloat(el.getAttribute('data-delay')) || 2; // Initial delay before animation starts

      gsap.fromTo(
        el,
        { y: "120%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: duration,
          delay: delay,
          ease: "power1.inOut",
        }
      );
    });

    /**
     * ANIMATION TYPE 3: Down Animation (Slide from Top)
     * Purpose: Elements slide down from above viewport on scroll
     * Used for: Section content that enters from top
     * Effect: Slides from negative Y position to original position
     * Trigger: Scroll-based with ScrollTrigger
     */
    document.querySelectorAll("[data-animate='down']").forEach((el) => {
      const duration = parseFloat(el.getAttribute('data-duration')) || 1; // Animation speed
      const delay = parseFloat(el.getAttribute('data-delay')) || 0; // Initial delay before animation starts
      const upFrom = parseFloat(el.getAttribute('data-down-from')) || "-100%";
      const scrollStart = el.getAttribute('data-scroll-start') || "top 90%"; // When to trigger (viewport position)

      gsap.fromTo(
        el,
        { y: upFrom, opacity: 0 },
        {
          y: "0",
          opacity: 1,
          duration: duration,
          delay: delay,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: el,
            start: scrollStart,
            toggleActions: "restart none none reverse",
          },
        }
      );
    });

    /**
     * ANIMATION TYPE 4: Up Animation (Slide from Bottom)
     * Purpose: Elements slide up from below viewport on scroll
     * Used for: Most common scroll-triggered content animations
     * Effect: Slides from positive Y position to original position
     * Trigger: Scroll-based with ScrollTrigger
     */
    document.querySelectorAll("[data-animate='up']").forEach((el) => {
      const duration = parseFloat(el.getAttribute('data-duration')) || 1; // Animation speed
      const delay = parseFloat(el.getAttribute('data-delay')) || 0; // Initial delay before animation starts
      const upFrom = parseFloat(el.getAttribute('data-up-from')) || 120;
      const scrollStart = el.getAttribute('data-scroll-start') || "top 90%"; // When to trigger (viewport position)

      gsap.fromTo(
        el,
        { y: upFrom, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: duration,
          delay: delay,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: el,
            start: scrollStart,
            toggleActions: "restart none none reverse",
          },
        }
      );
    });

    /**
     * ANIMATION TYPE 5: Scale Animation
     * Purpose: Elements scale up while fading in on scroll
     * Used for: Cards, images, and content blocks that need emphasis
     * Effect: Scales from 90% to 100% with slight upward movement
     * Trigger: Scroll-based with ScrollTrigger
     */
    document.querySelectorAll("[data-animate='scale']").forEach((el) => {
      const duration = parseFloat(el.getAttribute('data-duration')) || 1; // Animation speed
      const delay = parseFloat(el.getAttribute('data-delay')) || 0; // Initial delay before animation starts
      const scrollStart = el.getAttribute('data-scroll-start') || "top 80%"; // When to trigger (viewport position)

      gsap.fromTo(
        el,
        { y: 10, scale: 0.9, opacity: 0, },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: duration,
          delay: delay,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: el,
            start: scrollStart,
            end: 'bottom 20%',
            toggleActions: "restart none none reverse",
          },
        }
      );
    });

    /**
     * ANIMATION TYPE 6: Zoom Animation
     * Purpose: Creates a zoom-in effect (opposite of scale-up)
     * Used for: Images that need a subtle parallax/zoom effect
     * Effect: Scales from 110% (zoomed in) to 100% while fading in
     * Trigger: Scroll-based with ScrollTrigger
     */
    document.querySelectorAll("[data-animate='zoom']").forEach((el) => {
      const duration = parseFloat(el.getAttribute('data-duration')) || 1; // Animation speed
      const delay = parseFloat(el.getAttribute('data-delay')) || 0; // Initial delay before animation starts
      const scrollStart = el.getAttribute('data-scroll-start') || "top 80%"; // When to trigger (viewport position)

      gsap.fromTo(
        el,
        { opacity: 0.5, scale: 1.1, },
        {
          scale: 1,
          opacity: 1,
          duration: duration,
          delay: delay,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: el,
            start: scrollStart,
            end: 'bottom 20%',
            toggleActions: "restart none none reverse",
          },
        }
      );
    });

    /**
     * ANIMATION TYPE 7: Color Change Animation
     * Purpose: Changes text color character-by-character on scroll
     * Used for: About section paragraph with gradual color reveal
     * Effect: Each character changes from one color to target color with stagger
     * Trigger: Scroll-based with scrub (tied to scroll position)
     */
    document.querySelectorAll('[data-animate="color-change"]').forEach(element => {
      const text = element.textContent;
      element.innerHTML = wrapCharacters(text);
      
      const chars = element.querySelectorAll('.char');
      const duration = parseFloat(element.getAttribute('data-duration')) || 5; // Animation speed
      const charDelay = parseFloat(element.getAttribute('data-char-delay')) || 0.4; // Initial delay before animation starts
      const scrollStart = element.getAttribute('data-scroll-start') || 'top 65%'; // When to trigger (viewport position)
      const scrollEnd = element.getAttribute('data-scroll-end') || 'bottom 65%'; // When to End (viewport position)
      const targetColor = element.getAttribute('data-target-color') || '#0A0A0A';
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: element,
          start: scrollStart,
          end: scrollEnd,
          scrub: true,
        }
      });

      chars.forEach((char, index) => {
        tl.to(char, {
          color: targetColor,
          duration: duration,
          delay: index * charDelay
        }, 0);
      });
    });

    /**
     * ANIMATION TYPE 8: Opacity Animation
     * Purpose: Simple fade-in animation on scroll
     * Used for: Elements that only need opacity change without movement
     * Effect: Fades from 0 to specified opacity value
     * Trigger: Scroll-based with ScrollTrigger
     */
    document.querySelectorAll("[data-animate='opacity']").forEach((el) => {
      const duration = parseFloat(el.getAttribute('data-duration')) || 1; // Animation speed
      const delay = parseFloat(el.getAttribute('data-delay')) || 0; // Initial delay before animation starts
      const opacityTo = parseFloat(el.getAttribute('data-opacity-to')) || 1; // Target opacity
      const scrollStart = el.getAttribute('data-scroll-start') || "top 90%"; // When to trigger (viewport position)

      gsap.fromTo(
        el,
        { opacity: 0 },
        {
          opacity: opacityTo,
          duration: duration,
          delay: delay,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: el,
            start: scrollStart,
            toggleActions: "restart none none reverse",
          },
        }
      );
    });

    /**
     * ANIMATION TYPE 9: Heading1 Animation
     * Purpose: Character-by-character text reveal for main headings
     * Used for: H1 and H2 elements with data-animate="heading1"
     * Effect: Characters slide up and fade in with stagger
     * Implementation: Uses animateText() function defined above
     */
    document.querySelectorAll("[data-animate='heading1']").forEach((el) => {
      animateText(el);
    });
    
    /**
     * ANIMATION TYPE 10: Heading2 Animation
     * Purpose: Same as Heading1, just a different data attribute for flexibility
     * Used for: Alternative heading animations
     * Effect: Identical to heading1 animation
     */
    document.querySelectorAll("[data-animate='heading2']").forEach((el) =>
      animateText(el)
    );
  }, 600); // Run after portfolio animation (500ms) completes
});