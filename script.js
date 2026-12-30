// Portfolio Data
const portfolioData = {
  skills: [

    // Programming Languages
    { name: "PHP", category: "programming", icon: "php" },
    { name: "Java Script", category: "programming", icon: "Js" },
    { name: "Python", category: "programming", icon: "🐍" },
    { name: "C++", category: "programming", icon: "C++" },
    { name: "SQL", category: "programming", icon: "🗃️" },
    
     // Machine Learning
    { name: "Pandas", category: "machinelearning", icon: "🐼" },
    { name: "NumPy", category: "machinelearning", icon: "🔢" },
    { name: "Matplotlib", category: "machinelearning", icon: "📈" },
    { name: "Scikit-learn", category: "machinelearning", icon: "🛠️" },
    { name: "Machine Learning", category: "machinelearning", icon: "🤖" },

     // Deep Learning
    { name: "NLP", category: "deeplearning", icon: "📝" },
    

    // Generativeai
    { name: "LangChain", category: "generativeai", icon: "🔗" },
    { name: "RAG (Retrieval-Augmented Generation)", category: "generativeai", icon: "📚" },
    { name: "VectorDBs (Chroma, FAISS)", category: "generativeai", icon: "📦" },
    { name: "GPT-4", category: "generativeai", icon: "🧠" },
    { name: "Gemini", category: "generativeai", icon: "🔮" },
    { name: "LLaMA 3", category: "generativeai", icon: "🦙" },
    { name: "Groq", category: "generativeai", icon: "⚡" },
    { name: "LLMs", category: "generativeai", icon: "💬" },
    { name: "OpenAI API", category: "generativeai", icon: "✨" },
    { name: "FAISS", category: "generativeai", icon: "🔎" },
    { name: "Agentic AI", category: "generativeai", icon: "🕹️" },
    { name: "LangGraph", category: "generativeai", icon: "🕸️" },
    { name: "Model Context Protocol (MCP)", category: "generativeai", icon: "🔌" },
    { name: "IBM Watsonx", category: "generativeai", icon: "🏢" },


    // Backend
    { name: "PHP,Laravel", category: "backend", icon: "🛠️" },
    { name: "FastAPI", category: "backend", icon: "⚡" },
    { name: "Flask", category: "backend", icon: "🍶" },
    { name: "Django", category: "backend", icon: "🎸" },
    { name: "Node.js", category: "backend", icon: "🟢" },
    { name: "REST APIs", category: "backend", icon: "🔗" },
    { name: "Authentication", category: "backend", icon: "🔐" },
    { name: "MySQL", category: "backend", icon: "🐬" },
    { name: "PostgreSQL", category: "backend", icon: "🐘" },
    { name: "MongoDB", category: "backend", icon: "🍃" },
    { name: "Supabase", category: "backend", icon: "⚡" },
    { name: "Data Modelling", category: "backend", icon: "🧩" },
    

    // Frontend
    { name: "HTML", category: "frontend", icon: "📝" },
    { name: "CSS", category: "frontend", icon: "🎨" },
    { name: "JavaScript", category: "frontend", icon: "🖥️" },
    { name: "React", category: "frontend", icon: "⚛️" },
    { name: "Next.js", category: "frontend", icon: "▲" },
    { name: "Bootstrap", category: "frontend", icon: "🅱️" },
    { name: "Gradio", category: "frontend", icon: "🧪" },
  
    // Tools & Platforms
   { name: "GitHub", category: "tools", icon: "🐙" },        // Official GitHub Octocat
   { name: "Hashnode", category: "tools", icon: "✍️" },

   { name: "Git", category: "tools", icon: "🔧" },
   { name: "GitLab", category: "tools", icon: "🦊" },
   { name: "Docker", category: "tools", icon: "🐳" },
   { name: "n8n", category: "tools", icon: "🔄" },           // Git is about version control (tools/mechanics)
   { name: "Matlab", category: "tools", icon: "📊" },      // Data visualization & BI dashboard
   { name: "Visual Studio", category: "tools", icon: "💻" },  // ML + Notebooks (brain = intelligence)
   { name: "Jupyter Notebook", category: "tools", icon: "📓" }, // Literal notebook

]
,
    
    projects: [
        {
            id: 1,
            title: "Netflix Clone",
            description: "A Netflix clone is a responsive web app that replicates Netflix’s layout and features, including video thumbnails, categories, and search functionality.",
            image: "Netflix.png.png",
            category: "web",
            tech: ["HTML", "CSS",],
            github: "https://github.com/AshubShafqat/Netflix-Project",
        },
        {
            id: 2,
            title: "Amazon Clone",
            description: "This is a static HTML and CSS-based clone of Amazon's homepage layout, featuring a navigation bar, search bar, product showcase section, and footer with links.",
            image: "Amazon.png",
            category: "web",
            tech: ["HTML", "CSS",],
            github: "https://github.com/AshubShafqat/Amazon-Project",
        },
         {
            id: 3,
            title: "Food & Recipe Sharing",
            description: "Food Recipe Sharing Project’ is a web-based technology that will share online cooking experiences and cooking recipes to others. This system can be beneficial for a restaurant or to the chefs who teach cooking as they can spread their recipe to others. The user can also post their recipe on the website.  ",
            image: "food.jpg",
            category: "web",
            tech: ["HTML", "CSS","Boostrap","PHP","JS"],
            github: "https://github.com/AshubShafqat/Recipe-Sharing-Website",
        },{
            id: 4,
            title: "Event Booking System",
            description: "EventBuzz is a dynamic event booking web app that offers end-to-end services like invitations, photography, catering, and venue booking for weddings, parties, and corporate events, all through a responsive, user-friendly platform with real-time planning and light/dark mode support.",
            image: "booking.png",
            category: "web",
            tech: ["HTML", "CSS","PHP","JS"],
            github: "https://github.com/AshubShafqat/Event-Booking-Web-app",
        },
        {
            id: 5,
            title: "Multivendor Ecommerce system",
            description: " A multi-vendor e-commerce platform allows multiple sellers to register and sell their products on a single website, similar to Amazon or eBay. This model supports both B2B and B2C transactions while enabling the site owner to manage vendors, orders, and payments efficiently.",
            image: "ecom12.png",
            category: "web",
            tech: ["HTML", "CSS","PHP","JS","Laravel",],
            github: "https://github.com/AshubShafqat",
        },
        {
            id: 6,
            title: "German Language Learning Buddy",
            description: "A German language learning buddy helps you practice speaking, learn new words, and improve grammar in a fun and easy way.",
            image: "germany.png",
            category: "generativeai",
            tech: ["Python", "Gemini", "Groq", "Flask","HTML/CSS"],
            github: "https://github.com/AshubShafqat/German-Language-Learning-Application",
        },
        {
            id: 7,
            title: "Question Paper Generator for teacher",
            description: "A Question Paper Generator using RAG (Retrieval-Augmented Generation) creates dynamic, topic-specific questions by retrieving relevant content from a knowledge base.",
            image: "teacher.PNG",
            category: "generativeai",
            tech: ["RAG", "Langchain", "Groq", "LLama 3", "Fastapi","HTML/CSS"],
            github: "https://github.com/AshubShafqat",
        },
        {
            id: 8,
            title: "Dora AI Assistant",
            description: "Dora AI Assistant uses OpenCV to access your webcam and analyze the live feed in real time. It identifies and describes objects or scenes captured by the camera using AI Agents",
            image: "Dora AI Assistant.PNG",
            category: "agenticai",
            tech: ["LangGraph", "Opencv", "Groq", "Langchain","Fastapi","HTML/CSS"],
            github: "https://github.com/AshubShafqat",
             
        },
        {
            id: 9,
            title: "Next Word Predictor",
            description: "A Next Word Predictor uses NLP to predict the next word in a sentence based on the previous words.",
            image: "Nextwordpredictor.PNG",
            category: "deeplearning",
            tech: ["NLP","Flask", "Pytorch", "Transformers","HTML/CSS"],
            github: "https://github.com/AshubShafqat",
        },
        {
            id: 10,
            title: "AgroReef (Final Year Project)",
            description: "Mobile-first agricultural Progressive Web App for Pakistani farmers. Runs an agentic AI pipeline fusing live GPS, weather, field records, market prices, and vision input to produce grounded farming advice in Urdu or English.",
            image: "assets/agroreef.png",
            category: "agenticai",
            tech: ["Agentic AI", "PWA"],
            github: "https://github.com/AshubShafqat/AgroReef-FYP",
        },
        {
            id: 11,
            title: "Jobs Radar",
            description: "Automated job monitoring pipeline that scrapes 20+ job boards every 20 minutes, AI-scores every job, and delivers the best matches to WhatsApp.",
            image: "assets/jobs-radar.png",
            category: "web",
            tech: ["FastAPI", "PostgreSQL", "n8n", "OpenWA", "Next.js", "Docker"],
            github: "https://github.com/AshubShafqat/Jobs-Radar",
        },
        {
            id: 12,
            title: "AgenticAI-ResearchLab",
            description: "Multi-agent research assistant using FAISS vector search and MCP for document-level analysis; built for HackNation 2025.",
            image: "assets/research-lab.png",
            category: "agenticai",
            tech: ["Python", "FAISS", "OpenAI API", "MCP"],
            github: "https://github.com/AshubShafqat/AgenticAI-ResearchLab",
        },
        {
            id: 13,
            title: "AgriVision Pro",
            description: "Multimodal AI crop-disease consultant with agentic, weather-aware spraying advice and live market search; built for the Gemini API Developer Competition (Team BlueMinds).",
            image: "assets/agrivision-pro.png",
            category: "agenticai",
            tech: ["Python", "Gemini 3", "Streamlit"],
            github: "https://github.com/AshubShafqat/gemini-3-hackathon",
        },
    ]
};

// Theme Management
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'dark';
        this.init();
    }
    
    init() {
        this.applyTheme();
        this.bindEvents();
    }
    
    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.theme);
        const themeIcon = document.querySelector('#theme-toggle i');
        if (themeIcon) {
            themeIcon.className = this.theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
        }
    }
    
    toggle() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', this.theme);
        this.applyTheme();
    }
    
    bindEvents() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggle());
        }
    }
}

// Typing Animation
class TypingAnimation {
    constructor(element, texts, options = {}) {
        this.element = element;
        this.texts = texts;
        this.options = {
            typeSpeed: 100,
            deleteSpeed: 50,
            delayBetweenTexts: 1500,
            ...options
        };
        this.currentTextIndex = 0;
        this.currentCharIndex = 0;
        this.isDeleting = false;
        this.init();
    }
    
    init() {
        this.type();
    }
    
    type() {
        const currentText = this.texts[this.currentTextIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.currentCharIndex - 1);
            this.currentCharIndex--;
            
            if (this.currentCharIndex === 0) {
                this.isDeleting = false;
                this.currentTextIndex = (this.currentTextIndex + 1) % this.texts.length;
            }
        } else {
            this.element.textContent = currentText.substring(0, this.currentCharIndex + 1);
            this.currentCharIndex++;
            
            if (this.currentCharIndex === currentText.length) {
                setTimeout(() => {
                    this.isDeleting = true;
                }, this.options.delayBetweenTexts);
            }
        }
        
        const speed = this.isDeleting ? this.options.deleteSpeed : this.options.typeSpeed;
        setTimeout(() => this.type(), speed);
    }
}

// Intersection Observer for Animations
class AnimationObserver {
    constructor() {
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );
        this.init();
    }
    
    init() {
        const elements = document.querySelectorAll('.skill-card, .project-card, .proficiency-fill');
        elements.forEach(el => this.observer.observe(el));
    }
    
    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('skill-card') || entry.target.classList.contains('project-card')) {
                    entry.target.classList.add('show');
                } else if (entry.target.classList.contains('proficiency-fill')) {
                    const width = entry.target.getAttribute('data-width');
                    entry.target.style.width = width + '%';
                }
                this.observer.unobserve(entry.target);
            }
        });
    }
}

// Skills Filter
class SkillsFilter {
    constructor() {
        this.activeFilter = 'all';
        this.init();
    }
    
    init() {
        this.renderSkills();
        this.bindEvents();
    }
    
    renderSkills() {
        const skillsGrid = document.getElementById('skills-grid');
        if (!skillsGrid) return;
        
        const filteredSkills = this.activeFilter === 'all' 
            ? portfolioData.skills 
            : portfolioData.skills.filter(skill => skill.category === this.activeFilter);
        
        skillsGrid.innerHTML = filteredSkills.map(skill => `
            <div class="skill-card" data-category="${skill.category}">
                <div class="skill-icon">${skill.icon}</div>
                <h3 class="skill-name">${skill.name}</h3>
            </div>
        `).join('');
        
        // Re-observe new elements
        const skillCards = skillsGrid.querySelectorAll('.skill-card');
        skillCards.forEach(card => {
            if (window.animationObserver) {
                window.animationObserver.observer.observe(card);
            }
        });
    }
    
    setFilter(filter) {
        this.activeFilter = filter;
        this.renderSkills();
        this.updateFilterButtons();
    }
    
    updateFilterButtons() {
        const filterButtons = document.querySelectorAll('.skills-filter .filter-btn');
        filterButtons.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-filter') === this.activeFilter);
        });
    }
    
    bindEvents() {
        const filterButtons = document.querySelectorAll('.skills-filter .filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');
                this.setFilter(filter);
            });
        });
    }
}

// Projects Filter
class ProjectsFilter {
    constructor() {
        this.activeFilter = 'all';
        this.init();
    }
    
    init() {
        this.renderProjects();
        this.bindEvents();
    }
    
    renderProjects() {
        const projectsGrid = document.getElementById('projects-grid');
        if (!projectsGrid) return;
        
        const filteredProjects = this.activeFilter === 'all' 
            ? portfolioData.projects 
            : portfolioData.projects.filter(project => project.category === this.activeFilter);
        
        projectsGrid.innerHTML = filteredProjects.map(project => `
            <div class="project-card" data-category="${project.category}">
                <div class="project-image">
                    ${project.image
                        ? `<img src="${project.image}" alt="${project.title} project screenshot" class="project-img">`
                        : `<div class="project-img project-img-placeholder" role="img" aria-label="${project.title} (no screenshot available)"><span aria-hidden="true">${project.title.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase()}</span></div>`}
                    ${project.github ? `<div class="project-overlay">
                        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="View ${project.title} on GitHub">
                            <i class="fab fa-github" aria-hidden="true"></i>
                        </a>
                    </div>` : ''}
                </div>
                <div class="project-content">
                    <div class="project-header">
                        <span class="project-category">${project.category.replace('-', ' ')}</span>
                    </div>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tech">
                        ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');
        
        // Re-observe new elements
        const projectCards = projectsGrid.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            if (window.animationObserver) {
                window.animationObserver.observer.observe(card);
            }
        });
    }
    
    setFilter(filter) {
        this.activeFilter = filter;
        this.renderProjects();
        this.updateFilterButtons();
    }
    
    updateFilterButtons() {
        const filterButtons = document.querySelectorAll('.projects-filter .filter-btn');
        filterButtons.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-filter') === this.activeFilter);
        });
    }
    
    bindEvents() {
        const filterButtons = document.querySelectorAll('.projects-filter .filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');
                this.setFilter(filter);
            });
        });
    }
}

// Navigation
class Navigation {
    constructor() {
        this.header = document.getElementById('header');
        this.navToggle = document.getElementById('nav-toggle');
        this.navMenu = document.getElementById('nav-menu');
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.handleScroll();
    }
    
    bindEvents() {
        // Scroll event for header background
        window.addEventListener('scroll', () => this.handleScroll());
        
        // Mobile menu toggle
        if (this.navToggle) {
            this.navToggle.addEventListener('click', () => this.toggleMobileMenu());
        }
        
        // Smooth scroll for navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => this.handleNavClick(e));
        });
        
        // Close mobile menu with Escape or when tapping outside it
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.navMenu.classList.contains('active')) {
                this.toggleMobileMenu();
                this.navToggle.focus();
            }
        });
        document.addEventListener('click', (e) => {
            if (this.navMenu.classList.contains('active') &&
                !this.navMenu.contains(e.target) && !this.navToggle.contains(e.target)) {
                this.toggleMobileMenu();
            }
        });

        // Smooth scroll for hero buttons
        const heroButtons = document.querySelectorAll('.hero-buttons a[href^="#"]');
        heroButtons.forEach(button => {
            button.addEventListener('click', (e) => this.handleNavClick(e));
        });
    }
    
    handleScroll() {
        if (window.scrollY > 50) {
            this.header.classList.add('scrolled');
        } else {
            this.header.classList.remove('scrolled');
        }
    }
    
    toggleMobileMenu() {
        this.navMenu.classList.toggle('active');
        const isOpen = this.navMenu.classList.contains('active');
        const icon = this.navToggle.querySelector('i');
        icon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
        this.navToggle.setAttribute('aria-expanded', String(isOpen));
        this.navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    }
    
    handleNavClick(e) {
        e.preventDefault();
        const targetId = e.currentTarget.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerHeight = this.header.offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (this.navMenu.classList.contains('active')) {
                this.toggleMobileMenu();
            }
        }
    }
}

// Contact Form
class ContactForm {
    constructor() {
        this.form = document.getElementById('contact-form');
        this.init();
    }
    
    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
    }
    
    buildMailto(data) {
        const body = [
            data.message.trim(),
            '',
            '---',
            'From: ' + data.name.trim(),
            'Reply-to: ' + data.email.trim()
        ].join('\n');

        return 'mailto:ashubshafqat@gmail.com'
            + '?subject=' + encodeURIComponent((data.subject || '').trim())
            + '&body=' + encodeURIComponent(body);
    }

    handleSubmit(e) {
        e.preventDefault();

        const mailto = this.buildMailto(Object.fromEntries(new FormData(this.form)));

        const status = document.getElementById('form-status');
        if (status) {
            status.textContent = 'Your email app should open with this message ready to send. If nothing opens, email me directly at ashubshafqat@gmail.com.';
            status.hidden = false;
        }
        window.location.href = mailto;
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme manager
    window.themeManager = new ThemeManager();
    
    // Initialize typing animation
    const typedElement = document.getElementById('typed-text');
    if (typedElement) {
        const texts = ['AI Engineer','Full Stack Software Developer','Software Engineering Graduate','Explorer'];
        window.typingAnimation = new TypingAnimation(typedElement, texts);
    }
    
    // Initialize animation observer
    window.animationObserver = new AnimationObserver();
    
    // Initialize filters
    window.skillsFilter = new SkillsFilter();
    window.projectsFilter = new ProjectsFilter();
    
    // Initialize navigation
    window.navigation = new Navigation();
    
    // Initialize contact form
    window.contactForm = new ContactForm();

    // Initialize spaceship starfield background
    window.starfield = new StarfieldBackground('starfield-canvas');
    
    // Add fade-in animation to sections
    const sections = document.querySelectorAll('.section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                sectionObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
});


// Spaceship Starfield Background
class StarfieldBackground {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.stars = [];
        this.streaks = [];
        this.nebulae = [];
        this.shootingStars = [];
        this.time = 0;
        this.mouse = { x: 0, y: 0, tx: 0, ty: 0 };
        this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.resize();
        this.initScene();
        window.addEventListener('resize', () => {
            this.resize();
            this.initScene();
        });
        window.addEventListener('pointermove', (e) => {
            this.mouse.tx = (e.clientX / this.width - 0.5) * 2;
            this.mouse.ty = (e.clientY / this.height - 0.5) * 2;
        }, { passive: true });
        this.drawFrame();
        if (!this.reducedMotion) {
            this.animate();
        }
    }

    resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = Math.floor(this.width * dpr);
        this.canvas.height = Math.floor(this.height * dpr);
        this.canvas.style.width = this.width + 'px';
        this.canvas.style.height = this.height + 'px';
        this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        this.cx = this.width / 2;
        this.cy = this.height / 2;
    }

    initScene() {
        // 3 parallax layers of twinkling stars
        const count = Math.min(280, Math.floor((this.width * this.height) / 5200));
        this.stars = Array.from({ length: count }, () => {
            const depth = Math.random(); // 0 = far, 1 = near
            return {
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                r: 0.4 + depth * 1.9,
                a: 0.25 + depth * 0.65,
                depth,
                driftX: (Math.random() - 0.5) * (0.08 + depth * 0.16),
                driftY: -(0.04 + depth * 0.14),
                twinkle: Math.random() * Math.PI * 2,
                twinkleSpeed: Math.random() * 0.032 + 0.01,
                hue: Math.random() < 0.25 ? '#a5b4fc' : (Math.random() < 0.5 ? '#5eead4' : '#f1f5f9')
            };
        });

        // Drifting cosmic nebula clouds
        this.nebulae = [
            { x: 0.18, y: 0.22, r: 0.34, darkRgb: '79, 70, 229',  lightRgb: '99, 102, 241', speed: 0.00035, phase: 0 },
            { x: 0.82, y: 0.68, r: 0.38, darkRgb: '15, 118, 110', lightRgb: '20, 184, 166', speed: 0.00028, phase: 2.1 },
            { x: 0.52, y: 0.12, r: 0.28, darkRgb: '14, 165, 233', lightRgb: '56, 189, 248', speed: 0.00042, phase: 4.3 }
        ];

        // Rich outward warp-speed starlight streams
        const streakCount = Math.min(85, Math.max(46, Math.floor(this.width / 18)));
        this.streaks = Array.from({ length: streakCount }, () => this.makeStreak(true));

        // Sleek cruising spacecraft / starfighters across parallax depths
        const shipCount = this.width < 640 ? 2 : 4;
        this.ships = Array.from({ length: shipCount }, (_, i) => this.makeShip(i, true));
    }

    makeShip(index, randomX = false) {
        const dir = index % 2 === 0 ? 1 : -1;
        const scale = 0.65 + (index % 3) * 0.28;
        const speed = (0.48 + (index % 3) * 0.24) * dir;
        const bandY = [0.22, 0.48, 0.72, 0.34][index % 4];
        return {
            x: randomX ? Math.random() * this.width : (dir > 0 ? -90 : this.width + 90),
            baseY: this.height * bandY + (Math.random() - 0.5) * 60,
            y: this.height * bandY,
            dir,
            scale,
            speed,
            phase: Math.random() * Math.PI * 2,
            amp: 8 + Math.random() * 12,
            tilt: dir > 0 ? -0.05 : 0.05,
            trailColor: index % 2 === 0 ? '94, 234, 212' : '165, 180, 252'
        };
    }

    drawSpaceships(ctx, isDark) {
        if (!this.ships) return;
        for (let i = 0; i < this.ships.length; i++) {
            const sh = this.ships[i];
            if (!this.reducedMotion) {
                sh.x += sh.speed;
                sh.phase += 0.012;
                sh.y = sh.baseY + Math.sin(sh.phase) * sh.amp;
                if (sh.dir > 0 && sh.x > this.width + 110) {
                    this.ships[i] = this.makeShip(i, false);
                } else if (sh.dir < 0 && sh.x < -110) {
                    this.ships[i] = this.makeShip(i, false);
                }
            }

            const sx = sh.x - this.mouse.x * (10 * sh.scale);
            const sy = sh.y - this.mouse.y * (8 * sh.scale);

            ctx.save();
            ctx.translate(sx, sy);
            ctx.rotate(sh.tilt + Math.cos(sh.phase) * 0.03 * sh.dir);
            ctx.scale(sh.dir * sh.scale, sh.scale);

            // Ion thruster exhaust trail
            const trailLen = 58 + Math.sin(this.time * 0.018 + i) * 10;
            const tGrad = ctx.createLinearGradient(-trailLen, 0, -10, 0);
            const rgb = isDark ? sh.trailColor : '79, 70, 229';
            tGrad.addColorStop(0, `rgba(${rgb}, 0)`);
            tGrad.addColorStop(0.65, `rgba(${rgb}, ${isDark ? 0.28 : 0.16})`);
            tGrad.addColorStop(1, `rgba(${rgb}, ${isDark ? 0.72 : 0.42})`);
            ctx.fillStyle = tGrad;
            ctx.beginPath();
            ctx.moveTo(-10, -2.5);
            ctx.lineTo(-trailLen, 0);
            ctx.lineTo(-10, 2.5);
            ctx.closePath();
            ctx.fill();

            // Thruster core glow
            ctx.beginPath();
            ctx.arc(-11, 0, 3.2, 0, Math.PI * 2);
            ctx.fillStyle = isDark ? 'rgba(224, 242, 254, 0.92)' : 'rgba(15, 118, 110, 0.7)';
            ctx.fill();

            // Sleek delta starfighter fuselage
            ctx.globalAlpha = isDark ? 0.85 : 0.48;
            ctx.beginPath();
            ctx.moveTo(19, 0);
            ctx.lineTo(3, -4.5);
            ctx.lineTo(-11, -11);
            ctx.lineTo(-7, -2.8);
            ctx.lineTo(-11, 0);
            ctx.lineTo(-7, 2.8);
            ctx.lineTo(-11, 11);
            ctx.lineTo(3, 4.5);
            ctx.closePath();

            const hull = ctx.createLinearGradient(-11, -10, 18, 4);
            if (isDark) {
                hull.addColorStop(0, '#334155');
                hull.addColorStop(0.5, '#cbd5e1');
                hull.addColorStop(1, '#f8fafc');
            } else {
                hull.addColorStop(0, '#4f46e5');
                hull.addColorStop(1, '#0f766e');
            }
            ctx.fillStyle = hull;
            ctx.fill();

            // Cockpit canopy accent
            ctx.beginPath();
            ctx.ellipse(5, 0, 4.5, 1.8, 0, 0, Math.PI * 2);
            ctx.fillStyle = isDark ? '#5eead4' : '#e0e7ff';
            ctx.fill();

            ctx.restore();
        }
    }

    drawSatellite(ctx, isDark, px, py, pr) {
        const ang = this.time * 0.00055;
        const sx = px + Math.cos(ang) * (pr * 2.55);
        const sy = py + Math.sin(ang) * (pr * 0.85);
        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(ang * 0.4);
        ctx.globalAlpha = isDark ? 0.78 : 0.45;
        // Twin solar panels
        ctx.fillStyle = isDark ? '#38bdf8' : '#4f46e5';
        ctx.fillRect(-13, -2.5, 8, 5);
        ctx.fillRect(5, -2.5, 8, 5);
        // Core body
        ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
        ctx.fillRect(-3.5, -3.5, 7, 7);
        // Blinking beacon
        const blink = 0.4 + 0.6 * Math.abs(Math.sin(this.time * 0.004));
        ctx.beginPath();
        ctx.arc(0, -6.5, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(94, 234, 212, ${blink})`;
        ctx.fill();
        ctx.restore();
    }

    makeStreak(randomDist = false) {
        const angle = Math.random() * Math.PI * 2;
        const maxR = Math.hypot(this.width, this.height) * 0.65;
        const dist = randomDist ? Math.random() * maxR : Math.random() * 70 + 18;
        return {
            angle,
            dist,
            speed: Math.random() * 1.45 + 0.45,
            len: Math.random() * 34 + 12,
            width: Math.random() * 1.1 + 0.7,
            tint: Math.random() < 0.42 ? '94, 234, 212' : (Math.random() < 0.78 ? '165, 180, 252' : '224, 242, 254')
        };
    }

    spawnShootingStar() {
        this.shootingStars.push({
            x: Math.random() * this.width * 0.85,
            y: Math.random() * this.height * 0.42,
            vx: Math.random() * 7 + 10,
            vy: Math.random() * 3.5 + 3.5,
            life: 1,
            decay: Math.random() * 0.01 + 0.013,
            len: Math.random() * 5 + 8
        });
    }

    drawRingedPlanet(ctx, isDark) {
        const px = this.width * (this.width < 640 ? 0.80 : 0.90) + Math.sin(this.time * 0.00035) * 10 - this.mouse.x * 14;
        const py = this.height * (this.width < 640 ? 0.16 : 0.15) + Math.cos(this.time * 0.00028) * 7 - this.mouse.y * 10;
        const pr = Math.max(15, Math.min(30, this.width * 0.024));

        ctx.save();
        ctx.translate(px, py);

        // Soft ambient atmospheric halo
        const halo = ctx.createRadialGradient(0, 0, pr * 0.8, 0, 0, pr * 3.0);
        if (isDark) {
            halo.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
            halo.addColorStop(0.45, 'rgba(79, 70, 229, 0.12)');
            halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        } else {
            halo.addColorStop(0, 'rgba(79, 70, 229, 0.14)');
            halo.addColorStop(1, 'rgba(79, 70, 229, 0)');
        }
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, 0, pr * 3.0, 0, Math.PI * 2);
        ctx.fill();

        // Outer delicate orbital track (dashed)
        ctx.save();
        ctx.rotate(-0.32);
        ctx.setLineDash([4, 7]);
        ctx.beginPath();
        ctx.ellipse(0, 0, pr * 2.85, pr * 0.86, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.22)' : 'rgba(79, 70, 229, 0.16)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);

        // Back multi-band thin rings
        for (const [rx, ry, lw, alpha] of [
            [2.05, 0.44, 1.4, isDark ? 0.42 : 0.26],
            [1.76, 0.37, 2.4, isDark ? 0.32 : 0.20],
            [1.52, 0.32, 1.0, isDark ? 0.50 : 0.30]
        ]) {
            ctx.beginPath();
            ctx.ellipse(0, 0, pr * rx, pr * ry, 0, Math.PI, Math.PI * 2);
            ctx.strokeStyle = isDark
                ? `rgba(165, 180, 252, ${alpha})`
                : `rgba(79, 70, 229, ${alpha})`;
            ctx.lineWidth = lw;
            ctx.stroke();
        }
        ctx.restore();

        // Planet sphere with smooth crescent limb & shadow terminator
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, pr, 0, Math.PI * 2);
        ctx.clip();

        const body = ctx.createRadialGradient(-pr * 0.45, -pr * 0.4, pr * 0.1, 0, 0, pr * 1.15);
        if (isDark) {
            body.addColorStop(0, '#bae6fd');
            body.addColorStop(0.28, '#38bdf8');
            body.addColorStop(0.58, '#312e81');
            body.addColorStop(1, '#030712');
        } else {
            body.addColorStop(0, '#e0e7ff');
            body.addColorStop(0.42, '#6366f1');
            body.addColorStop(0.78, '#3730a3');
            body.addColorStop(1, '#1e1b4b');
        }
        ctx.globalAlpha = isDark ? 0.92 : 0.42;
        ctx.fillStyle = body;
        ctx.fillRect(-pr, -pr, pr * 2, pr * 2);

        // Subtle atmospheric bands
        ctx.rotate(-0.32);
        ctx.fillStyle = isDark ? 'rgba(94, 234, 212, 0.12)' : 'rgba(255, 255, 255, 0.16)';
        ctx.fillRect(-pr * 1.2, -pr * 0.18, pr * 2.4, pr * 0.12);
        ctx.fillRect(-pr * 1.2, pr * 0.16, pr * 2.4, pr * 0.08);
        ctx.restore();

        // Crisp rim highlight on lit edge
        ctx.beginPath();
        ctx.arc(0, 0, pr, Math.PI * 0.95, Math.PI * 1.82);
        ctx.strokeStyle = isDark ? 'rgba(186, 230, 253, 0.65)' : 'rgba(99, 102, 241, 0.35)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Front multi-band thin rings
        ctx.save();
        ctx.rotate(-0.32);
        for (const [rx, ry, lw, alpha] of [
            [2.05, 0.44, 1.4, isDark ? 0.56 : 0.32],
            [1.76, 0.37, 2.4, isDark ? 0.38 : 0.22],
            [1.52, 0.32, 1.0, isDark ? 0.62 : 0.36]
        ]) {
            ctx.beginPath();
            ctx.ellipse(0, 0, pr * rx, pr * ry, 0, 0, Math.PI);
            ctx.strokeStyle = isDark
                ? `rgba(94, 234, 212, ${alpha})`
                : `rgba(15, 118, 110, ${alpha})`;
            ctx.lineWidth = lw;
            ctx.stroke();
        }
        ctx.restore();

        // Tiny glowing moon orbiting the outer dashed track
        const mAng = this.time * 0.0005 + 1.2;
        const mRot = -0.32;
        const mxLocal = Math.cos(mAng) * (pr * 2.85);
        const myLocal = Math.sin(mAng) * (pr * 0.86);
        const mx = mxLocal * Math.cos(mRot) - myLocal * Math.sin(mRot);
        const my = mxLocal * Math.sin(mRot) + myLocal * Math.cos(mRot);
        ctx.beginPath();
        ctx.arc(mx, my, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? '#e0f2fe' : '#4f46e5';
        ctx.fill();

        ctx.restore();

        // Orbiting satellite around the ringed planet
        this.drawSatellite(ctx, isDark, px, py, pr);
    }

    drawFrame() {
        const ctx = this.ctx;
        const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
        this.time += 16.6;

        // Smooth mouse parallax interpolation
        this.mouse.x += (this.mouse.tx - this.mouse.x) * 0.04;
        this.mouse.y += (this.mouse.ty - this.mouse.y) * 0.04;

        ctx.clearRect(0, 0, this.width, this.height);

        // 1. Drifting cosmic nebula clouds
        for (const n of this.nebulae) {
            const nx = (n.x + Math.sin(this.time * n.speed + n.phase) * 0.045) * this.width - this.mouse.x * 12;
            const ny = (n.y + Math.cos(this.time * n.speed * 0.8 + n.phase) * 0.04) * this.height - this.mouse.y * 10;
            const nr = n.r * Math.max(this.width, this.height);
            const g = ctx.createRadialGradient(nx, ny, 0, nx, ny, nr);
            const rgb = isDark ? n.darkRgb : n.lightRgb;
            const peak = isDark ? 0.16 : 0.09;
            g.addColorStop(0, `rgba(${rgb}, ${peak})`);
            g.addColorStop(0.55, `rgba(${rgb}, ${peak * 0.35})`);
            g.addColorStop(1, `rgba(${rgb}, 0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(nx, ny, nr, 0, Math.PI * 2);
            ctx.fill();
        }

        // 2. Subtle ringed planet
        this.drawRingedPlanet(ctx, isDark);

        // 3. Multi-depth twinkling starfield
        for (const s of this.stars) {
            s.twinkle += s.twinkleSpeed;
            if (!this.reducedMotion) {
                s.x += s.driftX;
                s.y += s.driftY;
                if (s.x < -4) s.x = this.width + 4;
                if (s.x > this.width + 4) s.x = -4;
                if (s.y < -4) s.y = this.height + 4;
            }
            const px = s.x - this.mouse.x * (s.depth * 18);
            const py = s.y - this.mouse.y * (s.depth * 14);
            const alpha = s.a * (0.55 + 0.45 * Math.sin(s.twinkle));

            ctx.beginPath();
            ctx.arc(px, py, s.r, 0, Math.PI * 2);
            if (isDark) {
                ctx.fillStyle = s.hue;
                ctx.globalAlpha = alpha;
            } else {
                ctx.fillStyle = s.hue === '#f1f5f9' ? '#4338ca' : (s.hue === '#a5b4fc' ? '#4f46e5' : '#0d9488');
                ctx.globalAlpha = alpha * 0.52;
            }
            ctx.fill();

            // Soft halo on bright near stars in dark mode
            if (isDark && s.depth > 0.85) {
                ctx.beginPath();
                ctx.arc(px, py, s.r * 2.8, 0, Math.PI * 2);
                ctx.globalAlpha = alpha * 0.16;
                ctx.fill();
            }
        }
        ctx.globalAlpha = 1;

        // 4. Outward warp-speed starlight streams (starship viewport effect)
        const maxR = Math.hypot(this.width, this.height) * 0.68;
        const vcx = this.cx - this.mouse.x * 22;
        const vcy = this.cy - this.mouse.y * 16;
        for (let i = 0; i < this.streaks.length; i++) {
            const st = this.streaks[i];
            const px = vcx + Math.cos(st.angle) * st.dist;
            const py = vcy + Math.sin(st.angle) * st.dist;
            const tail = Math.min(st.len * (1 + st.dist / 600), st.dist * 0.18);
            const tx = vcx + Math.cos(st.angle) * Math.max(0, st.dist - tail);
            const ty = vcy + Math.sin(st.angle) * Math.max(0, st.dist - tail);
            const fade = Math.min(1, st.dist / 180) * (isDark ? 0.44 : 0.28);

            const grad = ctx.createLinearGradient(tx, ty, px, py);
            const rgb = isDark ? st.tint : '67, 56, 202';
            grad.addColorStop(0, `rgba(${rgb}, 0)`);
            grad.addColorStop(1, `rgba(${rgb}, ${fade})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = isDark ? st.width * 1.15 : st.width;
            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.lineTo(px, py);
            ctx.stroke();

            if (!this.reducedMotion) {
                st.dist += st.speed * (1 + st.dist / 320);
                if (st.dist > maxR) {
                    this.streaks[i] = this.makeStreak(false);
                }
            }
        }

        // 5. Frequent shooting stars / meteors in both themes
        if (!this.reducedMotion) {
            if (this.shootingStars.length < 2 && Math.random() < 0.012) {
                this.spawnShootingStar();
            }
            for (let i = this.shootingStars.length - 1; i >= 0; i--) {
                const ss = this.shootingStars[i];
                const grad = ctx.createLinearGradient(
                    ss.x - ss.vx * ss.len, ss.y - ss.vy * ss.len, ss.x, ss.y
                );
                if (isDark) {
                    grad.addColorStop(0, 'rgba(94, 234, 212, 0)');
                    grad.addColorStop(0.65, `rgba(165, 180, 252, ${ss.life * 0.45})`);
                    grad.addColorStop(1, `rgba(255, 255, 255, ${ss.life * 0.92})`);
                } else {
                    grad.addColorStop(0, 'rgba(79, 70, 229, 0)');
                    grad.addColorStop(1, `rgba(15, 118, 110, ${ss.life * 0.58})`);
                }
                ctx.strokeStyle = grad;
                ctx.lineWidth = isDark ? 2.1 : 1.7;
                ctx.beginPath();
                ctx.moveTo(ss.x - ss.vx * ss.len, ss.y - ss.vy * ss.len);
                ctx.lineTo(ss.x, ss.y);
                ctx.stroke();

                // Bright meteor head
                ctx.beginPath();
                ctx.arc(ss.x, ss.y, isDark ? 2.2 : 1.7, 0, Math.PI * 2);
                ctx.fillStyle = isDark ? `rgba(255,255,255,${ss.life})` : `rgba(15,118,110,${ss.life * 0.7})`;
                ctx.fill();

                ss.x += ss.vx;
                ss.y += ss.vy;
                ss.life -= ss.decay;
                if (ss.life <= 0 || ss.x > this.width + 160 || ss.y > this.height + 160) {
                    this.shootingStars.splice(i, 1);
                }
            }
        }

        // 6. Sleek cruising spacecraft / starfighters
        this.drawSpaceships(ctx, isDark);
    }

    animate() {
        this.drawFrame();
        requestAnimationFrame(() => this.animate());
    }
}
