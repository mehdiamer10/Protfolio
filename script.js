document.addEventListener('DOMContentLoaded', () => {
    // Translation Dictionary
    const translations = {
        ar: {
            nav_home: 'الرئيسية', nav_about: 'عني', nav_skills: 'المهارات', nav_experience: 'الخبرة', nav_contact: 'تواصل معي',
            hero_title: 'مرحباً، أنا <span class="highlight">مهدي عامر</span>',
            hero_sub: 'مطور برمجيات خبير بـ 16 لغة برمجة، صاحب خبرة عالمية وشهادة من كوريا الجنوبية.',
            btn_contact: 'تواصل معي', btn_skills: 'اكتشف مهاراتي',
            about_title: 'عن مسيرتي',
            cert_title: 'شهادة كوريا الجنوبية',
            cert_desc: 'فخور بحصولي على شهادة تخصصية من كوريا الجنوبية، والتي تعكس التزامي بالمعايير العالمية في تطوير البرمجيات.',
            exp_title: 'خبرة دولية',
            exp_desc: 'عملت في عدة شركات تقنية رائدة، حيث ساهمت في بناء أنظمة معقدة وحلول برمجية مبتكرة.',
            skills_title: 'اللغات الـ 16 التي أتقنها',
            timeline_title: 'محطات في مسيرتي',
            job1_time: '2023 - الحاضر', job1_title: 'مطور أول - Global Tech', job1_desc: 'قيادة فريق التطوير وبناء تطبيقات سحابية قابلة للتوسع.',
            job2_time: '2021 - 2023', job2_title: 'مهندس برمجيات - Innovation Hub', job2_desc: 'تطوير أنظمة الذكاء الاصطناعي ومعالجة البيانات الضخمة.',
            job3_time: '2019 - 2021', job3_title: 'مطور واجهات - Creative Systems', job3_desc: 'تصميم وتنفيذ واجهات مستخدم تفاعلية وعالية الأداء.',
            footer_title: 'لنعمل معاً', footer_sub: 'هل لديك مشروع طموح؟ أنا هنا لتحويله إلى حقيقة.',
            footer_copy: 'مهدي عامر. جميع الحقوق محفوظة.',
            other_langs: 'ولغات أخرى...'
        },
        en: {
            nav_home: 'Home', nav_about: 'About', nav_skills: 'Skills', nav_experience: 'Experience', nav_contact: 'Contact',
            hero_title: "Hi, I'm <span class='highlight'>Mehdi Amer</span>",
            hero_sub: 'Expert software developer proficient in 16 languages, with global experience and a South Korean certification.',
            btn_contact: 'Contact Me', btn_skills: 'View My Skills',
            about_title: 'My Journey',
            cert_title: 'South Korea Certificate',
            cert_desc: 'Proud holder of a specialized certification from South Korea, reflecting my commitment to international software standards.',
            exp_title: 'International Experience',
            exp_desc: 'Worked at leading tech firms, contributing to building complex systems and innovative software solutions.',
            skills_title: '16 Programming Languages',
            timeline_title: 'Career Milestones',
            job1_time: '2023 - Present', job1_title: 'Senior Developer - Global Tech', job1_desc: 'Leading development teams and building scalable cloud applications.',
            job2_time: '2021 - 2023', job2_title: 'Software Engineer - Innovation Hub', job2_desc: 'Developing AI systems and processing big data.',
            job3_time: '2019 - 2021', job3_title: 'Frontend Developer - Creative Systems', job3_desc: 'Designing and implementing interactive, high-performance user interfaces.',
            footer_title: "Let's Work Together", footer_sub: 'Have an ambitious project? I am here to turn it into reality.',
            footer_copy: 'Mehdi Amer. All rights reserved.',
            other_langs: 'And others...'
        },
        zh: {
            nav_home: '首页', nav_about: '关于', nav_skills: '技能', nav_experience: '经历', nav_contact: '联系',
            hero_title: '你好，我是 <span class="highlight">Mehdi Amer</span>',
            hero_sub: '精通 16 种编程语言的软件开发专家，具有全球工作经验并获得韩国专业认证。',
            btn_contact: '联系我', btn_skills: '查看技能',
            about_title: '我的历程',
            cert_title: '韩国专业认证',
            cert_desc: '荣获韩国专业认证，体现了我对国际软件开发标准的追求与承诺。',
            exp_title: '国际经验',
            exp_desc: '曾在领先的技术公司工作，致力于构建复杂系统和创新软件解决方案。',
            skills_title: '我精通的 16 种语言',
            timeline_title: '职业里程碑',
            job1_time: '2023 - 至今', job1_title: '高级开发人员 - Global Tech', job1_desc: '领导开发团队并构建可扩展云应用程序。',
            job2_time: '2021 - 2023', job2_title: '软件工程师 - Innovation Hub', job2_desc: '开发人工智能系统并处理大数据。',
            job3_time: '2019 - 2021', job3_title: '前端开发人员 - Creative Systems', job3_desc: '设计和实现高性能交互式用户界面。',
            footer_title: '让我们合作', footer_sub: '有一个宏伟的项目？我在这里为您实现。',
            footer_copy: 'Mehdi Amer. 版权所有。',
            other_langs: '以及其他...'
        }
    };

    function setLanguage(lang) {
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });

        // Update Skills section specifically for the "Other" card
        updateSkillsUI(lang);
    }

    // Initialize Lucide Icons
    lucide.createIcons();

    // Enhanced Loader Transition
    const loader = document.querySelector('.loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('loaded');
            // Allow scroll after loader is gone
            document.body.style.overflow = 'auto';
        }, 2000); // 2 second intro
    });

    // Disable scroll during loader
    document.body.style.overflow = 'hidden';

    const skills = [
        { name: 'Python', icon: 'code-2' },
        { name: 'JavaScript', icon: 'terminal' },
        { name: 'HTML5', icon: 'file-code' },
        { name: 'CSS3', icon: 'palette' },
        { name: 'C++', icon: 'cpu' },
        { name: 'Java', icon: 'coffee' },
        { name: 'C#', icon: 'hash' },
        { name: 'PHP', icon: 'globe' },
        { name: 'Ruby', icon: 'gem' },
        { name: 'Swift', icon: 'smartphone' },
        { name: 'Go', icon: 'zap' },
        { name: 'Rust', icon: 'shield' },
        { name: 'TypeScript', icon: 'type' },
        { name: 'SQL', icon: 'database' },
        { name: 'Kotlin', icon: 'layers' },
        { name: 'Dart', icon: 'target' }
    ];

    function updateSkillsUI(lang) {
        const skillsContainer = document.getElementById('skills-container');
        skillsContainer.innerHTML = '';
        
        skills.forEach(skill => {
            const card = document.createElement('div');
            card.className = 'skill-card glass scroll-animate fade-up active';
            card.innerHTML = `
                <i data-lucide="${skill.icon}"></i>
                <span>${skill.name}</span>
            `;
            skillsContainer.appendChild(card);
        });

        // Add Other Card
        const otherCard = document.createElement('div');
        otherCard.className = 'skill-card glass scroll-animate fade-up active';
        otherCard.innerHTML = `
            <i data-lucide="plus-circle"></i>
            <span>${translations[lang].other_langs}</span>
        `;
        skillsContainer.appendChild(otherCard);
        
        lucide.createIcons();
    }

    // Language switcher event
    document.getElementById('lang-select').addEventListener('change', (e) => {
        setLanguage(e.target.value);
    });

    // Default language
    setLanguage('en');

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-animate, .glass, .timeline-item').forEach(el => {
        el.classList.add('fade-up');
        observer.observe(el);
    });

    // Mobile Menu Toggle (Basic)
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    menuBtn.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        if(navLinks.style.display === 'flex') {
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'var(--background)';
            navLinks.style.padding = '2rem';
        }
    });
});

// Extra CSS for Animations in JS
const style = document.createElement('style');
style.textContent = `
    .fade-up {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .fade-up.active {
        opacity: 1;
        transform: translateY(0);
    }
    .fade-in {
        animation: fadeIn 1.2s ease forwards;
    }
    .fade-in-delay {
        opacity: 0;
        animation: fadeIn 1.2s ease 0.4s forwards;
    }
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);
