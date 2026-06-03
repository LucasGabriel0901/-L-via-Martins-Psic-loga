document.addEventListener("DOMContentLoaded", () => {
    
    // Captura a "janela do app" ao invés do body padrão
    const appWindow = document.querySelector('.app-window');

    // 1. Lógica do Menu Mobile (Toggle)
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            const icon = menuToggle.querySelector('i');
            if(navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Fecha o menu mobile ao clicar em um link
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if(navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });

    // 2. Rolagem Suave (agora feita DENTRO da .app-window)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement && appWindow) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const elementPosition = targetElement.offsetTop;
                const offsetPosition = elementPosition - headerHeight;
  
                appWindow.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 3. Efeito de Sombra no Header ao rolar a página por dentro da .app-window
    const header = document.getElementById('header');
    if (appWindow && header) {
        appWindow.addEventListener('scroll', () => {
            if (appWindow.scrollTop > 10) {
                header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
            } else {
                header.style.boxShadow = 'none';
            }
        });
    }

    // 4. Animação de Scroll (Zoom Reveal) detectando dentro da .app-window
    const observerOptions = {
        root: appWindow,
        rootMargin: '0px',
        threshold: 0.15 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.zoom-reveal');
    revealElements.forEach(el => {
        observer.observe(el);
    });

    // 5. Lógica do Modal de Demonstração (Impede abertura do WhatsApp)
    const modal = document.getElementById('demo-modal');
    const closeBtns = document.querySelectorAll('.close-modal, .close-modal-btn');
    const waLinks = document.querySelectorAll('a[href*="wa.me"]');

    waLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); 
            modal.classList.add('active'); 
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

});