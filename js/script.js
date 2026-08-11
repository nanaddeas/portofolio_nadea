document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    /* =========================================
       1. DATA ARRAYS
       ========================================= */
    const selectedWorks = [
        {
            id: "01",
            title: "Econique-HRIS",
            category: "HR Management Platform",
            description: "Econique-HRIS is a centralized human resource management platform designed to streamline employee administration and reduce manual processes. The system supports employee data management, document generation for leave, business travel, and disciplinary processes, approval workflows, activity calendars, basic payroll, and business travel accountability.",
            technologies: ["Laravel", "PHP", "MySQL", "HTML", "CSS", "JavaScript"],
            highlight: "HR Management • Workflow Automation • Full-Stack Development",
            image: "assets/projects/econique.png",
            link: "https://github.com/daniruliansyah/pkl_palawi"
        },
        {
            id: "02",
            title: "TEDx Universitas Airlangga",
            category: "Event & Content Platform",
            description: "TEDx Universitas Airlangga is an official event platform designed to provide easy access to event schedules, speaker profiles, talk recordings, ticket information, and event updates. The website was developed with a modern and responsive interface for seamless browsing across devices.",
            technologies: ["Next.js", "Tailwind CSS"],
            highlight: "Frontend Development • Responsive Design • Modern Web",
            video: "assets/projects/tedx.mp4", // <-- Pakai Video
            link: "https://github.com/Rizky742/tedxua2024"
        },
        {
            id: "03",
            title: "Daily Tourist Visit Prediction",
            category: "Machine Learning & Explainable AI",
            description: "A daily tourist visit prediction system that compares Random Forest, XGBoost, and Support Vector Regression (SVR) models to predict tourist visits. The system also applies SHAP analysis to interpret the contribution of individual features to model predictions.",
            technologies: ["Python", "Scikit-learn", "Random Forest", "XGBoost", "SVR", "SHAP", "Pandas"],
            highlight: "Machine Learning • Time Series Prediction • Explainable AI",
            image: "assets/projects/tourist-prediction.png",
            link: "https://github.com/nanaddeas/sistem-prediksi-wisatawan"
        }
    ];

    const moreProjects = [
        {
            id: "04",
            title: "Unair Satu Data",
            description: "Database development and backend redevelopment for Unair Satu Data using MongoDB and Golang Fiber to support centralized institutional data management and cross-unit integration.",
            technologies: ["MongoDB", "Golang", "Fiber", "REST API"]
        },
        {
            id: "05",
            title: "Restaurant Recommendation System",
            description: "A content-based restaurant recommendation system that helps users discover restaurants based on preferences such as rating, location, cuisine type, and other attributes.",
            technologies: ["Python", "Flask", "Content-Based Filtering", "Pandas"]
        },
        {
            id: "06",
            title: "Breast Cancer Prediction System",
            description: "A web-based machine learning application that compares Naive Bayes, Decision Tree, and Random Forest models for breast cancer classification and presents prediction results interactively as an early screening support tool.",
            technologies: ["Python", "Flask", "Scikit-learn", "Machine Learning"]
        },
        {
            id: "07",
            title: "Teras Wisata",
            description: "A tourism ticket booking application concept designed to help users explore destinations, view ticket prices, and make reservations through an intuitive interface.",
            technologies: ["Figma", "HTML", "CSS"]
        }
    ];

    /* =========================================
       2. RENDER PROJECTS DYNAMICALLY
       ========================================= */
    const selectedWorksContainer = document.getElementById('selected-works-container');
    const moreProjectsContainer = document.getElementById('more-projects-container');

    // Render Selected Works
    selectedWorks.forEach((project, index) => {
        const isReverse = index % 2 !== 0; 
        const flexDir = isReverse ? 'md:flex-row-reverse' : 'md:flex-row';
        
        const techPills = project.technologies.map(tech => 
            `<span class="px-3 py-1 bg-cardMetallic text-cyan-300 text-xs font-semibold rounded-full border border-cyan-500/30">${tech}</span>`
        ).join('');

        // CEK APAKAH PROYEK PAKAI VIDEO ATAU GAMBAR
        const mediaHTML = project.video 
            ? `<video src="${project.video}" autoplay loop muted playsinline class="w-full h-full object-cover img-zoom"></video>`
            : `<img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover img-zoom" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">`;

        const projectHTML = `
            <div class="flex flex-col ${flexDir} gap-10 md:gap-16 items-center reveal group cursor-pointer" onclick="openModal('${project.id}')">
                <div class="w-full md:w-3/5 rounded-3xl overflow-hidden aspect-[4/3] bg-cardMetallic border border-borderMetallic relative shadow-2xl group-hover:border-cyan-500/50 transition-all image-fallback">
                    ${mediaHTML}
                    <div class="absolute inset-0 hidden flex-col items-center justify-center text-slate-500 bg-cardMetallic">
                        <i data-lucide="monitor" class="w-12 h-12 mb-3 text-cyan-500/40"></i>
                        <span class="text-xs font-bold tracking-widest text-slate-400">PROJECT PREVIEW</span>
                    </div>
                </div>
                
                <div class="w-full md:w-2/5">
                    <div class="flex items-center gap-3 mb-4">
                        <span class="text-xs font-extrabold text-cyanGlow">${project.id}</span>
                        <div class="h-px w-8 bg-cyan-500/30"></div>
                        <span class="text-xs font-bold uppercase tracking-widest text-slate-400">${project.category}</span>
                    </div>
                    <h3 class="text-3xl font-extrabold mb-4 text-white group-hover:text-cyanGlow transition-colors">${project.title}</h3>
                    <p class="text-slate-400 font-light mb-8 leading-relaxed line-clamp-3">${project.description}</p>
                    
                    <div class="mb-6">
                        <p class="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 mb-1">Highlights</p>
                        <p class="text-sm text-slate-200 font-semibold">${project.highlight}</p>
                    </div>

                    <div class="flex flex-wrap gap-2 mb-8">
                        ${techPills}
                    </div>

                    <button class="text-cyanGlow font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                        View Case Study <i data-lucide="arrow-right" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        `;
        selectedWorksContainer.insertAdjacentHTML('beforeend', projectHTML);
    });

    // Render More Projects
    moreProjects.forEach((project) => {
        const projectHTML = `
            <div class="group p-8 rounded-3xl bg-cardMetallic border border-borderMetallic shadow-lg hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(56,189,248,0.1)] transition-all reveal flex flex-col h-full cursor-default">
                <div class="text-xs font-extrabold text-cyanGlow mb-4">${project.id}</div>
                <h3 class="text-xl font-bold mb-4 text-white group-hover:text-cyanGlow transition-colors">${project.title}</h3>
                <p class="text-sm text-slate-400 font-light leading-relaxed mb-8 flex-grow">${project.description}</p>
                <div class="mt-auto border-t border-borderMetallic pt-6">
                    <div class="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest mb-2">Technologies</div>
                    <p class="text-xs font-semibold text-cyan-300">${project.technologies.join(' • ')}</p>
                </div>
            </div>
        `;
        moreProjectsContainer.insertAdjacentHTML('beforeend', projectHTML);
    });
    
    lucide.createIcons();

    /* =========================================
       3. MODAL LOGIC (SUPPORT GAMBAR & VIDEO)
       ========================================= */
    const modal = document.getElementById('project-modal');
    
    window.openModal = function(id) {
        const project = selectedWorks.find(p => p.id === id);
        if (!project) return;

        document.getElementById('modal-category').textContent = project.category;
        document.getElementById('modal-title').textContent = project.title;
        document.getElementById('modal-description').textContent = project.description;
        document.getElementById('modal-highlight').textContent = project.highlight;
        document.getElementById('modal-link').href = project.link;
        
        
        const imgEl = document.getElementById('modal-image');
        const fallbackEl = document.getElementById('modal-image-fallback');
        
        // Hapus video modal lama jika ada
        const oldVideo = document.getElementById('modal-video');
        if (oldVideo) oldVideo.remove();

        if (project.video) {
            // Jika media berupa video
            imgEl.style.display = 'none';
            fallbackEl.style.display = 'none';

            const videoEl = document.createElement('video');
            videoEl.id = 'modal-video';
            videoEl.src = project.video;
            videoEl.autoplay = true;
            videoEl.loop = true;
            videoEl.muted = true;
            videoEl.playsInline = true;
            videoEl.className = 'w-full h-full object-cover rounded-2xl';
            
            imgEl.parentElement.appendChild(videoEl);
        } else {
            // Jika media berupa gambar
            imgEl.src = project.image;
            imgEl.style.display = 'block';
            fallbackEl.style.display = 'none';
            
            imgEl.onerror = () => {
                imgEl.style.display = 'none';
                fallbackEl.style.display = 'flex';
            };
        }

        const techContainer = document.getElementById('modal-tech');
        techContainer.innerHTML = project.technologies.map(tech => 
            `<span class="px-3 py-1.5 bg-deepMetallicSurface border border-cyan-500/30 text-cyan-300 text-xs font-semibold rounded-full">${tech}</span>`
        ).join('');

        document.body.style.overflow = 'hidden'; 
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.add('modal-active'), 10);
    };

    const closeModal = () => {
        modal.classList.remove('modal-active');
        setTimeout(() => {
            modal.classList.add('hidden');
            document.body.style.overflow = 'auto';
            // Stop video saat modal ditutup
            const modalVideo = document.getElementById('modal-video');
            if (modalVideo) modalVideo.pause();
        }, 300);
    };

    document.querySelectorAll('.modal-close').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            closeModal();
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('modal-active')) {
            closeModal();
        }
    });

    /* =========================================
       4. NAVBAR SCROLL EFFECT
       ========================================= */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-deepMetallic/90', 'backdrop-blur-xl', 'border-b', 'border-borderMetallic', 'shadow-2xl');
            navbar.classList.remove('bg-transparent', 'py-6');
            navbar.classList.add('py-4');
        } else {
            navbar.classList.remove('bg-deepMetallic/90', 'backdrop-blur-xl', 'border-b', 'border-borderMetallic', 'shadow-2xl');
            navbar.classList.add('bg-transparent', 'py-6');
            navbar.classList.remove('py-4');
        }
    });

    /* =========================================
       5. MOBILE MENU LOGIC
       ========================================= */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    let isMenuOpen = false;

    const toggleMenu = () => {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            setTimeout(() => mobileMenu.classList.remove('opacity-0'), 10);
            mobileMenuBtn.innerHTML = '<i data-lucide="x" class="w-6 h-6 text-white"></i>';
        } else {
            mobileMenu.classList.add('opacity-0');
            document.body.style.overflow = 'auto';
            setTimeout(() => mobileMenu.classList.add('hidden'), 300);
            mobileMenuBtn.innerHTML = '<i data-lucide="menu" class="w-6 h-6"></i>';
        }
        lucide.createIcons();
    };

    mobileMenuBtn.addEventListener('click', toggleMenu);
    mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));

    /* =========================================
       6. SCROLL REVEAL ANIMATIONS
       ========================================= */
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            observer.unobserve(entry.target); 
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));
});