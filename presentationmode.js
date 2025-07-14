document.addEventListener('DOMContentLoaded', () => {
    const playButton = document.getElementById('play-button');
    const presentationControls = document.getElementById('presentation-controls');
    const slides = Array.from(document.querySelectorAll('.slide-container'));
    let currentSlide = 0;
    let activityTimeout;

    function isPresentationModeActive() {
        return document.documentElement.classList.contains('presentation-active');
    }

    // Show play button on mouse move, and hide it after a period of inactivity
    function showPlayButton() {
        // Don't show the button if the presentation is active
        if (isPresentationModeActive()) {
            return;
        }
        presentationControls.classList.add('visible');
        clearTimeout(activityTimeout);
        activityTimeout = setTimeout(() => {
            presentationControls.classList.remove('visible');
        }, 1000); // Hide after 1 second of inactivity
    }

    // Start presentation
    function startPresentation() {
        if (slides.length > 0) {
            enterPresentationMode();
        }
    }

    function enterPresentationMode() {
        document.documentElement.classList.add('presentation-active');
        slides.forEach((slide, index) => {
            slide.classList.add('presentation');
            if (index === currentSlide) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
        presentationControls.classList.remove('visible');
    }

    // Exit presentation
    function exitPresentationMode() {
        document.documentElement.classList.remove('presentation-active');
        slides.forEach(slide => {
            slide.classList.remove('presentation');
            slide.classList.remove('active');
        });
    }

    // Navigate slides
    function showSlide(index) {
        if (index >= slides.length || index < 0) {
            return; // Do nothing if we are at the beginning or end
        }

        slides[currentSlide].classList.remove('active');
        slides[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Event Listeners
    document.addEventListener('mousemove', showPlayButton, { passive: true });
    playButton.addEventListener('click', startPresentation);

    document.addEventListener('keydown', (e) => {
        if (isPresentationModeActive()) {
            if (e.key === 'ArrowRight') {
                nextSlide();
            } else if (e.key === 'ArrowLeft') {
                prevSlide();
            } else if (e.key === 'Escape') {
                exitPresentationMode();
            }
        }
    });
}); 