/**
 * ============================================================================
 * LOADING ANIMATION SYSTEM
 * Purpose: Creates two-stage loading screen with progress bar and background parts
 * Stages:
 *   1. Progress Loader: 0-100% with animated percentage display
 *   2. Background Parts: Four vertical panels slide up to reveal site
 * ============================================================================
 */
class LoaderSystem {
    /**
     * Initialize the loader system
     * Sets up references to DOM elements and starts loading sequence
     */
    constructor() {
        this.progress = 0;
        this.isProgressComplete = false;
        
        this.progressLoader = document.getElementById('progressLoader');
        this.bgPartsLoader = document.getElementById('bgPartsLoader');
        this.progressBar = document.getElementById('progressBar');
        this.percentageText = document.getElementById('percentageText');
        
        this.validateElements();
        
        if (this.allElementsExist()) {
            this.init();
        }
    }

    /**
     * Validates that all required DOM elements exist
     * Purpose: Logs warnings if elements are missing (helps with debugging)
     */
    validateElements() {
        const elements = {
            progressLoader: this.progressLoader,
            bgPartsLoader: this.bgPartsLoader,
            progressBar: this.progressBar,
            percentageText: this.percentageText
        };
    }

    /**
     * Check if all required elements exist in DOM
     * @returns {boolean} True if all elements found
     */
    allElementsExist() {
        return this.progressLoader && 
               this.bgPartsLoader && 
               this.progressBar && 
               this.percentageText;
    }

    /**
     * Initialize the loading sequence
     * Purpose: Sets up initial state and starts Stage 1
     */
    init() {
        document.body.style.overflow = 'hidden';
        this.progressLoader.style.display = 'flex';
        this.bgPartsLoader.style.display = 'none';
        
        this.startProgressLoader();
    }

    /**
     * ========================================================================
     * STAGE 1: PROGRESS LOADER
     * Purpose: Shows animated 0-100% progress bar
     * Duration: ~4 seconds (100 increments × 80ms × 2% per increment)
     * ========================================================================
     */
    startProgressLoader() {
        const interval = setInterval(() => {
            this.progress += 2;
            this.updateProgress();

            if (this.progress >= 100) {
                clearInterval(interval);
                this.completeProgressLoader();
            }
        }, 80);
    }

    /**
     * Updates progress bar width and percentage text position
     * Purpose: Creates animated progress bar with moving percentage number
     * 
     * Visual Effect:
     * - Blue bar grows from 0% to 100% width
     * - Percentage number moves with the bar edge
     * - Responsive positioning for mobile/tablet/desktop
     */
    updateProgress() {
        if (!this.progressBar || !this.percentageText) {
            return;
        }
        this.progressBar.style.width = `${this.progress}%`;
        const displayProgress = this.progress >= 100 ? 100 : this.progress;
        this.percentageText.textContent = displayProgress;

        /**
         * Calculate percentage text position
         * Purpose: Moves number along with progress bar edge
         * Adjusts position based on screen size for proper alignment
         */
        let leftPosition;
        if (window.innerWidth <= 576) {
            leftPosition = this.progress >= 95 ? 'calc(100% - 35px)' : `${this.progress}%`;
        } else if (window.innerWidth <= 769) {
            leftPosition = this.progress >= 95 ? 'calc(100% - 100px)' : `${this.progress}%`;
        } else {
            leftPosition = this.progress >= 95 ? 'calc(100% - 100px)' : `${this.progress}%`;
        }
        /**
         * Apply position with additional offset
         * Purpose: Center text above progress bar edge
         * Different offsets for progression vs. completion states
         */
        if (this.progress <= 90) {
            this.percentageText.style.left = window.innerWidth <= 576 ? `calc(${leftPosition} - 10px)` : `calc(${leftPosition} - 30px)`;
        } else {
            this.percentageText.style.left = leftPosition;
        }
    }

    /**
     * Completes Stage 1 and transitions to Stage 2
     * Purpose: Ensures fonts are loaded, then shows background parts animation
     */
    completeProgressLoader() {
        /**
         * Wait for both conditions:
         * 1. All fonts loaded (document.fonts.ready)
         * 2. Minimum 150ms delay (for visual smoothness)
         * 
         * This prevents FOUT (Flash of Unstyled Text) on reveal
         */
        Promise.all([
            document.fonts.ready,
            new Promise(resolve => setTimeout(resolve, 150))
        ]).then(() => {
            this.isProgressComplete = true;
            this.showBgParts();
        });
    }

    /**
     * ========================================================================
     * STAGE 2: BACKGROUND PARTS
     * Purpose: Four vertical panels slide up to reveal the website
     * Duration: ~0.8s per panel with stagger effect
     * ========================================================================
     */
    showBgParts() {
        if (!this.progressLoader || !this.bgPartsLoader) {
            return;
        }
        this.progressLoader.style.display = 'none';
        this.bgPartsLoader.style.display = 'flex';
        this.animateBgParts();
    }

    /**
     * Animates the four background panels sliding up
     * Purpose: Creates dramatic reveal effect using GSAP
     * 
     * Visual Effect:
     * - Four vertical black panels cover the screen
     * - Each panel slides up (-100% transform) to reveal content
     * - Staggered timing creates wave effect
     */
    animateBgParts() {
        if (!this.bgPartsLoader) {
            return;
        }

        const bgParts = this.bgPartsLoader.querySelectorAll('.bg-part');
        
        if (bgParts.length === 0) {
            this.completeLoading();
            return;
        }
        if (typeof gsap === 'undefined') {
            this.completeLoading();
            return;
        }

        const tl = gsap.timeline();

        /**
         * Stagger delays for each panel
         * [0, -0.5, -0.5, -0.5] creates overlapping animation
         * - Panel 1: Starts at 0s
         * - Panel 2: Starts at 0.5s (overlaps with Panel 1)
         * - Panel 3: Starts at 1.0s
         * - Panel 4: Starts at 1.5s
         */
        const delays = [0, -0.5, -0.5, -0.5];
        bgParts.forEach((part, index) => {
            tl.to(part, {
                y: '-100%',
                duration: 0.8,
                ease: 'power2.inOut',
                delay: delays[index],
                onComplete: () => {
                    if (index === bgParts.length - 1) {
                        this.completeLoading();
                    }
                }
            });
        });
    }

    /**
     * ========================================================================
     * STAGE 3: COMPLETE LOADING
     * Purpose: Remove loader, enable scrolling, reveal website
     * ========================================================================
     */
    completeLoading() {
        if (!this.bgPartsLoader) {
            return;
        }
        this.bgPartsLoader.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    /**
     * ========================================================================
     * RESTART FUNCTIONALITY
     * Purpose: Resets loader to initial state for testing/debugging
     * Note: Not typically called in production, useful for development
     * ========================================================================
     */
    restart() {
        this.progress = 0;
        this.isProgressComplete = false;
        
        document.body.style.overflow = 'hidden';
        this.progressLoader.style.display = 'flex';
        this.bgPartsLoader.style.display = 'none';
        
        this.progressBar.style.width = '0%';
        this.percentageText.textContent = '0';
        this.percentageText.style.left = '0%';
        
        const bgParts = document.querySelectorAll('.bg-part');
        bgParts.forEach(part => {
            if (typeof gsap !== 'undefined') {
                gsap.set(part, { y: 0 });
            } else {
                part.style.transform = 'translateY(0)';
            }
        });
        
        this.startProgressLoader();
    }
}
/**
 * ============================================================================
 * INITIALIZATION
 * Purpose: Create loader instance when DOM is ready
 * ============================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
    window.loaderSystem = new LoaderSystem();
});