// Menu Burger Mobile
(function() {
    'use strict';
    
    // Créer le bouton burger et l'overlay
    function createBurgerMenu() {
        const header = document.querySelector('.header-inner');
        if (!header) return;
        
        // Vérifier si déjà créé
        if (document.querySelector('.burger-menu')) return;
        
        // Créer le bouton burger
        const burger = document.createElement('div');
        burger.className = 'burger-menu';
        burger.innerHTML = `
            <span class="burger-line"></span>
            <span class="burger-line"></span>
            <span class="burger-line"></span>
        `;
        
        // Créer l'overlay
        const overlay = document.createElement('div');
        overlay.className = 'nav-overlay';
        
        // Ajouter au DOM
        header.appendChild(burger);
        document.body.appendChild(overlay);
        
        return { burger, overlay };
    }
    
    // Toggle du menu
    function toggleMenu() {
        const nav = document.querySelector('.nav');
        const burger = document.querySelector('.burger-menu');
        const overlay = document.querySelector('.nav-overlay');
        const body = document.body;
        
        if (!nav || !burger || !overlay) return;
        
        const isActive = nav.classList.contains('active');
        
        if (isActive) {
            // Fermer le menu
            nav.classList.remove('active');
            burger.classList.remove('active');
            overlay.classList.remove('active');
            body.classList.remove('menu-open');
        } else {
            // Ouvrir le menu
            nav.classList.add('active');
            burger.classList.add('active');
            overlay.classList.add('active');
            body.classList.add('menu-open');
        }
    }
    
    // Fermer le menu quand on clique sur un lien
    function closeMenuOnLinkClick() {
        const navLinks = document.querySelectorAll('.nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    toggleMenu();
                }
            });
        });
    }
    
    // Initialiser
    function init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', setup);
        } else {
            setup();
        }
    }
    
    function setup() {
        const elements = createBurgerMenu();
        if (!elements) return;
        
        const { burger, overlay } = elements;
        
        // Event listeners
        burger.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', toggleMenu);
        
        // Fermer avec la touche Échap
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                const nav = document.querySelector('.nav');
                if (nav && nav.classList.contains('active')) {
                    toggleMenu();
                }
            }
        });
        
        // Fermer le menu quand on clique sur un lien
        closeMenuOnLinkClick();
        
        // Gérer le redimensionnement de la fenêtre
        let resizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                if (window.innerWidth > 768) {
                    // Desktop : fermer le menu mobile s'il est ouvert
                    const nav = document.querySelector('.nav');
                    const burger = document.querySelector('.burger-menu');
                    const overlay = document.querySelector('.nav-overlay');
                    const body = document.body;
                    
                    if (nav && nav.classList.contains('active')) {
                        nav.classList.remove('active');
                        burger.classList.remove('active');
                        overlay.classList.remove('active');
                        body.classList.remove('menu-open');
                    }
                }
            }, 250);
        });
    }
    
    // Démarrer
    init();
    
})();