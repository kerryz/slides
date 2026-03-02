// Generate page numbers for all slides
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.slide-container').forEach((slide, i) => {
        const el = document.createElement('div');
        el.className = 'page-number';
        el.textContent = i + 1;
        // Ensure absolute positioning and right-side placement inline to avoid flexbox issues
        el.style.position = 'absolute';
        el.style.bottom = '20px';
        el.style.right = '30px';
        // Change color to white for Title and Chapter slides
        if (slide.querySelector('.title-container') || slide.querySelector('.chapter-container')) {
            el.style.color = 'white';
        }
        slide.appendChild(el);
    });
});
