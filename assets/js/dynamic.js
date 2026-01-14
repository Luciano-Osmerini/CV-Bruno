// ===== FUNCIONALIDADES DINÁMICAS PROFESIONALES =====

(function($) {
    'use strict';

    // Animación de scroll reveal
    function revealOnScroll() {
        const reveals = document.querySelectorAll('.reveal');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, {
            threshold: 0.15
        });

        reveals.forEach(reveal => {
            observer.observe(reveal);
        });
    }

    // Contador animado para estadísticas
    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            // Iniciar cuando sea visible
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        updateCounter();
                        observer.unobserve(counter);
                    }
                });
            });

            observer.observe(counter);
        });
    }

    // Progress bars animadas
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, {
            threshold: 0.5
        });

        progressBars.forEach(bar => {
            observer.observe(bar);
        });
    }

    // Efecto parallax suave
    function initParallax() {
        const parallaxElements = document.querySelectorAll('.parallax-element');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const speed = element.getAttribute('data-speed') || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    // Animación de escritura para títulos
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }

    // Efecto de hover en tarjetas de habilidades
    function initSkillCards() {
        const skillCards = document.querySelectorAll('.skill-card');
        
        skillCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.zIndex = '10';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.zIndex = '1';
            });
        });
    }

    // Smooth scroll mejorado con animaciones
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                
                // Permitir que enlaces vacíos funcionen normalmente
                if (href === '#') return;
                
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Animación de iconos al hacer hover
    function initIconAnimations() {
        const icons = document.querySelectorAll('.icon');
        
        icons.forEach(icon => {
            icon.classList.add('icon-bounce');
        });
    }

    // Partículas de fondo (efecto sutil)
    function createParticles() {
        const banner = document.querySelector('#banner');
        if (!banner) return;

        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'particles';
        particlesContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            pointer-events: none;
            z-index: 0;
        `;

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: rgba(94, 93, 233, 0.3);
                border-radius: 50%;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation: float ${5 + Math.random() * 10}s ease-in-out infinite;
                animation-delay: ${Math.random() * 5}s;
            `;
            particlesContainer.appendChild(particle);
        }

        banner.style.position = 'relative';
        banner.insertBefore(particlesContainer, banner.firstChild);
    }

    // Animación de entrada para elementos del menú
    function animateNavItems() {
        const navItems = document.querySelectorAll('#nav li');
        
        navItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(-20px)';
            
            setTimeout(() => {
                item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 100 * index);
        });
    }

    // Efecto de hover en los botones de navegación
    function enhanceButtons() {
        const buttons = document.querySelectorAll('.button');
        
        buttons.forEach(button => {
            if (!button.classList.contains('button-dynamic')) {
                button.classList.add('button-dynamic');
            }
        });
    }

    // Indicador de scroll
    function createScrollIndicator() {
        const indicator = document.createElement('div');
        indicator.id = 'scroll-indicator';
        indicator.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 4px;
            background: linear-gradient(90deg, #5e5de9, #8b8aee);
            z-index: 9999;
            transition: width 0.3s ease;
        `;
        document.body.appendChild(indicator);

        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.pageYOffset / windowHeight) * 100;
            indicator.style.width = scrolled + '%';
        });
    }

    // Animación de elementos al cargar
    function animateOnLoad() {
        const banner = document.querySelector('#banner .content');
        if (banner) {
            banner.classList.add('animate-fade-in-up');
        }

        const bannerImage = document.querySelector('#banner .image');
        if (bannerImage) {
            bannerImage.classList.add('animate-fade-in-right', 'delay-2');
        }
    }

    // Inicialización
    $(window).on('load', function() {
        // Esperar a que la página cargue completamente
        setTimeout(() => {
            revealOnScroll();
            animateCounters();
            animateProgressBars();
            initParallax();
            initSkillCards();
            initSmoothScroll();
            initIconAnimations();
            createParticles();
            animateNavItems();
            enhanceButtons();
            createScrollIndicator();
            animateOnLoad();
        }, 100);
    });

    // Agregar clases reveal a secciones
    $(document).ready(function() {
        const sections = ['#one', '#two', '#three', '#four', '#five'];
        sections.forEach(section => {
            const element = document.querySelector(section);
            if (element) {
                element.classList.add('reveal');
            }
        });
    });

})(jQuery);
