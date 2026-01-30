function nextSlide(slideNumber) {
    // Hide all slides
    const slides = document.querySelectorAll('.slide');
    slides.forEach(slide => {
        slide.classList.remove('active-slide');
        slide.style.display = 'none';
    });

    // Show target slide
    const targetSlide = document.getElementById('slide-' + slideNumber);
    if (targetSlide) {
        targetSlide.style.display = 'flex'; // Use flex to center if needed, or block
        // Small delay to allow display:flex to apply before adding class for animation
        setTimeout(() => {
            targetSlide.classList.add('active-slide');
        }, 10);

        // Scroll to top
        window.scrollTo(0, 0);
    }
}

function celebrate() {
    // Confetti explosion
    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInOut(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function () {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInOut(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInOut(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);

    // Show confirmation overlay
    const overlay = document.getElementById('confirmation-overlay');
    if (overlay) {
        overlay.classList.remove('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Envelope Interaction
    const envelopeBtn = document.getElementById('open-envelope-btn');
    if (envelopeBtn) {
        envelopeBtn.addEventListener('click', () => {
            const envelope = document.querySelector('.envelope');
            envelope.classList.add('open');

            // Wait for animation to finish then go to slide 2
            setTimeout(() => {
                nextSlide(2);
            }, 1500);
        });
    }
});
