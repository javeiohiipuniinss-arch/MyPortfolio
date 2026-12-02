/* ==========================================================================
   Javeio Hiipunii - Portfolio Interactive JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- Project Data Objects for Modal --- */
    const projectsData = [
        {
            title: "Gamified Habit Tracker",
            category: "PHP / MySQL Full-Stack Web Application",
            date: "February 2025 – June 2025",
            tech: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "OOP"],
            description: "An innovative gamified web application designed to help users build and maintain positive daily habits by converting self-improvement into an interactive Role-Playing Game (RPG). Users gain XP, level up, unlock titles, and complete daily quests based on real-world habit consistency.",
            features: [
                "Engineered session-based authentication & profile security using PHP and MySQL relational backend.",
                "Designed XP formula & level progression algorithm linked dynamically to habit completion streaks.",
                "Integrated daily quest systems, global leaderboards, RPG class unlocks, badges, and achievement titles.",
                "Structured relational DB schemas for Users, Habits, Daily Quests, Streak History, and XP Progression data."
            ],
            architecture: "Built with structured PHP modular backend architecture, normalized MySQL relational database tables, and responsive front-end micro-interactions powered by Vanilla JS and CSS variables."
        },
        {
            title: "3D FPS Game",
            category: "3D Interactive Simulation & Game Engine",
            date: "January 2023 – May 2023",
            tech: ["Python", "Ursina Engine", "Blender 3D", "Game Architecture"],
            description: "A feature-rich 3D First-Person Shooter (FPS) game developed in Python using the Ursina Engine. Incorporates custom-modeled 3D terrain and assets created in Blender for an immersive combat simulation.",
            features: [
                "Programmed fluid 3D first-person player controller, jumping physics, weapon switching, and collision detection.",
                "Configured projectile spawning physics, raycasting, and hit detection for player-enemy combat.",
                "Engineered enemy AI entities, kill counter progression mechanics, and real-time gameplay scoring.",
                "Modeled low-poly 3D environment terrain, weapons, and game prop assets inside Blender."
            ],
            architecture: "Utilizes Python object-oriented game logic loop, real-time Ursina renderer, component entity management, and custom Blender 3D mesh exports (.obj/.fbx)."
        },
        {
            title: "EV Battery Delivery Management System",
            category: "Commercial Inventory & Logistics Web Portal",
            date: "May 2022 – June 2022",
            tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP", "MySQL"],
            description: "A specialized web management solution developed to streamline Electric Vehicle (EV) battery inventory, delivery dispatch tracking, customer orders, and warehouse operational records.",
            features: [
                "Implemented full CRUD operations (Create, Read, Update, Delete) using PHP & MySQL for inventory & delivery tracking.",
                "Connected responsive Bootstrap front-end forms with backend PHP operational validation and data processing.",
                "Managed inventory control modules for tracking battery health status, serial numbers, and driver assignment records.",
                "Optimized multi-screen responsive user interfaces using Bootstrap 5 and JavaScript."
            ],
            architecture: "Modular PHP backend interacting with structured MySQL database tables, utilizing Bootstrap responsive grid layouts and client-side JavaScript form verification."
        }
    ];

    /* --- Typing Effect in Hero Section --- */
    const typingElement = document.getElementById('typing-element');
    const roles = [
        "Software Developer",
        "MCA Candidate @ LPU",
        "Web Application Engineer",
        "3D Game Developer"
    ];
    
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        if (!typingElement) return;

        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 1800; // Pause at top
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    typeEffect();

    /* --- Navbar Scroll & Active State --- */
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Section Highlight
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    /* --- Mobile Menu Toggle --- */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = navToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = navToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    /* --- Skills Category Filter --- */
    const skillFilterBtns = document.querySelectorAll('.filter-btn');
    const skillCategories = document.querySelectorAll('.skill-category');

    skillFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            skillFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            skillCategories.forEach(cat => {
                if (filterValue === 'all' || cat.getAttribute('data-category') === filterValue) {
                    cat.style.display = 'block';
                } else {
                    cat.style.display = 'none';
                }
            });
        });
    });

    /* --- Projects Category Filter --- */
    const projFilterBtns = document.querySelectorAll('.proj-filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    projFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            projFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const projValue = btn.getAttribute('data-proj');

            projectCards.forEach(card => {
                if (projValue === 'all' || card.getAttribute('data-category') === projValue) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    /* --- Project Modal System --- */
    const projectModal = document.getElementById('project-modal');
    const modalContentArea = document.getElementById('modal-content-area');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const viewProjectBtns = document.querySelectorAll('.view-project-btn');

    viewProjectBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectIndex = parseInt(btn.getAttribute('data-project'));
            const data = projectsData[projectIndex];

            if (data && projectModal && modalContentArea) {
                modalContentArea.innerHTML = `
                    <div style="margin-bottom: 1rem;">
                        <span class="badge" style="background: rgba(99,102,241,0.2); color: var(--primary-light);">${data.category}</span>
                        <span style="font-size: 0.85rem; color: var(--text-dim); margin-left: 0.8rem;"><i class="fa-regular fa-calendar"></i> ${data.date}</span>
                    </div>
                    <h2 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 1rem; color: var(--text-main);">${data.title}</h2>
                    <p style="color: var(--text-muted); font-size: 1rem; margin-bottom: 1.5rem; line-height: 1.6;">${data.description}</p>
                    
                    <h3 style="font-size: 1.1rem; color: var(--secondary); margin-bottom: 0.8rem;"><i class="fa-solid fa-list-check"></i> Key Deliverables & Features</h3>
                    <ul style="margin-bottom: 1.5rem; padding-left: 1.2rem; color: var(--text-muted);">
                        ${data.features.map(f => `<li style="margin-bottom: 0.6rem; font-size: 0.95rem;">${f}</li>`).join('')}
                    </ul>

                    <h3 style="font-size: 1.1rem; color: var(--secondary); margin-bottom: 0.8rem;"><i class="fa-solid fa-layer-group"></i> Architecture Notes</h3>
                    <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.5rem;">${data.architecture}</p>

                    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2rem;">
                        ${data.tech.map(t => `<span class="badge">${t}</span>`).join('')}
                    </div>

                    <div style="display: flex; gap: 1rem;">
                        <a href="https://github.com/javeiohiipuniinss-arch" target="_blank" class="btn btn-primary btn-sm"><i class="fa-brands fa-github"></i> Visit Repository</a>
                        <button class="btn btn-outline btn-sm" id="close-modal-inner">Close</button>
                    </div>
                `;

                projectModal.classList.add('active');

                const closeInner = document.getElementById('close-modal-inner');
                if (closeInner) {
                    closeInner.addEventListener('click', () => projectModal.classList.remove('active'));
                }
            }
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => {
            projectModal.classList.remove('active');
        });
    }

    if (projectModal) {
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) {
                projectModal.classList.remove('active');
            }
        });
    }

    /* --- Resume Modal System --- */
    const resumeModal = document.getElementById('resume-modal');
    const openResumeBtn = document.getElementById('open-resume-btn');
    const resumeCloseBtn = document.getElementById('resume-close-btn');

    if (openResumeBtn && resumeModal) {
        openResumeBtn.addEventListener('click', () => {
            resumeModal.classList.add('active');
        });
    }

    if (resumeCloseBtn) {
        resumeCloseBtn.addEventListener('click', () => {
            resumeModal.classList.remove('active');
        });
    }

    if (resumeModal) {
        resumeModal.addEventListener('click', (e) => {
            if (e.target === resumeModal) {
                resumeModal.classList.remove('active');
            }
        });
    }

    /* --- Copy to Clipboard & Toast Notifications --- */
    const copyBtns = document.querySelectorAll('.copy-btn, .copyable');
    const toastContainer = document.getElementById('toast-container');

    function showToast(message, icon = 'fa-check') {
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
        
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    copyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            let textToCopy = btn.getAttribute('data-copy');
            
            if (!textToCopy) {
                if (btn.id === 'copy-email') textToCopy = 'javeiohiipunii.nss@gmail.com';
                if (btn.id === 'copy-phone') textToCopy = '+917627943432';
            }

            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    showToast(`Copied to clipboard: ${textToCopy}`);
                }).catch(() => {
                    showToast(`Text: ${textToCopy}`);
                });
            }
        });
    });

    /* --- Contact Form Simulation --- */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const senderName = document.getElementById('sender-name').value;
            showToast(`Thank you ${senderName}! Your message has been sent.`, 'fa-paper-plane');
            contactForm.reset();
        });
    }

});
