document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.querySelector('.hamburger');
    const sections = document.querySelectorAll('section');

    // --- 1. Navbar style change on scroll ---
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    // --- 2. Hamburger menu toggle ---
    const toggleHamburger = () => {
        hamburger.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    };
    
    // --- 3. Close mobile menu when a link is clicked ---
    const closeMenu = () => {
        if (hamburger.classList.contains('active')) {
            hamburger.classList.remove('active');
            navLinksContainer.classList.remove('active');
        }
    };

    // --- 4. Active link highlighting on scroll ---
    const highlightActiveLink = () => {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // Add a 75px offset to account for the fixed navbar height
            if (pageYOffset >= sectionTop - 75) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === currentSection) {
                link.classList.add('active');
            }
        });
    };
    
    // --- Add Event Listeners ---
    window.addEventListener('scroll', () => {
        handleScroll();
        highlightActiveLink();
    });
    
    hamburger.addEventListener('click', toggleHamburger);
    navLinks.forEach(link => link.addEventListener('click', closeMenu));

    // --- Initial call to set active link on page load ---
    highlightActiveLink();
});
