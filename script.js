// Project Data automatically extracted from the local 'Project' folder
const projects = [
    {
        title: "Pojok Potret",
        description: "A premium interactive photobooth experience with custom templates and real-time editing.",
        images: [
            "Project/Pojok Potret/Project Overview.png",
            "Project/Pojok Potret/Landing Page.png"
        ],
        tags: ["Fullstack", "Web App"],
        links: [
            { icon: "ri-github-fill", url: "https://github.com/pojok-potret" },
            { icon: "ri-external-link-line", url: "https://pojok-potret-ny-4wdl.vercel.app/" }
        ],
        featured: true // Makes it span 2 columns/rows in the bento grid
    },
    {
        title: "Charon",
        description: "Trading engine with adaptive conviction and portfolio heat awareness.",
        images: [
            "Project/Charon/Flow Design Terminal.png",
            "Project/Charon/Dashboard Terminal.png",
            "Project/Charon/Arsitektur.jpg"
        ],
        tags: ["Architecture", "AI Trading Agents"],
        links: [
            { icon: "ri-github-fill", url: "https://github.com/Chanan1/CharonSOL" }
        ],
        featured: false
    },
    {
        title: "Absolute Cinema",
        description: "UI/UX design for an immersive movie discovery and tracking platform.",
        images: [
            "Project/Absolute Cinema/Project Overview.png"
        ],
        tags: ["UI/UX Design"],
        links: [
            { icon: "ri-github-fill", url: "https://github.com/Chanan1/Absolute-Cinema" }
        ],
        featured: false
    },
    {
        title: "Dermaseer App",
        description: "Bangkit Academy Capstone: Machine learning model for dermatological condition detection.",
        images: [
            "Project/Bangkit Academy Capstone Project (Dermaseer App)/Project Overview.png",
            "Project/Bangkit Academy Capstone Project (Dermaseer App)/Project.png"
        ],
        tags: ["Machine Learning", "AI"],
        links: [
            { icon: "ri-github-fill", url: "https://github.com/DermaSeer" }
        ],
        featured: false
    },
    {
        title: "BISINDO",
        description: "Indonesian Sign Language translation and learning application.",
        images: [
            "Project/BISINDO/Project Overview.png"
        ],
        tags: ["App Development", "Research"],
        links: [
            { icon: "ri-github-fill", url: "https://github.com/Chanan1/BISINDO-App" },
            { icon: "ri-article-line", url: "https://jurnal.polibatam.ac.id/index.php/JAIC/article/view/11575" }
        ],
        featured: false
    },
    {
        title: "Dashboard Retail",
        description: "Comprehensive retail analytics and management dashboard.",
        images: [
            "Project/Dashboard Retail/Project Overview.png",
            "Project/Dashboard Retail/Tampilan.png"
        ],
        tags: ["Dashboard", "Analytics"],
        links: [
            { icon: "ri-github-fill", url: "https://github.com/Chanan1/Dashboard-Retail" }
        ],
        featured: false
    },
    {
        title: "Pemesanan Hotel",
        description: ".NET based application for hotel booking and management.",
        images: [
            "Project/Pemesanan Hotel/Project Overview.png"
        ],
        tags: [".NET", "Backend"],
        links: [
            { icon: "ri-github-fill", url: "https://github.com/Chanan1/Pemesan-Hotel-.net" }
        ],
        featured: false
    },
    {
        title: "Spotify - Power BI",
        description: "Data visualization and analytics dashboard for Spotify listening data.",
        images: [
            "Project/Spotify - Power BI/tampilan.png"
        ],
        tags: ["Power BI", "Data Viz"],
        links: [
            { icon: "ri-github-fill", url: "https://github.com/Chanan1/Spotify-Power-BI/tree/main" }
        ],
        featured: false
    },

    {
        title: "UangLee - Mobile App",
        description: "Flutter-based mobile application for personal finance management.",
        images: [
            "Project/UangLee - MobileApps/Projek Overview.png",
            "Project/UangLee - MobileApps/MockUp.png",
            "Project/UangLee - MobileApps/Dompet.png",
            "Project/UangLee - MobileApps/Anggaran.png",
            "Project/UangLee - MobileApps/Impian.png",
            "Project/UangLee - MobileApps/Tagihan.png",
            "Project/UangLee - MobileApps/Investasi.png",
            "Project/UangLee - MobileApps/Analisis.png"
        ],
        tags: ["Flutter", "Mobile App"],
        links: [
            { icon: "ri-github-fill", url: "https://github.com/Chanan1/UangLee--Mobile-apps" }
        ],
        featured: false
    },

    {
        title: "Pams Chemical - Company Profile",
        description: "Company profile website for Pams Chemical.",
        images: [
            "Project/Pams Chemical/Beranda.png",
            "Project/Pams Chemical/Produk.png"
        ],
        tags: ["Web Development", "Company Profile"],
        links: [
            { icon: "ri-github-fill", url: "https://github.com/Chanan1/Pams-Chemical" },
            { icon: "ri-external-link-line", url: "https://pams-chemical.vercel.app/" }
        ],
        featured: false
    },

    {
        title: "Smart Agriculture Dashboard - Odoo",
        description: "Dashboard for managing and visualizing agricultural data in Odoo.",
        images: [
            "Project/Agriculture - Odoo/Projek Overview.png",
            "Project/Agriculture - Odoo/Dashboard.png",
            "Project/Agriculture - Odoo/Crop Cycle.png",
            "Project/Agriculture - Odoo/Admin.png",
            "Project/Agriculture - Odoo/Reminder.png"
        ],
        tags: ["Dashboard", "Odoo"],
        links: [
            { icon: "ri-github-fill", url: "https://github.com/Chanan1/Smart-Agriculture---Odoo" }
        ],
        featured: false
    }

];

// Contact Data extracted from 'Contact/Contact.txt'
const contacts = [
    {
        label: "GitHub",
        value: "Chanan1",
        url: "https://github.com/Chanan1",
        icon: "ri-github-fill"
    },
    {
        label: "LinkedIn",
        value: "Chanan Artamma",
        url: "https://www.linkedin.com/in/chanan-artamma-586412313/",
        icon: "ri-linkedin-fill"
    },
    {
        label: "Email",
        value: "chanan.artama@gmail.com",
        url: "mailto:chanan.artama@gmail.com",
        icon: "ri-mail-fill"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inject Projects
    const projectsContainer = document.getElementById('projects-container');

    projects.forEach((project, index) => {
        const card = document.createElement('div');
        card.className = `project-card ${project.featured ? 'featured' : ''}`;

        // Build tags HTML
        const tagsHtml = project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('');

        // Build links HTML
        const linksHtml = project.links.map(link => `
            <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="${link.url}">
                <i class="${link.icon}"></i>
            </a>
        `).join('');

        // Add gallery button to links
        const galleryBtnHtml = `
            <button class="project-link gallery-btn" data-index="${index}" aria-label="View Gallery">
                <i class="ri-image-line"></i>
            </button>
        `;

        card.innerHTML = `
            <img src="${project.images[0]}" alt="${project.title}" class="project-image" loading="lazy" onerror="this.src='https://via.placeholder.com/600x400?text=Project+Image'">
            <div class="project-overlay" style="cursor: pointer;">
                <div class="project-tags">
                    ${tagsHtml}
                </div>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                <div class="project-links">
                    ${galleryBtnHtml}
                    ${linksHtml}
                </div>
            </div>
        `;

        projectsContainer.appendChild(card);
    });

    // Lightbox Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightboxBtn = document.getElementById('close-lightbox');
    const nextBtn = document.getElementById('lightbox-next');
    const prevBtn = document.getElementById('lightbox-prev');
    const imgCounter = document.getElementById('lightbox-counter');

    let currentGallery = [];
    let currentImageIndex = 0;

    const openLightbox = (index) => {
        currentGallery = projects[index].images;
        currentImageIndex = 0;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const updateLightboxImage = () => {
        lightboxImg.src = currentGallery[currentImageIndex];
        imgCounter.textContent = `${currentImageIndex + 1} / ${currentGallery.length}`;

        if (currentGallery.length <= 1) {
            nextBtn.style.display = 'none';
            prevBtn.style.display = 'none';
        } else {
            nextBtn.style.display = 'flex';
            prevBtn.style.display = 'flex';
        }
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    const nextImage = () => {
        currentImageIndex = (currentImageIndex + 1) % currentGallery.length;
        updateLightboxImage();
    };

    const prevImage = () => {
        currentImageIndex = (currentImageIndex - 1 + currentGallery.length) % currentGallery.length;
        updateLightboxImage();
    };

    document.querySelectorAll('.gallery-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const index = e.currentTarget.getAttribute('data-index');
            openLightbox(index);
        });
    });

    document.querySelectorAll('.project-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target.closest('a') || e.target.closest('button')) return;
            const card = e.currentTarget.closest('.project-card');
            const galleryBtn = card.querySelector('.gallery-btn');
            if (galleryBtn) {
                openLightbox(galleryBtn.getAttribute('data-index'));
            }
        });
    });

    closeLightboxBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); nextImage(); });
    prevBtn.addEventListener('click', (e) => { e.stopPropagation(); prevImage(); });
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });

    // 2. Inject Social Contacts
    const socialContainer = document.getElementById('social-container');

    contacts.forEach(contact => {
        const link = document.createElement('a');
        link.href = contact.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "social-item";

        link.innerHTML = `
            <i class="${contact.icon} social-icon"></i>
            <div>
                <div class="text-sm text-gray">${contact.label}</div>
                <div class="font-bold">${contact.value}</div>
            </div>
            <i class="ri-arrow-right-up-line ml-auto text-gray"></i>
        `;

        // Add a utility class that was missed in CSS for ml-auto
        link.style.cssText = "display: flex; align-items: center; justify-content: space-between;";

        socialContainer.appendChild(link);
    });

    // 3. Set Current Year in Footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // 4. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 5. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal-up');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Trigger immediately for elements in viewport on load
    setTimeout(() => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('active');
            }
        });
    }, 100);

    // 6. Custom Cursor Glow Effect
    const glowPointer = document.querySelector('.glow-pointer');
    let isMouseMoving = false;
    let mouseTimeout;

    document.addEventListener('mousemove', (e) => {
        glowPointer.style.opacity = '1';
        glowPointer.style.left = e.clientX + 'px';
        glowPointer.style.top = e.clientY + 'px';

        clearTimeout(mouseTimeout);
        isMouseMoving = true;

        mouseTimeout = setTimeout(() => {
            isMouseMoving = false;
            glowPointer.style.opacity = '0';
        }, 1000); // Hide after 1 second of inactivity
    });

    // 7. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const closeBtn = document.querySelector('.close-menu-btn');
    const mobileOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    const toggleMenu = () => {
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = mobileOverlay.classList.contains('active') ? 'hidden' : '';
    };

    mobileBtn.addEventListener('click', toggleMenu);
    closeBtn.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });
});
