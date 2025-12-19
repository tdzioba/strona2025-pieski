document.addEventListener('DOMContentLoaded', () => {
    
    // --- Obsługa menu mobilnego (Hamburger) ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) { // Sprawdzenie czy element istnieje (dla bezpieczeństwa)
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }


    // --- Animacja Scroll Reveal (Pojawianie się sekcji) ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Wywołaj na starcie


    // --- Efekt Parallax dla ikon w Hero (tylko na stronie głównej) ---
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        const floatingIcons = document.querySelectorAll('.floating-icon');
        heroSection.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth - e.pageX * 2) / 100;
            const y = (window.innerHeight - e.pageY * 2) / 100;
            floatingIcons.forEach((icon, index) => {
                const speed = (index + 1) * 2;
                icon.style.transform = `translateX(${x * speed}px) translateY(${y * speed}px)`;
            });
        });
    }


    // ==========================================
    // --- OBSŁUGA MODALA (Dla strony psy.html) ---
    // ==========================================
    const modalOverlay = document.getElementById('dogModal');
    
    // Jeśli na stronie jest modal, uruchom jego logikę
    if (modalOverlay) {
        const closeModalBtn = document.getElementById('closeModalBtn');
        const openModalBtns = document.querySelectorAll('.open-modal-btn');

        // Elementy wewnątrz modala do uzupełnienia
        const modalImg = document.getElementById('modalImg');
        const modalName = document.getElementById('modalName');
        const modalInfo = document.getElementById('modalInfo');
        const modalDesc = document.getElementById('modalDesc');

        // Funkcja otwierająca modal i uzupełniająca dane
        const openModal = (e) => {
            e.preventDefault(); // Zapobiega przeładowaniu jeśli to by był link
            const btn = e.currentTarget;

            // Pobierz dane z atrybutów data- klikniętego przycisku
            const name = btn.getAttribute('data-name');
            const info = btn.getAttribute('data-info');
            const desc = btn.getAttribute('data-desc');
            const imgSrc = btn.getAttribute('data-img');

            // Wstaw dane do modala
            modalName.textContent = name;
            modalInfo.textContent = info;
            modalDesc.textContent = desc;
            modalImg.src = imgSrc;
            modalImg.alt = name;

            // Pokaż modal
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Zablokuj scrollowanie strony pod modalem
        };

        // Funkcja zamykająca modal
        const closeModal = () => {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = 'auto'; // Odblokuj scrollowanie
        };

        // Przypisz nasłuchiwacze
        openModalBtns.forEach(btn => btn.addEventListener('click', openModal));
        closeModalBtn.addEventListener('click', closeModal);
        
        // Zamknij modal klikając w tło (overlay)
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });

        // Zamknij modal klawiszem ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
                closeModal();
            }
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Menu Mobilne ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }

    // --- Animacja Liczników (Bajer) ---
    const stats = document.querySelectorAll('.stat-number');
    let animated = false;

    const animateCount = () => {
        stats.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const count = +stat.innerText;
            const speed = target / 100;

            if (count < target) {
                stat.innerText = Math.ceil(count + speed);
                setTimeout(animateCount, 20);
            } else {
                stat.innerText = target;
            }
        });
    };

    // --- Scroll Reveal & Counter Trigger ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                el.classList.add('active');
                
                // Odpal licznik jeśli to ta sekcja
                if (el.classList.contains('stats-grid') && !animated) {
                    animateCount();
                    animated = true;
                }
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // --- Modal Logic ---
    const modalOverlay = document.getElementById('dogModal');
    if (modalOverlay) {
        const openBtns = document.querySelectorAll('.open-modal-btn');
        const closeBtn = document.getElementById('closeModalBtn');

        openBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const data = e.currentTarget.dataset;
                document.getElementById('modalName').innerText = data.name;
                document.getElementById('modalInfo').innerText = data.info;
                document.getElementById('modalDesc').innerText = data.desc;
                document.getElementById('modalImg').src = data.img;
                
                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        const closeModal = () => {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        };

        closeBtn.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', (e) => { if(e.target === modalOverlay) closeModal(); });
        document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeModal(); });
    }
});