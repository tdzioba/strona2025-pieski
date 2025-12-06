document.addEventListener('DOMContentLoaded', () => {
    
    // --- Obsługa menu mobilnego (Hamburger) ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Zmiana ikony hamburgera na 'X'
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // --- Animacja Scroll Reveal (Pojawianie się sekcji) ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150; // Odległość od dołu ekranu

        revealElements.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;

            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            } else {
                // Opcjonalnie: usuń klasę, jeśli chcesz, by animacja działała w obie strony
                // reveal.classList.remove('active'); 
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    
    // Wywołaj raz na starcie, by pokazać elementy widoczne od razu
    revealOnScroll();


    // --- Efekt Parallax dla ikon w Hero (opcjonalny "bajer") ---
    const heroSection = document.querySelector('.hero-section');
    const floatingIcons = document.querySelectorAll('.floating-icon');

    heroSection.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth - e.pageX * 2) / 100;
        const y = (window.innerHeight - e.pageY * 2) / 100;

        floatingIcons.forEach((icon, index) => {
            const speed = (index + 1) * 2;
            icon.style.transform = `translateX(${x * speed}px) translateY(${y * speed}px)`;
        });
    });
});