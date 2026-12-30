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
        this.shootingStar = null;
        this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.resize();
        this.initStars();
        window.addEventListener('resize', () => this.resize());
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

    initStars() {
        const count = Math.min(180, Math.floor((this.width * this.height) / 9000));
        this.stars = Array.from({ length: count }, () => ({
            x: Math.random() * this.width,
            y: Math.random() * this.height,
            r: Math.random() * 1.5 + 0.35,
            a: Math.random() * 0.65 + 0.25,
            twinkle: Math.random() * Math.PI * 2,
            twinkleSpeed: Math.random() * 0.025 + 0.008,
            hue: Math.random() < 0.22 ? '#818cf8' : (Math.random() < 0.4 ? '#5eead4' : '#e2e8f0')
        }));

        const streakCount = 42;
        this.streaks = Array.from({ length: streakCount }, () => this.makeStreak(true));
    }

    makeStreak(randomDist = false) {
        const angle = Math.random() * Math.PI * 2;
        const maxR = Math.hypot(this.width, this.height) * 0.6;
        const dist = randomDist ? Math.random() * maxR : Math.random() * 60 + 20;
        return {
            angle,
            dist,
            speed: Math.random() * 0.95 + 0.35,
            len: Math.random() * 18 + 8,
            tint: Math.random() < 0.4 ? '94, 234, 212' : '165, 180, 252'
        };
    }

    spawnShootingStar() {
        this.shootingStar = {
            x: Math.random() * this.width * 0.7,
            y: Math.random() * this.height * 0.35,
            vx: Math.random() * 6 + 9,
            vy: Math.random() * 3 + 3.5,
            life: 1,
            decay: 0.018
        };
    }

    drawFrame() {
        const ctx = this.ctx;
        const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
        ctx.clearRect(0, 0, this.width, this.height);

        // Twinkling starfield
        for (const s of this.stars) {
            s.twinkle += s.twinkleSpeed;
            const alpha = s.a * (0.65 + 0.35 * Math.sin(s.twinkle));
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            if (isDark) {
                ctx.fillStyle = s.hue;
                ctx.globalAlpha = alpha;
            } else {
                ctx.fillStyle = s.hue === '#e2e8f0' ? '#4338ca' : (s.hue === '#818cf8' ? '#4f46e5' : '#0d9488');
                ctx.globalAlpha = alpha * 0.55;
            }
            ctx.fill();
        }
        ctx.globalAlpha = 1;

        // Subtle outward warp streaks (starship viewport effect)
        const maxR = Math.hypot(this.width, this.height) * 0.65;
        for (let i = 0; i < this.streaks.length; i++) {
            const st = this.streaks[i];
            const px = this.cx + Math.cos(st.angle) * st.dist;
            const py = this.cy + Math.sin(st.angle) * st.dist;
            const tail = Math.min(st.len, st.dist * 0.14);
            const tx = this.cx + Math.cos(st.angle) * Math.max(0, st.dist - tail);
            const ty = this.cy + Math.sin(st.angle) * Math.max(0, st.dist - tail);
            const fade = Math.min(1, st.dist / 220) * (isDark ? 0.36 : 0.24);

            const grad = ctx.createLinearGradient(tx, ty, px, py);
            const rgb = isDark ? st.tint : '67, 56, 202';
            grad.addColorStop(0, `rgba(${rgb}, 0)`);
            grad.addColorStop(1, `rgba(${rgb}, ${fade})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = isDark ? 1.25 : 1;
            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.lineTo(px, py);
            ctx.stroke();

            if (!this.reducedMotion) {
                st.dist += st.speed * (1 + st.dist / 420);
                if (st.dist > maxR) {
                    this.streaks[i] = this.makeStreak(false);
                }
            }
        }

        // Occasional shooting star in both themes
        if (!this.reducedMotion) {
            if (!this.shootingStar && Math.random() < 0.004) {
                this.spawnShootingStar();
            }
            if (this.shootingStar) {
                const ss = this.shootingStar;
                const grad = ctx.createLinearGradient(
                    ss.x - ss.vx * 8, ss.y - ss.vy * 8, ss.x, ss.y
                );
                if (isDark) {
                    grad.addColorStop(0, 'rgba(94, 234, 212, 0)');
                    grad.addColorStop(1, `rgba(224, 242, 254, ${ss.life * 0.85})`);
                } else {
                    grad.addColorStop(0, 'rgba(79, 70, 229, 0)');
                    grad.addColorStop(1, `rgba(15, 118, 110, ${ss.life * 0.55})`);
                }
                ctx.strokeStyle = grad;
                ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.moveTo(ss.x - ss.vx * 8, ss.y - ss.vy * 8);
                ctx.lineTo(ss.x, ss.y);
                ctx.stroke();

                ss.x += ss.vx;
                ss.y += ss.vy;
                ss.life -= ss.decay;
                if (ss.life <= 0 || ss.x > this.width + 120 || ss.y > this.height + 120) {
                    this.shootingStar = null;
                }
            }
        }
    }

    animate() {
        this.drawFrame();
        requestAnimationFrame(() => this.animate());
    }
}
