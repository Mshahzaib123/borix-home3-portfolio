/**
 * ============================================================================
 * PROJECT CARDS STACKING ANIMATION
 * Purpose: Creates vertical stacking effect for portfolio project cards
 * Effect: Cards slide up from bottom and stack on top of each other
 * Desktop Only: On mobile/tablet, cards display normally in sequence
 * ============================================================================
 */

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

let portfolioTriggers = [];

/**
 * Creates a dummy/placeholder card for proper spacing
 * Purpose: Adds invisible card at end to prevent layout issues during animation
 * @param {number} index - Card index number
 * @returns {HTMLElement} Dummy card element
 */
function createDummyCard(index) {
    const dummyCard = document.createElement('div');
    dummyCard.className = `project-card portfolio-card-${index} w-full h-full opacity-0 invisible -z-10`;
    dummyCard.innerHTML = `
        <></>
    `;
    return dummyCard;
}

/**
 * Cleanup function: Removes all portfolio-related ScrollTriggers
 * Purpose: Prevents memory leaks and conflicts when re-initializing
 * Important: Only removes portfolio triggers, not other page animations
 */
function cleanupPortfolioTriggers() {
    // Only cleanup our tracked portfolio triggers
    portfolioTriggers.forEach(trigger => {
        if (trigger && typeof trigger.kill === 'function') {
            trigger.kill();
        }
    });
    portfolioTriggers = [];

    // Only clean up portfolio-specific ScrollTriggers, NOT all ScrollTriggers
    if (typeof ScrollTrigger !== 'undefined') {
        const allTriggers = ScrollTrigger.getAll();

        allTriggers.forEach(trigger => {
            if (trigger.vars && trigger.vars.id === "portfolio-cards") {
                trigger.kill();
            }
        });
    }
}

/**
 * ============================================================================
 * MAIN PORTFOLIO ANIMATION SETUP
 * Purpose: Creates stacking animation for portfolio cards on desktop
 * Effect: 
 * - Desktop (>993px): Cards pin to viewport and stack as you scroll
 * - Mobile/Tablet: Cards display normally without pinning
 * ============================================================================
 */
function setupPortfolioAnimation() {
    const portfolioContainer = document.querySelector('.portfolio-cards');
    if (!portfolioContainer) return;
    cleanupPortfolioTriggers();

    let existingCards = portfolioContainer.querySelectorAll('.project-card:not(.dummy-card)');
    
    const totalCards = existingCards.length;
    
    existingCards.forEach((card, index) => {
        if (!card.classList.contains(`portfolio-card-${index}`)) {
            card.classList.add(`portfolio-card-${index}`);
        }
    });

    /**
     * DESKTOP ONLY: Add dummy card to maintain proper spacing
     * Purpose: Prevents layout collapse at end of animation sequence
     */
    if (window.innerWidth > 993) {
        const dummyCard = createDummyCard(totalCards);
        dummyCard.classList.add('dummy-card');
        portfolioContainer.appendChild(dummyCard);
    }

    const finalCardCount = window.innerWidth > 993 ? totalCards + 1 : totalCards;
    const positions = Array(finalCardCount).fill({ top: 0, left: 0, right: 0, bottom: 0 });

    /**
     * DESKTOP ANIMATION (window width > 993px)
     * Effect: Pins entire section, cards slide up and stack on scroll
     */
    if (window.innerWidth > 993) {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".portfolio-cards",
                start: "top 0px",
                end: "+=1500%",
                scrub: 1,
                pin: true,
                pinSpacing: true,
                anticipatePin: 1,
                id: "portfolio-cards"
            },
        });

        portfolioTriggers.push(tl.scrollTrigger);

        /**
         * Animate each card to slide up and stack
         * Cards start at 100% (below viewport) and slide to 0% (original position)
         */
        positions.forEach((pos, index) => {
            let offset;
            if (index === positions.length - 1) {
                offset = "-=1";
            } else if (index === 0) {
                offset = "-=0";
            } else {
                offset = "+=1";
            }
            
            const duration = index === 0 ? 0.5 : 2;
            
            tl.fromTo(
                `.portfolio-card-${index}`,
                {
                    position: "absolute",
                    y: index === 0 ? "0%" : "100%",
                },
                {
                    ...pos,
                    position: "absolute",
                    y: "0%",
                    duration: duration,
                    ease: "power2.out",
                },
                offset
            );
        });

        // No need for refresh here - let other sections manage their own triggers
    } else {
        /**
         * MOBILE/TABLET (window width <= 993px)
         * Effect: No animation, cards display in normal document flow
         */
        const allCards = portfolioContainer.querySelectorAll('.project-card');
        allCards.forEach((card, index) => {
            if (index === 0) {
                card.style.position = 'relative';
                card.style.transform = 'translateY(0%)';
            } else {
                card.style.position = 'relative';
            }
        });
    }
}

/**
 * ============================================================================
 * INITIALIZATION AND CLEANUP
 * ============================================================================
 */
document.addEventListener('DOMContentLoaded', function() {
    /**
     * Delay portfolio animation setup by 500ms
     * Purpose: Ensures other section animations initialize first
     * This prevents conflicts and ensures smooth coordination
     */
    setTimeout(() => {
        setupPortfolioAnimation();
    }, 500);

    window.addEventListener('beforeunload', () => {
        cleanupPortfolioTriggers();
    });

    /**
     * Handle window resize
     * Purpose: Re-setup animation when switching between mobile/desktop
     * Debounced with 250ms delay to prevent excessive re-initialization
     */
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const dummyCards = document.querySelectorAll('.dummy-card');
            dummyCards.forEach(card => card.remove());
            
            setupPortfolioAnimation();
        }, 250);
    });
});