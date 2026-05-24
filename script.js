/**
 * Thiago's Portfolio - Main Javascript Core
 * Pure Vanilla JavaScript implementation of modern web interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. NAVIGATION & SCROLL MANAGEMENT
    // ==========================================================================
    const header = document.getElementById('main-header');
    const menuToggle = document.getElementById('menu-toggle-btn');
    const navMenu = document.getElementById('navigation-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Add scroll glassmorphism state to Navbar
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check immediately on load

    // Toggle Mobile Navigation Menu
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Toggle menu toggle button icon between Hamburger and Cross
        const isMenuOpen = navMenu.classList.contains('active');
        menuToggle.innerHTML = isMenuOpen 
            ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
               </svg>`
            : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
               </svg>`;
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>`;
            }
        });
    });

    // Highlighting navigation links during scroll
    const highlightNavOnScroll = () => {
        const scrollY = window.scrollY + 120; // offset for nav bar

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop;
            const sectionId = section.getAttribute('id');
            const correspondingLink = document.getElementById(`link-${sectionId}`);

            if (correspondingLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    correspondingLink.classList.add('active');
                } else {
                    correspondingLink.classList.remove('active');
                }
            }
        });
    };
    window.addEventListener('scroll', highlightNavOnScroll);
    highlightNavOnScroll(); // Trigger initially

    // ==========================================================================
    // 2. HERO DYNAMIC TYPING EFFECT
    // ==========================================================================
    const typingTarget = document.getElementById('typing-target');
    const textOptions = [
        "Aplicações de Alta Performance", 
        "Experiências Digitais Incríveis", 
        "Interfaces Modernas e Fluídas"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const runTypingEffect = () => {
        const currentWord = textOptions[wordIndex];
        
        if (isDeleting) {
            // Remove a character
            typingTarget.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // faster deleting
        } else {
            // Add a character
            typingTarget.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // regular typing
        }

        // Handle word completions
        if (!isDeleting && charIndex === currentWord.length) {
            // Pause before deleting
            isDeleting = true;
            typingSpeed = 2000; // wait 2s
        } else if (isDeleting && charIndex === 0) {
            // Move to next word
            isDeleting = false;
            wordIndex = (wordIndex + 1) % textOptions.length;
            typingSpeed = 500; // brief pause before starting typing
        }

        setTimeout(runTypingEffect, typingSpeed);
    };

    if (typingTarget) {
        runTypingEffect();
    }

    // ==========================================================================
    // 3. PROJECTS DYNAMIC DETAILS MODAL
    // ==========================================================================
    const modal = document.getElementById('details-modal');
    const modalBody = document.getElementById('modal-container-body');
    const modalClose = document.getElementById('btn-close-modal');
    const modalOverlay = document.getElementById('modal-overlay-bg');
    const viewMoreButtons = document.querySelectorAll('.btn-view-more');

    // Rich project details mock database
    const projectsData = {
        "1": {
            title: "ApexAnalytics",
            category: "SaaS & Dashboard",
            gradientClass: "p-gradient-1",
            svgIcon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="20" x2="18" y2="10"></line>
                        <line x1="12" y1="20" x2="12" y2="4"></line>
                        <line x1="6" y1="20" x2="6" y2="14"></line>
                      </svg>`,
            description: "O ApexAnalytics é um painel analítico avançado focado na agregação de métricas de conversão em tempo real e na geração de previsões automáticas por meio de heurísticas de dados locais.",
            challenges: "O principal desafio residia na manipulação fluida e eficiente de lotes volumosos de dados diretamente no navegador, evitando qualquer lentidão perceptível ou atraso de interface.",
            features: [
                "Visualização gráfica em tempo real usando SVGs ultra-leves e responsivos.",
                "Processamento estatístico e inteligência preditiva simulada cliente-servidor.",
                "Arquitetura de renderização inteligente reduzindo o retrabalho de repintura do DOM.",
                "Configuração e exportação direta de relatórios nos formatos CSV e PDF."
            ],
            techStack: ["Vanilla JS", "CSS Grid", "SVG Vector", "LocalStorage"]
        },
        "2": {
            title: "NovaCart Marketplace",
            category: "Plataforma E-commerce",
            gradientClass: "p-gradient-2",
            svgIcon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                        <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                        <line x1="6" y1="6" x2="6.01" y2="6"></line>
                        <line x1="6" y1="18" x2="6.01" y2="18"></line>
                      </svg>`,
            description: "Plataforma de comércio digital de altíssima performance, com mecanismos avançados de pré-carregamento e otimização meticulosa de acessibilidade para garantir conformidade com WCAG.",
            challenges: "Projetar um fluxo de checkout limpo, rápido e compreensível, sem atrito para o cliente final, mantendo a experiência ágil mesmo em conexões limitadas 3G/4G.",
            features: [
                "Acessibilidade garantida com conformidade estrita aos padrões WCAG 2.1 AA.",
                "Fidelidade de carregamento com imagens responsivas inteligentes.",
                "Mapeamento fluído de rotas e checkout integrado em uma única tela.",
                "Gerenciamento robusto de cache do carrinho de compras usando cookies e SessionStorage."
            ],
            techStack: ["HTML5 Semântico", "CSS Custom Props", "Fetch API", "Web Accessibility"]
        },
        "3": {
            title: "DevFlow Editor",
            category: "Ferramenta Developer",
            gradientClass: "p-gradient-3",
            svgIcon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                        <line x1="12" y1="22.08" x2="12" y2="12"></line>
                      </svg>`,
            description: "Um editor de código simplificado que funciona inteiramente em ambiente offline no navegador. Ideal para engenheiros que necessitam programar pequenos scripts sem setups pesados.",
            challenges: "Isolar a execução e a visualização dos resultados de códigos HTML/CSS em tempo real de forma segura dentro da própria página, otimizando o ciclo de atualização visual.",
            features: [
                "Realce de sintaxe nativo simplificado e rápido por meio de expressões regulares.",
                "Ambiente sandbox via iframe para pré-visualização de resultados imediatos.",
                "Mapeamento de comandos e atalhos de teclado para maior fluxo produtivo.",
                "Salvamento de rascunhos em tempo real evitando perda acidental de trabalho."
            ],
            techStack: ["HTML5 Canvas", "CSS3 Animation", "Sandbox Iframe", "LocalStorage"]
        }
    };

    const openProjectModal = (projectId) => {
        const data = projectsData[projectId];
        if (!data) return;

        // Construct features list HTML
        const featuresHTML = data.features.map(feat => `
            <div class="modal-feature-item">
                <svg class="feature-check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>${feat}</span>
            </div>
        `).join('');

        // Construct tech stack badges HTML
        const techHTML = data.techStack.map(tech => `
            <span class="tag">${tech}</span>
        `).join('');

        // Inject modal content
        modalBody.innerHTML = `
            <div class="modal-header-visual ${data.gradientClass}">
                ${data.svgIcon}
            </div>
            <span class="modal-category">${data.category}</span>
            <h3 class="modal-title" id="modal-project-title">${data.title}</h3>
            
            <div class="modal-body-content">
                <h4 class="modal-section-title">Descrição Geral</h4>
                <p class="modal-desc">${data.description}</p>
                
                <h4 class="modal-section-title">Principais Desafios Técnicos</h4>
                <p class="modal-desc">${data.challenges}</p>
                
                <h4 class="modal-section-title">Recursos Implementados</h4>
                <div class="modal-features-list">
                    ${featuresHTML}
                </div>

                <div class="modal-footer">
                    <div class="modal-tech-stack">
                        ${techHTML}
                    </div>
                </div>
            </div>
        `;

        // Display Modal with animation
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // prevent background scrolling
    };

    const closeProjectModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // restore scrolling
        // Clear modal contents after transition completes to prevent visual flashing next time
        setTimeout(() => {
            modalBody.innerHTML = '';
        }, 400);
    };

    // Bind event listeners to view more buttons
    viewMoreButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const pId = e.currentTarget.getAttribute('data-project');
            openProjectModal(pId);
        });
    });

    // Close modal triggers
    modalClose.addEventListener('click', closeProjectModal);
    modalOverlay.addEventListener('click', closeProjectModal);

    // Close modal on Escape key press
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeProjectModal();
        }
    });

    // ==========================================================================
    // 4. CONTACT FORM VALIDATION & SIMULATED SUBMIT
    // ==========================================================================
    const contactForm = document.getElementById('contact-form-element');
    const formSuccessContainer = document.getElementById('form-success-container');
    const btnResetForm = document.getElementById('btn-reset-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent standard page reload

            // Read form inputs
            const nameInput = document.getElementById('form-name').value.trim();
            const emailInput = document.getElementById('form-email').value.trim();
            const messageInput = document.getElementById('form-message').value.trim();

            // Perform simple native validation feedback (guaranteed by 'required' attribute, but let's double check)
            if (!nameInput || !emailInput || !messageInput) {
                return;
            }

            // Animate transition between form and success message
            contactForm.style.opacity = '0';
            contactForm.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                contactForm.style.display = 'none';
                formSuccessContainer.classList.add('active');
            }, 400);
        });

        // Handle resetting the form to send another message
        btnResetForm.addEventListener('click', () => {
            // Reset input values
            contactForm.reset();

            // Reverse animations
            formSuccessContainer.classList.remove('active');

            setTimeout(() => {
                contactForm.style.display = 'flex';
                // Wait small frame for display: flex to hook into browser paint
                setTimeout(() => {
                    contactForm.style.opacity = '1';
                    contactForm.style.transform = 'translateY(0)';
                }, 50);
            }, 300);
        });
    }

    // ==========================================================================
    // 5. PARALLAX / FLOATING SCROLL EFFECT FOR HERO VISUAL SPHERES
    // ==========================================================================
    const heroVisual = document.getElementById('hero-canvas-visual');
    if (heroVisual) {
        window.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth - 0.5;
            const y = e.clientY / window.innerHeight - 0.5;
            
            // Subtly shift orbit paths relative to mouse movement
            const orbits = heroVisual.querySelectorAll('.orbit');
            orbits.forEach((orb, idx) => {
                const depth = (idx + 1) * 15;
                orb.style.transform = `translate(calc(-50% + ${x * depth}px), calc(-50% + ${y * depth}px))`;
            });

            // Subtly shift sphere container itself
            const sphere = heroVisual.querySelector('.sphere-wrapper');
            if (sphere) {
                sphere.style.transform = `translate(${x * 25}px, ${y * 25}px)`;
            }
        });
    }

    // ==========================================================================
    // 6. SKILL BADGES INTERACTIVE HIGHLIGHT
    // ==========================================================================
    const skillBadges = document.querySelectorAll('.skill-badge');
    skillBadges.forEach(badge => {
        badge.addEventListener('click', () => {
            badge.classList.toggle('highlighted');
        });
    });
});
