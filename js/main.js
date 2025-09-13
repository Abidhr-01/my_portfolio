document.addEventListener('DOMContentLoaded', function() {

    // --- Smooth scroll for navigation links ---
    // (Handled by CSS 'scroll-behavior: smooth;', this is for fallback if needed or more complex logic)

    // --- Intersection Observer for fade-in animations ---
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.2, // Trigger when 20% of the item is visible
        rootMargin: "0px 0px -50px 0px" // Start animating a little before it's fully in view
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

});

// --- Active Link Highlighting on Scroll ---
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('header nav ul li a');

const observerOptions = {
    root: null, // observes intersections relative to the viewport
    rootMargin: '-80px 0px -40% 0px', 
    threshold: 0
};

const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Remove 'active' class from all links
            navLinks.forEach(link => {
                link.classList.remove('active');
            });

            // Find the link that corresponds to the visible section
            const id = entry.target.getAttribute('id');
            const activeLink = document.querySelector(`header nav ul li a[href="#${id}"]`);
            
            // Add 'active' class to the correct link
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}, observerOptions);

// Observe each section
sections.forEach(section => {
    sectionObserver.observe(section);
});