// Review Section Background Animation - Delayed to run after portfolio animation
document.addEventListener('DOMContentLoaded', function() {
    // Delay to run after portfolio animation setup (500ms) and general animations (600ms)
    setTimeout(() => {

        if (typeof ScrollTrigger === 'undefined') {
            console.warn('ScrollTrigger not available for review section');
            return;
        }

        const reviewSection = document.querySelector('#testimonial-sec');
        if (!reviewSection) {
            console.warn('Review section not found');
            return;
        }

        // Set up review section background and active class management
        // This runs independently of the main background animation system
        const reviewBgTrigger = ScrollTrigger.create({
            trigger: reviewSection,
            start: 'top 60%',  // React-like timing
            end: 'bottom 40%',
            onEnter: () => {
                document.body.style.backgroundColor = '#0A0A0A';
                reviewSection.classList.add('active-section');

                // Header theme is handled by Intersection Observer
            },
            onLeave: () => {
                document.body.style.backgroundColor = '#ffffff';
                reviewSection.classList.remove('active-section');

                // Header theme is handled by Intersection Observer
            },
            onEnterBack: () => {
                document.body.style.backgroundColor = '#0A0A0A';
                reviewSection.classList.add('active-section');

                // Header theme is handled by Intersection Observer
            },
            onLeaveBack: () => {
                document.body.style.backgroundColor = '#ffffff';
                reviewSection.classList.remove('active-section');

                // Header theme is handled by Intersection Observer
            },
        });

    }, 700); // Run after both portfolio (500ms) and general animations (600ms)
});