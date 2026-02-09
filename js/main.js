/* ===================================
   Mohamed Yusri Portfolio - Main JavaScript
   =================================== */

// Google Apps Script URL (User will need to replace this after deployment)
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwVw1U1JT63ZS-JeGrbXwJI7jB1vS2SDGDU6UAmi-XFaFJgLTzoY8fqrlUkoCl5zivM/exec';


// ===== Scroll Progress Bar (Disabled - now using liquid fill button) =====
function initScrollProgress() {
    // Old progress bar is disabled - using liquid fill back-to-top button instead
    const scrollProgress = document.getElementById('scroll-progress');
    if (scrollProgress) {
        scrollProgress.style.display = 'none';
    }
}

// ===== Enhanced Scroll Reveal Animation =====
function initScrollReveal() {
    const sections = document.querySelectorAll('.section');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    sections.forEach(section => {
        section.classList.add('reveal');
        revealObserver.observe(section);
    });
}

// ===== Parallax Effect for Floating Shapes =====
function initParallaxShapes() {
    const shapes = document.querySelectorAll('.shape');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        shapes.forEach((shape, index) => {
            const speed = 0.1 + (index * 0.05);
            const yPos = scrollY * speed;
            shape.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// ===== Enhanced AOS Configuration =====
function initEnhancedAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'ease-out-cubic',
            once: true,
            mirror: false,
            offset: 100,
            delay: 0,
            anchorPlacement: 'top-bottom'
        });
    }
}

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initLoader();
    initNavbar();
    initThemeSwitcher();
    initLanguageSwitcher();
    initParticles();
    initTypedText();
    initCounterAnimation();
    initPortfolioFilter();
    initTestimonialsSlider();
    initScrollAnimations();
    initBackToTop();
    initSmoothScroll();
    initLightbox();
    initAOS();
    initEnhancedAOS();
    initScrollProgress();
    initScrollReveal();
    initParallaxShapes();
    initAboutTypewriter();
    initOrbitAnimation(); // Initialize 3D orbit animation
    initReviewModal(); // Initialize Review Modal
    initRatingGlowAnimation(); // Initialize rating buttons glow animation
    initFooterDescAnimation(); // Initialize footer description animation
    
    // Update footer waves color on initial load
    setTimeout(updateFooterWavesColor, 100);
    
    // Set current year dynamically
    const currentYearEl = document.getElementById('current-year');
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }
    
    // Auto-calculate years of experience (started in 2022)
    const experienceStartYear = 2022;
    const yearsOfExperience = new Date().getFullYear() - experienceStartYear;
    
    // Update hero stats counter
    const expCounter = document.querySelector('.stat-number[data-count]');
    document.querySelectorAll('.stat-number').forEach(el => {
        if (el.closest('.stat-item') && el.closest('.stat-item').querySelector('[data-i18n="hero.stats.experience"]')) {
            el.setAttribute('data-count', yearsOfExperience);
        }
    });
    
    // Update about section experience badge
    const expNumberEl = document.querySelector('.exp-number');
    if (expNumberEl) {
        expNumberEl.innerHTML = yearsOfExperience + '<span class="plus">+</span>';
    }
    
    // Initialize i18n
    window.i18n.init();
});

// ===== Language Detection Function =====
function detectLanguage(text) {
    if (!text || text.trim() === '') return 'en';
    
    // Count Arabic characters
    const arabicRegex = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g;
    const arabicMatches = text.match(arabicRegex) || [];
    
    // Count Latin characters
    const latinRegex = /[a-zA-Z]/g;
    const latinMatches = text.match(latinRegex) || [];
    
    // If more Arabic characters than Latin, it's Arabic
    return arabicMatches.length > latinMatches.length ? 'ar' : 'en';
}

// ===== Loader =====
function initLoader() {
    const loader = document.getElementById('loader');
    
    // Update loader logo based on saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    const loaderLogo = document.getElementById('loaderLogo');
    if (loaderLogo) {
        // Each theme uses its own logo
        const logoMap = {
            'dark': 'images/logo-gold.png',
            'light': 'images/logo-gold.png',
            'navy': 'images/logo-navy.png',
            'gray': 'images/logo-gray.png',
            'warm': 'images/logo-warm.png',
            'indigo': 'images/logo-indigo.png',
            'emerald': 'images/logo-emerald.png'
        };
        loaderLogo.src = logoMap[savedTheme] || 'images/logo-gold.png';
    }
    
    // Hide loader after page loads or after timeout (whichever comes first)
    function hideLoader() {
        setTimeout(function() {
            if (loader) {
                loader.classList.add('hidden');
                // Also set display none after animation
                setTimeout(function() {
                    loader.style.display = 'none';
                }, 500);
            }
        }, 1500);
    }
    
    // Check if page is already loaded
    if (document.readyState === 'complete') {
        hideLoader();
    } else {
        window.addEventListener('load', hideLoader);
    }
    
    // Fallback: Force hide loader after 4 seconds maximum
    setTimeout(function() {
        if (loader && !loader.classList.contains('hidden')) {
            loader.classList.add('hidden');
            setTimeout(function() {
                loader.style.display = 'none';
            }, 500);
        }
    }, 4000);
}

// ===== Navbar =====
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close menu on click outside
    document.addEventListener('click', function(e) {
        // If menu is open and click is outside the menu and outside the toggle button
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !navToggle.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
    
    // Active link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    });
}

// ===== Theme Switcher =====
function initThemeSwitcher() {
    const themeBtn = document.getElementById('theme-btn');
    const themeDropdown = document.getElementById('theme-dropdown');
    const themeOptions = document.querySelectorAll('.theme-option');
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    
    // Toggle dropdown
    themeBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        themeDropdown.classList.toggle('active');
        // Close language dropdown
        document.getElementById('lang-dropdown').classList.remove('active');
    });
    
    // Theme options
    themeOptions.forEach(option => {
        option.addEventListener('click', function() {
            const theme = this.dataset.theme;
            setTheme(theme);
            themeDropdown.classList.remove('active');
        });
    });
    
    // Close dropdown on outside click
    document.addEventListener('click', function() {
        themeDropdown.classList.remove('active');
    });
    
    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        // Update particles color if initialized
        if (window.pJSDom && window.pJSDom.length > 0) {
            updateParticlesColor();
        }
        
        // Update loader logo based on theme
        updateLoaderLogo(theme);
        
        // Update footer waves color
        updateFooterWavesColor();
        
        // Update active state
        themeOptions.forEach(opt => {
            opt.classList.toggle('active', opt.dataset.theme === theme);
        });
    }
    
    function updateLoaderLogo(theme) {
        const loaderLogo = document.getElementById('loaderLogo');
        if (loaderLogo) {
            // Each theme uses its own logo
            const logoMap = {
                'dark': 'images/logo-gold.png',
                'light': 'images/logo-gold.png',
                'navy': 'images/logo-navy.png',
                'gray': 'images/logo-gray.png',
                'warm': 'images/logo-warm.png',
                'indigo': 'images/logo-indigo.png',
                'emerald': 'images/logo-emerald.png'
            };
            loaderLogo.src = logoMap[theme] || 'images/logo-gold.png';
        }
        
        // Update navbar and footer logos
        updateNavbarFooterLogos(theme);
    }
    
    function updateNavbarFooterLogos(theme) {
        // Logo mapping for each theme
        const logoMap = {
            'dark': 'images/logo-gold.png',
            'light': 'images/logo-gold.png',
            'navy': 'images/logo-navy.png',
            'gray': 'images/logo-gray.png',
            'warm': 'images/logo-warm.png',
            'indigo': 'images/logo-indigo.png',
            'emerald': 'images/logo-emerald.png'
        };
        
        const logoSrc = logoMap[theme] || 'images/logo-gold.png';
        
        // Update all logo images that should change with theme
        const themeLogos = document.querySelectorAll('.logo-theme-dynamic');
        themeLogos.forEach(logo => {
            logo.src = logoSrc;
        });
    }
}

// ===== Language Switcher =====
function initLanguageSwitcher() {
    const langBtn = document.getElementById('lang-btn');
    const langDropdown = document.getElementById('lang-dropdown');
    const langOptions = document.querySelectorAll('.lang-option');
    
    // Toggle dropdown
    langBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        langDropdown.classList.toggle('active');
        // Close theme dropdown
        document.getElementById('theme-dropdown').classList.remove('active');
    });
    
    // Language options
    langOptions.forEach(option => {
        option.addEventListener('click', function() {
            const lang = this.dataset.lang;
            window.i18n.setLanguage(lang);
            langDropdown.classList.remove('active');
        });
    });
    
    // Close dropdown on outside click
    document.addEventListener('click', function() {
        langDropdown.classList.remove('active');
    });
}

// ===== Particles Background =====
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const particleColor = getParticleColor(currentTheme);
        
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: particleColor
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: particleColor,
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 0.5
                        }
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }
}

function getParticleColor(theme) {
    const colors = {
        dark: '#d4af37',      // Gold
        light: '#b8860b',     // DarkGoldenRod
        navy: '#00b4d8',      // Cyan
        gray: '#a0a0a0',      // Silver
        warm: '#ff7b00',      // Orange
        indigo: '#8b5cf6',    // Purple
        emerald: '#10b981'    // Green
    };
    return colors[theme] || colors.dark;
}

function updateParticlesColor() {
    if (window.pJSDom && window.pJSDom.length > 0) {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const color = getParticleColor(currentTheme);
        
        // Update color configuration
        window.pJSDom[0].pJS.particles.color.value = color;
        window.pJSDom[0].pJS.particles.line_linked.color = color;
        
        // Update existing particles with new color
        window.pJSDom[0].pJS.particles.array.forEach(function(p) {
            p.color.value = color;
            p.color.rgb = hexToRgb(color);
        });
        
        // Refresh particles to apply new colors
        window.pJSDom[0].pJS.fn.particlesRefresh();
    }
}

// Helper function to convert hex to RGB
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : { r: 212, g: 175, b: 55 }; // Default gold color
}

// ===== Footer Waves Color Update =====
function updateFooterWavesColor() {
    // Get the computed bg-tertiary color from CSS variables
    const computedStyle = getComputedStyle(document.documentElement);
    const bgTertiary = computedStyle.getPropertyValue('--bg-tertiary').trim();
    
    // Convert color to hex format for SVG
    const hexColor = colorToHex(bgTertiary);
    const encodedColor = encodeURIComponent(hexColor);
    
    // Wave SVG paths
    const wave1Path = "M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z";
    const wave2Path = "M0,64L48,80C96,96,192,128,288,128C384,128,480,96,576,106.7C672,117,768,171,864,176C960,181,1056,139,1152,122.7C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z";
    const wave3Path = "M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,128C960,139,1056,181,1152,197.3C1248,213,1344,203,1392,197.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z";
    
    // Create SVG data URLs with the new color
    const wave1Svg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='${encodedColor}' fill-opacity='0.4' d='${wave1Path}'%3E%3C/path%3E%3C/svg%3E")`;
    const wave2Svg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='${encodedColor}' fill-opacity='0.6' d='${wave2Path}'%3E%3C/path%3E%3C/svg%3E")`;
    const wave3Svg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='${encodedColor}' fill-opacity='1' d='${wave3Path}'%3E%3C/path%3E%3C/svg%3E")`;
    
    // Apply to wave elements
    const wave1 = document.querySelector('.wave-1');
    const wave2 = document.querySelector('.wave-2');
    const wave3 = document.querySelector('.wave-3');
    
    if (wave1) wave1.style.backgroundImage = wave1Svg;
    if (wave2) wave2.style.backgroundImage = wave2Svg;
    if (wave3) wave3.style.backgroundImage = wave3Svg;
}

// Helper function to convert any color format to hex
function colorToHex(color) {
    // If already hex, return as is
    if (color.startsWith('#')) {
        return color;
    }
    
    // Create a temporary element to compute the color
    const temp = document.createElement('div');
    temp.style.color = color;
    document.body.appendChild(temp);
    const computedColor = getComputedStyle(temp).color;
    document.body.removeChild(temp);
    
    // Parse rgb/rgba format
    const match = computedColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (match) {
        const r = parseInt(match[1]).toString(16).padStart(2, '0');
        const g = parseInt(match[2]).toString(16).padStart(2, '0');
        const b = parseInt(match[3]).toString(16).padStart(2, '0');
        return `#${r}${g}${b}`;
    }
    
    return '#1a1a25'; // Default fallback
}

// ===== Typed Text =====
function initTypedText() {
    const typedTextElement = document.getElementById('typed-text');
    if (!typedTextElement) return;
    
    // If already running, clear previous timeout to prevent duplicates
    if (window.typedInterval) {
        clearTimeout(window.typedInterval);
    }
    
    // Always get fresh words based on current language
    const getWords = () => window.i18n ? window.i18n.t('hero.typed') : ['مبدعة', 'احترافية', 'فريدة', 'مميزة'];
    
    let words = getWords();
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 150;
    
    function type() {
        // Refresh words list in case language changed during animation
        words = getWords();
        const currentWord = words[wordIndex] || "";
        
        if (isDeleting) {
            typedTextElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 75;
        } else {
            typedTextElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 150;
        }
        
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at the end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500;
        }
        
        window.typedInterval = setTimeout(type, typeSpeed);
    }
    
    type();
}

// ===== Counter Animation =====
function initCounterAnimation() {
    const stats = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const countTo = parseInt(target.dataset.count);
                let currentCount = 0;
                const duration = 2000;
                const increment = countTo / (duration / 16);
                
                const updateCount = () => {
                    currentCount += increment;
                    if (currentCount < countTo) {
                        target.textContent = Math.floor(currentCount);
                        requestAnimationFrame(updateCount);
                    } else {
                        target.textContent = countTo;
                    }
                };
                
                updateCount();
                observer.unobserve(target);
            }
        });
    }, observerOptions);
    
    stats.forEach(stat => observer.observe(stat));
}

// ===== Portfolio Filter =====
function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    if (filterBtns.length === 0) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            applyFilter(filter);
        });
    });
}

function applyFilter(filter) {
    const grid = document.getElementById('portfolio-grid');
    const portfolioItems = Array.from(document.querySelectorAll('.portfolio-item'));
    const emptyMsg = document.getElementById('portfolio-empty');
    
    if (portfolioItems.length === 0) {
        // No portfolio items at all, show empty message
        if (emptyMsg) emptyMsg.style.display = 'flex';
        return;
    }

    // Define category order
    const categoryOrder = ['brand', 'logos', 'posters', 'covers', 'certificates', 'wedding'];

    // Sort items if filter is 'all'
    if (filter === 'all') {
        portfolioItems.sort((a, b) => {
            const catA = a.dataset.category;
            const catB = b.dataset.category;
            const indexA = categoryOrder.indexOf(catA);
            const indexB = categoryOrder.indexOf(catB);
            
            if (indexA === -1 && indexB === -1) return catA.localeCompare(catB);
            if (indexA === -1) return 1;
            if (indexB === -1) return -1;
            return indexA - indexB;
        });

        // Re-append sorted items to the grid
        portfolioItems.forEach(item => grid.appendChild(item));
    }
    
    let visibleCount = 0;
    
    portfolioItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
            item.style.display = 'block';
            visibleCount++;
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 10);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 400);
        }
    });
    
    // Show/hide empty message based on visible items
    if (emptyMsg) {
        emptyMsg.style.display = visibleCount === 0 ? 'flex' : 'none';
    }
}

// ===== Testimonials Slider =====
function initTestimonialsSlider() {
    const slider = document.querySelector('.testimonials-slider');
    const dotsContainer = document.getElementById('testimonials-dots');
    
    if (!slider) return;

    // Store all testimonials data globally for filtering
    window.allTestimonials = [];
    let currentFilterRating = null;

    // Function to fetch testimonials from Google Sheets
    async function fetchTestimonials() {
        if (SCRIPT_URL === 'YOUR_GOOGLE_SCRIPT_URL_HERE') {
            console.log('Google Script URL not set. Using static testimonials.');
            // Use existing static testimonials if available
            const existingCards = document.querySelectorAll('.testimonial-card');
            if (existingCards.length > 0) {
                // Extract data from static cards for rating breakdown
                window.allTestimonials = Array.from(existingCards).map((card, index) => {
                    const stars = card.querySelectorAll('.testimonial-rating .fas.fa-star').length;
                    return {
                        name: card.querySelector('.author-info h4')?.textContent || '',
                        job: card.querySelector('.author-info span')?.textContent || '',
                        review: card.querySelector('.testimonial-text')?.textContent || '',
                        rating: stars || 5
                    };
                });
                updateRatingBreakdown(window.allTestimonials);
                setupSliderControls();
                initRatingFilter();
            }
            return;
        }

        try {
            const response = await fetch(SCRIPT_URL);
            const data = await response.json();
            
            if (data && data.length > 0) {
                window.allTestimonials = data;
                renderTestimonials(data);
                updateRatingBreakdown(data);
                initRatingFilter();
            }
        } catch (error) {
            console.error('Error fetching testimonials:', error);
        }
    }

    // Update the rating breakdown display
    function updateRatingBreakdown(testimonials) {
        if (!testimonials || testimonials.length === 0) return;

        // Count ratings
        const ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        let totalRating = 0;

        testimonials.forEach(t => {
            const rating = parseInt(t.rating) || 5;
            ratingCounts[rating]++;
            totalRating += rating;
        });

        const totalReviews = testimonials.length;
        const averageRating = (totalRating / totalReviews).toFixed(1);

        // Update average score
        const averageScoreEl = document.getElementById('average-score');
        if (averageScoreEl) {
            averageScoreEl.textContent = averageRating;
        }

        // Update average stars
        const averageStarsEl = document.getElementById('average-stars');
        if (averageStarsEl) {
            const fullStars = Math.floor(averageRating);
            const hasHalfStar = (averageRating - fullStars) >= 0.5;
            let starsHtml = '';
            for (let i = 0; i < 5; i++) {
                if (i < fullStars) {
                    starsHtml += '<i class="fas fa-star"></i>';
                } else if (i === fullStars && hasHalfStar) {
                    starsHtml += '<i class="fas fa-star-half-alt"></i>';
                } else {
                    starsHtml += '<i class="far fa-star"></i>';
                }
            }
            averageStarsEl.innerHTML = starsHtml;
        }

        // Update total reviews text
        const totalReviewsEl = document.getElementById('total-reviews');
        if (totalReviewsEl) {
            const currentLang = window.i18n ? window.i18n.currentLang : 'ar';
            const reviewText = window.i18n ? window.i18n.t('testimonials.totalReviews') : (currentLang === 'ar' ? 'مراجعة' : 'reviews');
            totalReviewsEl.textContent = `${totalReviews} ${reviewText}`;
        }

        // Update rating bars
        const ratingRows = document.querySelectorAll('.rating-row');
        ratingRows.forEach(row => {
            const rating = parseInt(row.dataset.rating);
            const count = ratingCounts[rating] || 0;
            const percent = totalReviews > 0 ? (count / totalReviews) * 100 : 0;

            const bar = row.querySelector('.rating-bar');
            const countEl = row.querySelector('.rating-count');

            if (bar) {
                bar.style.width = `${percent}%`;
                bar.dataset.percent = percent;
            }
            if (countEl) {
                countEl.textContent = count;
            }
        });
    }

    // Initialize rating filter click handlers
    function initRatingFilter() {
        const ratingRows = document.querySelectorAll('.rating-row');
        
        ratingRows.forEach(row => {
            row.addEventListener('click', function() {
                const rating = parseInt(this.dataset.rating);
                
                // Toggle filter if clicking the same rating
                if (currentFilterRating === rating) {
                    window.showAllTestimonials();
                    return;
                }

                currentFilterRating = rating;

                // Update active state
                ratingRows.forEach(r => r.classList.remove('active'));
                this.classList.add('active');

                // Filter testimonials
                const filteredTestimonials = window.allTestimonials.filter(t => parseInt(t.rating) === rating);
                
                if (filteredTestimonials.length > 0) {
                    renderTestimonials(filteredTestimonials);
                } else {
                    slider.innerHTML = `
                        <div class="testimonial-card active">
                            <div class="testimonial-content no-reviews">
                                <div class="quote-icon">
                                    <i class="fas fa-search"></i>
                                </div>
                                <p class="testimonial-text" style="font-style: normal;">
                                    ${window.i18n && window.i18n.currentLang === 'en' ? 'No reviews with this rating yet.' : 'لا توجد مراجعات بهذا التقييم حتى الآن.'}
                                </p>
                            </div>
                        </div>
                    `;
                    dotsContainer.innerHTML = '<span class="dot active"></span>';
                }
            });
        });

        window.showAllTestimonials = function() {
            currentFilterRating = null;
            ratingRows.forEach(r => r.classList.remove('active'));
            if (window.allTestimonials.length > 0) {
                renderTestimonials(window.allTestimonials);
            }
        };
    }

    window.renderTestimonials = function(testimonials) {
        slider.innerHTML = '';
        dotsContainer.innerHTML = '';
        
        const currentWebsiteLang = window.i18n ? window.i18n.currentLang : 'ar';
        
        testimonials.forEach((t, index) => {
            // Create card
            const card = document.createElement('div');
            card.className = `testimonial-card ${index === 0 ? 'active' : ''}`;
            card.dataset.rating = t.rating || 5;
            
            let stars = '';
            for(let i=0; i<5; i++) {
                stars += `<i class="${i < t.rating ? 'fas' : 'far'} fa-star"></i>`;
            }

            // Handle multiple possible field names for the review text
            const reviewText = t.review || t.text || t.comment || t.message || '';
            
            // Detect languages for all fields
            const commentLang = t.commentLanguage || detectCommentLanguage(reviewText);
            const nameLang = detectCommentLanguage(t.name || '');
            const jobLang = detectCommentLanguage(t.job || '');
            
            // Check if translation button is needed (if any field language differs from website language)
            const needsTranslateBtn = commentLang !== currentWebsiteLang || 
                                     nameLang !== currentWebsiteLang || 
                                     jobLang !== currentWebsiteLang;
            
            // Get button text based on current website language
            const translateBtnText = currentWebsiteLang === 'ar' ? 'ترجم هذا التعليق' : 'Translate this comment';
            const showOriginalText = currentWebsiteLang === 'ar' ? 'عرض الأصلي' : 'Show original';
            
            // Create translate button HTML if needed
            const translateBtnHtml = needsTranslateBtn ? `
                <button class="translate-comment-btn" 
                        data-original-text="${escapeHtml(reviewText)}" 
                        data-original-name="${escapeHtml(t.name)}"
                        data-original-job="${escapeHtml(t.job)}"
                        data-comment-lang="${commentLang}"
                        data-name-lang="${nameLang}"
                        data-job-lang="${jobLang}"
                        data-translate-text="${translateBtnText}"
                        data-original-btn-text="${showOriginalText}"
                        data-is-translated="false">
                    <i class="fas fa-language"></i>
                    <span>${translateBtnText}</span>
                </button>
            ` : '';
                
            card.innerHTML = `
                <div class="testimonial-quote"><i class="fas fa-quote-right"></i></div>
                <p class="testimonial-text">${reviewText || '...'}</p>
                ${translateBtnHtml}
                <div class="testimonial-author">
                    <div class="author-info">
                        <h4 class="author-name">${t.name}</h4>
                        <span class="author-job">${t.job}</span>
                    </div>
                    <div class="testimonial-rating">${stars}</div>
                </div>
            `;
            slider.appendChild(card);
            
            // Dots are now handled by updateDots function called in showTestimonial
            // No need to create them here individually for each testimonial
        });

        // Add event listeners to translate buttons
        initTranslateButtons();
        
        setupSliderControls();
    }
    
    // Helper function to escape HTML to prevent XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML.replace(/"/g, '&quot;');
    }
    
    // Detect comment language from text
    function detectCommentLanguage(text) {
        if (!text || text.trim() === '') return 'en';
        
        // Count Arabic characters
        const arabicRegex = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g;
        const arabicMatches = text.match(arabicRegex) || [];
        
        // Count Latin characters
        const latinRegex = /[a-zA-Z]/g;
        const latinMatches = text.match(latinRegex) || [];
        
        return arabicMatches.length > latinMatches.length ? 'ar' : 'en';
    }
    
    // Initialize translate button click handlers
    function initTranslateButtons() {
        const translateBtns = document.querySelectorAll('.translate-comment-btn');
        
        translateBtns.forEach(btn => {
            btn.addEventListener('click', async function(e) {
                e.stopPropagation(); // Prevent slider interaction
                
                const isTranslated = this.dataset.isTranslated === 'true';
                const originalText = this.dataset.originalText;
                const originalName = this.dataset.originalName;
                const originalJob = this.dataset.originalJob;
                const commentLang = this.dataset.commentLang;
                const nameLang = this.dataset.nameLang;
                const jobLang = this.dataset.jobLang;
                const translateText = this.dataset.translateText;
                const originalBtnText = this.dataset.originalBtnText;
                
                const card = this.closest('.testimonial-card');
                const textElement = card.querySelector('.testimonial-text');
                const nameElement = card.querySelector('.author-name');
                const jobElement = card.querySelector('.author-job');
                
                if (isTranslated) {
                    // Show original text, name, and job
                    textElement.textContent = originalText;
                    nameElement.textContent = originalName;
                    jobElement.textContent = originalJob;
                    
                    this.innerHTML = `<i class="fas fa-language"></i><span>${translateText}</span>`;
                    this.dataset.isTranslated = 'false';
                    this.classList.remove('translated');
                } else {
                    // Translate the comment, name, and job
                    const currentWebsiteLang = window.i18n ? window.i18n.currentLang : 'ar';
                    
                    // Show loading state
                    this.innerHTML = `<i class="fas fa-spinner fa-spin"></i><span>${currentWebsiteLang === 'ar' ? 'جاري الترجمة...' : 'Translating...'}</span>`;
                    this.disabled = true;
                    
                    try {
                        // Translate all parts using their respective source languages
                        const [translatedText, translatedName, translatedJob] = await Promise.all([
                            translateComment(originalText, commentLang, currentWebsiteLang, false),
                            translateComment(originalName, nameLang, currentWebsiteLang, true),
                            translateComment(originalJob, jobLang, currentWebsiteLang, false)
                        ]);
                        
                        // Store translated values for toggle
                        if (!this.dataset.translatedText) {
                            this.dataset.translatedText = translatedText;
                            this.dataset.translatedName = translatedName;
                            this.dataset.translatedJob = translatedJob;
                        }
                        
                        textElement.textContent = translatedText;
                        nameElement.textContent = translatedName;
                        jobElement.textContent = translatedJob;
                        
                        this.innerHTML = `<i class="fas fa-undo"></i><span>${originalBtnText}</span>`;
                        this.dataset.isTranslated = 'true';
                        this.classList.add('translated');
                    } catch (error) {
                        console.error('Translation error:', error);
                        this.innerHTML = `<i class="fas fa-exclamation-circle"></i><span>${currentWebsiteLang === 'ar' ? 'خطأ في الترجمة' : 'Translation error'}</span>`;
                        setTimeout(() => {
                            this.innerHTML = `<i class="fas fa-language"></i><span>${translateText}</span>`;
                        }, 2000);
                    } finally {
                        this.disabled = false;
                    }
                }
            });
        });
    }
    
    // Translation cache to avoid repeated API calls
    const translationCache = new Map();
    
    // Map for common names to ensure proper transliteration instead of translation
    const nameTransliterationMap = {
        'ar': {
            'Ahmed Mahmoud': 'أحمد محمود',
            'Sara Abdullah': 'سارة عبدالله',
            'Mohamed Ali': 'محمد علي',
            'Munir': 'منير',
            'Mounir': 'منير'
        },
        'en': {
            'أحمد محمود': 'Ahmed Mahmoud',
            'سارة عبدالله': 'Sara Abdullah',
            'محمد علي': 'Mohamed Ali',
            'منير': 'Munir'
        }
    };

    // Translate comment using Google Translate API (via MyMemory free API)
    async function translateComment(text, sourceLang, targetLang, isName = false) {
        if (!text || text.trim() === '') return text;
        
        // If source and target languages are the same, return original text
        if (sourceLang === targetLang) return text;
        
        // Check manual map for names first
        if (isName && nameTransliterationMap[targetLang] && nameTransliterationMap[targetLang][text]) {
            return nameTransliterationMap[targetLang][text];
        }

        // Check cache first
        const cacheKey = `${text}_${sourceLang}_${targetLang}`;
        if (translationCache.has(cacheKey)) {
            return translationCache.get(cacheKey);
        }
        
        try {
            // For names, we add a hint to the API to try and keep it as a name if possible
            // or we can use a different approach. MyMemory doesn't support hints well,
            // so we'll rely on the result and do a quick check.
            let queryText = text;
            
            const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(queryText)}&langpair=${sourceLang}|${targetLang}`);
            const data = await response.json();
            
            if (data.responseData && data.responseData.translatedText) {
                let translated = data.responseData.translatedText;
                
                // If it's a name and the translation is a known common word that doesn't look like a name, 
                // we might want to keep the original or use a simple transliteration logic.
                // But for now, the map and the API should handle most cases.
                
                translationCache.set(cacheKey, translated);
                return translated;
            }
            
            throw new Error('Translation failed');
        } catch (error) {
            console.error('Translation API error:', error);
            return text; // Return original text on failure
        }
    }

    let currentIndex = 0;
    let autoSlideInterval;

    function showTestimonial(index) {
        const cards = document.querySelectorAll('.testimonial-card');
        if (cards.length === 0) return;

        // Update active card
        cards.forEach(card => card.classList.remove('active'));
        cards[index].classList.add('active');
        currentIndex = index;

        // Update dots (Fixed 5 dots logic)
        updateDots(index, cards.length);

        // Reset auto-slide timer whenever testimonial changes
        resetAutoSlide();
    }

    function updateDots(activeIndex, totalItems) {
        const dotsContainer = document.getElementById('testimonials-dots');
        if (!dotsContainer) return;

        // Always show 5 dots
        const MAX_DOTS = 5;
        dotsContainer.innerHTML = '';

        for (let i = 0; i < MAX_DOTS; i++) {
            const dot = document.createElement('span');
            dot.className = 'dot';
            
            // Logic to determine which dot should be active
            // We map the current index to one of the 5 dots
            let activeDotIndex;
            if (totalItems <= MAX_DOTS) {
                activeDotIndex = activeIndex;
                // If we have fewer than 5 items, only show dots for items or keep 5?
                // User requested "always 5 dots"
                if (i >= totalItems) dot.style.opacity = '0.3'; // Dim extra dots if items < 5
            } else {
                // Map large number of items to 5 dots
                activeDotIndex = Math.floor((activeIndex / totalItems) * MAX_DOTS);
            }

            if (i === activeDotIndex) {
                dot.classList.add('active');
            }

            // Make dots clickable - jump to approximate position
            dot.addEventListener('click', () => {
                const targetIndex = Math.floor((i / MAX_DOTS) * totalItems);
                showTestimonial(targetIndex);
            });

            dotsContainer.appendChild(dot);
        }
    }

    function resetAutoSlide() {
        if (autoSlideInterval) clearInterval(autoSlideInterval);
        const cards = document.querySelectorAll('.testimonial-card');
        if (cards.length <= 1) return;

        autoSlideInterval = setInterval(() => {
            let index = currentIndex + 1;
            if (index >= cards.length) index = 0;
            showTestimonial(index);
        }, 5000);
    }

    function setupSliderControls() {
        const prevBtn = document.getElementById('prev-testimonial');
        const nextBtn = document.getElementById('next-testimonial');
        const cards = document.querySelectorAll('.testimonial-card');

        if (prevBtn) {
            prevBtn.onclick = () => {
                let index = currentIndex - 1;
                if (index < 0) index = cards.length - 1;
                showTestimonial(index);
            };
        }
        
        if (nextBtn) {
            nextBtn.onclick = () => {
                let index = currentIndex + 1;
                if (index >= cards.length) index = 0;
                showTestimonial(index);
            };
        }

        // Initial dots and timer setup
        updateDots(currentIndex, cards.length);
        resetAutoSlide();
    }

    // Initial setup with existing cards or fetch new ones
    const existingCards = document.querySelectorAll('.testimonial-card');
    if (existingCards.length > 0) {
        setupSliderControls();
    }
    
    fetchTestimonials();
}

// Global function to render testimonials
window.renderTestimonials = null;

// ===== Review Modal & Form Handling =====
function initReviewModal() {
    const modal = document.getElementById('review-modal');
    const openBtn = document.getElementById('open-review-modal');
    const closeBtn = document.getElementById('close-review-modal');
    const form = document.getElementById('review-form');
    const successMsg = document.getElementById('modal-success-msg');
    const jobSelect = document.getElementById('review-job');
    const otherJobGroup = document.getElementById('other-job-group');

    if (!modal || !openBtn) return;

    // Initialize custom dropdown
    initCustomDropdown();

    // Open Modal
    openBtn.addEventListener('click', () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        form.style.display = 'block';
        successMsg.style.display = 'none';
    });

    // Close Modal
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        // Close custom dropdown if open
        const customSelect = document.querySelector('.custom-select');
        if (customSelect) customSelect.classList.remove('open');
    };

    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Handle "Other" job option - now handled by custom dropdown
    // Legacy select handling kept for backwards compatibility
    if (jobSelect && otherJobGroup && jobSelect.tagName === 'SELECT') {
        jobSelect.addEventListener('change', function() {
            if (this.value === 'other') {
                otherJobGroup.style.display = 'block';
                document.getElementById('other-job').required = true;
            } else {
                otherJobGroup.style.display = 'none';
                document.getElementById('other-job').required = false;
            }
        });
    }

    // Form Submission
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            const sendingText = window.i18n && window.i18n.currentLang === 'en' ? 'Sending...' : 'جاري الإرسال...';
            submitBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${sendingText}`;

            const formData = new FormData(form);
            let job = formData.get('job');
            if (job === 'other') job = formData.get('other_job');
            
            // Validate job selection
            if (!job || job.trim() === '') {
                const jobAlertMsg = window.i18n && window.i18n.currentLang === 'en' ? 'Please select your role/title.' : 'يرجى اختيار الصفة.';
                alert(jobAlertMsg);
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                return;
            }

            const reviewText = formData.get('review');
            
            // Validate rating selection
            const rating = formData.get('modal-rating');
            if (!rating) {
                const ratingAlertMsg = window.i18n && window.i18n.currentLang === 'en' ? 'Please select a rating.' : 'يرجى اختيار التقييم.';
                alert(ratingAlertMsg);
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                return;
            }
            
            // Detect the language of the comment
            const commentLanguage = detectLanguage(reviewText);

            const data = {
                name: formData.get('name'),
                job: job,
                rating: rating,
                review: reviewText,
                commentLanguage: commentLanguage // Save the detected language
            };

            if (SCRIPT_URL === 'YOUR_GOOGLE_SCRIPT_URL_HERE') {
                const alertMsg = window.i18n && window.i18n.currentLang === 'en' ? 'Please set up Google Script URL first.' : 'يرجى إعداد رابط Google Script أولاً لتفعيل الإرسال.';
                alert(alertMsg);
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                return;
            }

            try {
                // We use no-cors because Google Apps Script redirects (302) often cause CORS issues in browsers
                // even if the script works perfectly.
                await fetch(SCRIPT_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    cache: 'no-cache',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                });

                // Since no-cors doesn't allow reading the response, we assume success if no error is thrown
                form.style.display = 'none';
                successMsg.style.display = 'block';
                form.reset();
                
                // Reset custom dropdown
                const customSelect = document.querySelector('.custom-select');
                const triggerSpan = document.querySelector('.custom-select-trigger span');
                const options = document.querySelectorAll('.custom-option');
                if (customSelect && triggerSpan) {
                    options.forEach(opt => opt.classList.remove('selected'));
                    const defaultText = window.i18n ? (window.i18n.t('modal.selectJob') || 'اختر الصفة') : 'اختر الصفة';
                    triggerSpan.textContent = defaultText;
                    triggerSpan.setAttribute('data-i18n', 'modal.selectJob');
                }
                if (otherJobGroup) {
                    otherJobGroup.style.display = 'none';
                }
                
                // Refresh testimonials after a short delay to show the new one (if approved instantly)
                setTimeout(() => {
                    if (typeof fetchTestimonials === 'function') fetchTestimonials();
                }, 1000);

                setTimeout(closeModal, 3000);
            } catch (error) {
                console.error('Error submitting review:', error);
                const errorMsg = window.i18n && window.i18n.currentLang === 'en' ? 'An error occurred, please try again.' : 'حدث خطأ أثناء الإرسال، يرجى المحاولة مرة أخرى.';
                alert(errorMsg);
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }
        });
    }
}

// ===== Custom Dropdown for Modal =====
function initCustomDropdown() {
    const customSelect = document.querySelector('.custom-select');
    const trigger = document.querySelector('.custom-select-trigger');
    const options = document.querySelectorAll('.custom-option');
    const hiddenInput = document.getElementById('review-job');
    const otherJobGroup = document.getElementById('other-job-group');
    
    if (!customSelect || !trigger || !hiddenInput) return;
    
    // Helper to get or create the trigger's span element
    function getTriggerSpan() {
        let span = trigger.querySelector('span');
        if (!span) {
            // Recreate span if it was destroyed (e.g. by i18n textContent override)
            const currentText = trigger.textContent.trim();
            trigger.innerHTML = '';
            span = document.createElement('span');
            span.textContent = currentText;
            trigger.appendChild(span);
            const icon = document.createElement('i');
            icon.className = 'fas fa-chevron-down';
            trigger.appendChild(icon);
        }
        return span;
    }
    
    // Toggle dropdown
    trigger.addEventListener('click', function(e) {
        e.stopPropagation();
        customSelect.classList.toggle('open');
    });
    
    // Select option
    options.forEach(option => {
        option.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Remove selected class from all options
            options.forEach(opt => opt.classList.remove('selected'));
            
            // Add selected class to clicked option
            this.classList.add('selected');
            
            // Update trigger text
            const selectedText = this.textContent.trim();
            const span = getTriggerSpan();
            span.textContent = selectedText;
            // Remove i18n attribute so language switch doesn't override the selected value
            span.removeAttribute('data-i18n');
            
            // Update hidden input value
            const value = this.dataset.value;
            hiddenInput.value = value;
            
            // Handle "Other" option
            if (otherJobGroup) {
                if (value === 'other') {
                    otherJobGroup.style.display = 'block';
                    document.getElementById('other-job').required = true;
                } else {
                    otherJobGroup.style.display = 'none';
                    document.getElementById('other-job').required = false;
                }
            }
            
            // Close dropdown immediately
            customSelect.classList.remove('open');
        });
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!customSelect.contains(e.target)) {
            customSelect.classList.remove('open');
        }
    });
    
    // Close dropdown on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            customSelect.classList.remove('open');
        }
    });
}

// ===== Scroll Animations =====
function initScrollAnimations() {
    // Reveal elements on scroll
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(el => revealObserver.observe(el));
}

// ===== Back to Top with Liquid Fill Progress =====
function initBackToTop() {
    // Remove old back-to-top button if exists
    const oldBackToTop = document.querySelector('.back-to-top');
    if (oldBackToTop) {
        oldBackToTop.remove();
    }
    
    // Create new liquid fill back-to-top wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'back-to-top-wrapper';
    wrapper.id = 'back-to-top-wrapper';
    
    wrapper.innerHTML = `
        <div class="back-to-top-container">
            <div class="liquid-fill" id="liquid-fill"></div>
            <div class="liquid-bubbles">
                <div class="bubble"></div>
                <div class="bubble"></div>
                <div class="bubble"></div>
            </div>
            <i class="fas fa-arrow-up back-to-top-icon"></i>
        </div>
        <span class="scroll-percentage" id="scroll-percentage">0%</span>
    `;
    
    document.body.appendChild(wrapper);
    
    const liquidFill = document.getElementById('liquid-fill');
    const scrollPercentage = document.getElementById('scroll-percentage');
    
    // Update liquid fill on scroll
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = Math.min((scrollTop / docHeight) * 100, 100);
        
        // Show/hide wrapper based on scroll position
        if (scrollTop > 300) {
            wrapper.classList.add('visible');
        } else {
            wrapper.classList.remove('visible');
        }
        
        // Update liquid fill height
        if (liquidFill) {
            liquidFill.style.height = scrollPercent + '%';
        }
        
        // Update percentage text
        if (scrollPercentage) {
            scrollPercentage.textContent = Math.round(scrollPercent) + '%';
        }
        
        // Update data attribute for icon color change
        if (scrollPercent > 60) {
            wrapper.setAttribute('data-fill-level', 'high');
        } else {
            wrapper.removeAttribute('data-fill-level');
        }
    });
    
    // Click to scroll to top
    wrapper.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== Smooth Scroll =====
function initSmoothScroll() {
    // 1. General smooth scroll for all hash links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                // Special case: footer contact links (twasol ma3i, etc)
                // They should scroll to the contact icons in the footer
                if (targetId === '#footer-contact') {
                    const contactIcons = document.querySelector('.footer-social-large');
                    if (contactIcons) {
                        const targetPosition = contactIcons.getBoundingClientRect().top + window.pageYOffset - (window.innerHeight / 2);
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                        return;
                    }
                }
                
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Service filtering from footer or other places
    document.querySelectorAll('[data-filter]').forEach(el => {
        el.addEventListener('click', function(e) {
            const filter = this.getAttribute('data-filter');
            if (filter) {
                e.preventDefault();
                
                // Scroll to portfolio section
                const portfolioSection = document.getElementById('portfolio');
                if (portfolioSection) {
                    const navbarHeight = document.getElementById('navbar').offsetHeight;
                    const targetPosition = portfolioSection.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Apply filter and update active button
                    setTimeout(() => {
                        applyFilter(filter);
                        
                        // Update the active state on filter buttons
                        const filterBtns = document.querySelectorAll('.filter-btn');
                        filterBtns.forEach(btn => {
                            btn.classList.remove('active');
                            if (btn.dataset.filter === filter) {
                                btn.classList.add('active');
                            }
                        });
                        
                        // Refresh AOS after filtering and animation
                        setTimeout(() => {
                            if (typeof AOS !== 'undefined') {
                                AOS.refresh();
                            }
                        }, 400);
                    }, 500);
                }
            }
        });
    });
}

// ===== Lightbox =====
function initLightbox() {
    // Simple lightbox implementation
    const viewBtns = document.querySelectorAll('.view-btn');
    
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const portfolioItem = this.closest('.portfolio-item');
            const img = portfolioItem.querySelector('img');
            const title = portfolioItem.querySelector('h4').textContent;
            
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <span class="lightbox-close">&times;</span>
                    <img src="${img ? img.src : ''}" alt="${title}">
                    <h3>${title}</h3>
                </div>
            `;
            
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';
            
            lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
                document.body.removeChild(lightbox);
                document.body.style.overflow = 'auto';
            });
            
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    document.body.removeChild(lightbox);
                    document.body.style.overflow = 'auto';
                }
            });
        });
    });
}

// ===== AOS Animation =====
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });
    }
}

// ===== About Typewriter Effect - Line by Line with Cursor =====
window.initAboutTypewriter = function() {
    const aboutSection = document.getElementById('about');
    const desc1 = document.getElementById('about-desc-1');
    const desc2 = document.getElementById('about-desc-2');
    
    if (!aboutSection || !desc1 || !desc2) return;

    // Clear any existing timeouts
    if (window.aboutTypewriterTimeouts) {
        window.aboutTypewriterTimeouts.forEach(t => clearTimeout(t));
    }
    window.aboutTypewriterTimeouts = [];

    // Get text from i18n translations
    const currentLang = window.i18n ? window.i18n.currentLang : 'ar';
    const fullText1 = window.i18n ? window.i18n.t('about.description') : desc1.textContent.trim();
    const fullText2 = window.i18n ? window.i18n.t('about.description2') : desc2.textContent.trim();

    // Split text into lines based on sentences/punctuation
    const lines1 = splitIntoLines(fullText1);
    const lines2 = splitIntoLines(fullText2);

    // Clear and hide initially
    desc1.innerHTML = '';
    desc2.innerHTML = '';
    desc1.style.opacity = '0';
    desc2.style.opacity = '0';

    // Remove old observer if exists
    if (window.aboutObserver) {
        window.aboutObserver.disconnect();
    }

    window.aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startLineByLineTypewriter(desc1, lines1, desc2, lines2);
                window.aboutObserver.disconnect();
            }
        });
    }, { threshold: 0.2 });

    window.aboutObserver.observe(aboutSection);
};

// Split text into logical lines (by sentences or commas for long sentences)
function splitIntoLines(text) {
    // Split by sentence endings and commas for better visual effect
    const sentences = text.split(/(?<=[.،!؟])\s*/).filter(s => s.trim());
    return sentences;
}

function startLineByLineTypewriter(element1, lines1, element2, lines2) {
    // Clear both elements
    element1.innerHTML = '';
    element2.innerHTML = '';
    element1.style.opacity = '1';
    element2.style.opacity = '1';
    
    let currentLineIndex = 0;
    let currentCharIndex = 0;
    let currentElement = element1;
    let currentLines = lines1;
    let isSecondParagraph = false;
    let currentLineSpan = null;
    
    // Create cursor element
    const cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    cursor.textContent = '|';
    
    const typeSpeed = 25; // Speed per character
    const lineDelay = 300; // Delay between lines
    const paragraphDelay = 500; // Delay between paragraphs
    
    function typeNextChar() {
        // If we finished all lines in current paragraph
        if (currentLineIndex >= currentLines.length) {
            // Remove cursor from current element
            if (cursor.parentNode) cursor.remove();
            
            // If we're on first paragraph, move to second
            if (!isSecondParagraph) {
                isSecondParagraph = true;
                currentElement = element2;
                currentLines = lines2;
                currentLineIndex = 0;
                currentCharIndex = 0;
                currentLineSpan = null;
                
                const timeout = setTimeout(typeNextChar, paragraphDelay);
                window.aboutTypewriterTimeouts.push(timeout);
                return;
            } else {
                // All done - remove cursor after a moment
                setTimeout(() => {
                    cursor.remove();
                }, 1000);
                return;
            }
        }
        
        const currentLine = currentLines[currentLineIndex];
        
        // Create new line span if needed
        if (!currentLineSpan) {
            currentLineSpan = document.createElement('span');
            currentLineSpan.className = 'typewriter-line';
            currentLineSpan.appendChild(cursor); // Ensure cursor is in the new line
            currentElement.appendChild(currentLineSpan);
        }
        
        // Type next character
        if (currentCharIndex < currentLine.length) {
            // Create a temporary text node for the new character
            const char = currentLine.charAt(currentCharIndex);
            const textNode = document.createTextNode(char);
            
            // Insert character before the cursor
            currentLineSpan.insertBefore(textNode, cursor);
            
            currentCharIndex++;
            
            const timeout = setTimeout(typeNextChar, typeSpeed);
            window.aboutTypewriterTimeouts.push(timeout);
        } else {
            // Finished current line
            currentLineIndex++;
            currentCharIndex = 0;
            currentLineSpan = null; // Reset for next line
            
            const timeout = setTimeout(typeNextChar, lineDelay);
            window.aboutTypewriterTimeouts.push(timeout);
        }
    }
    
    typeNextChar();
}

// ===== 3D Orbit Animation =====
function initOrbitAnimation() {
    const orbitItems = document.querySelectorAll('.orbit-item');
    if (orbitItems.length === 0) return;
    
    // Configuration for each orbiting element
    // Base speed is set to Pen Nib icon (index 0)
    const baseSpeed = 0.00015;
    const orbitConfigs = [
        { radiusX: 350, radiusY: 140, radiusZ: 210, speed: baseSpeed, startAngle: 0, direction: 1, orbitType: 'horizontal' }, // Pen Nib (Base)
        { radiusX: 210, radiusY: 450, radiusZ: 280, speed: baseSpeed * 0.4, startAngle: 90, direction: -1, orbitType: 'vertical', mode: 'chaotic' }, // Bezier Curve: Top-to-Bottom, Wider, Slower
        { radiusX: 250, radiusY: 350, radiusZ: 220, speed: baseSpeed * 1.8, startAngle: 180, direction: 1, orbitType: 'vertical' }, // Paint Brush: Faster
        { radiusX: 320, radiusY: 210, radiusZ: 180, speed: baseSpeed * 0.5, startAngle: 270, direction: -1, orbitType: 'diagonal', tiltX: -25, mode: 'dynamic' } // Pen Ruler: Slower & Dynamic
    ];

    let startTime = Date.now();
    
    // Pen Ruler dynamic speed: smooth acceleration/deceleration cycle
    // Uses integral of sin-based speed to get smooth position
    let rulerAccumulatedAngle = 0;
    let rulerLastElapsed = 0;
    // Cycle period in ms: how long one full slow->fast->slow cycle takes (20 seconds for very smooth feel)
    const rulerCyclePeriodMs = 20000;
    // Min speed: very slow orbit (0.2 rotations/sec)
    const rulerMinSpeed = 0.2;
    // Max speed: 5 full rotations/sec at peak
    const rulerMaxSpeed = 5.0;

    function updateOrbit() {
        const elapsed = Date.now() - startTime;

        orbitItems.forEach((item, index) => {
            const config = orbitConfigs[index % orbitConfigs.length];
            
            let currentProgress;
            if (config.mode === 'dynamic') {
                // Pen Ruler: smooth sinusoidal speed breathing
                // speed(t) = minSpeed + (maxSpeed - minSpeed) * (0.5 - 0.5 * cos(2*PI*t/T))
                // This gives a smooth 0->1->0 envelope over each cycle
                const dt = (elapsed - rulerLastElapsed) / 1000; // delta in seconds
                rulerLastElapsed = elapsed;
                const cyclePhase = (elapsed / rulerCyclePeriodMs) * 2 * Math.PI;
                const speedEnvelope = 0.5 - 0.5 * Math.cos(cyclePhase); // 0 to 1 smoothly
                const currentSpeed = rulerMinSpeed + (rulerMaxSpeed - rulerMinSpeed) * speedEnvelope; // rotations per second
                rulerAccumulatedAngle += currentSpeed * dt; // accumulated rotations
                currentProgress = rulerAccumulatedAngle % 1;
            } else if (config.mode === 'chaotic') { // Bezier Curve: Slow & Random
                currentProgress = (elapsed * config.speed) % 1;
            } else {
                currentProgress = (elapsed * config.speed) % 1;
            }

            // Screen size adjustment
            const isMobile = window.innerWidth < 768;
            const scale = isMobile ? 0.6 : 1.0;

            // Base angle in radians
            let angle = (config.startAngle * (Math.PI / 180)) + (currentProgress * 2 * Math.PI * config.direction);
            
            // Calculate position in 3D space
            let rx = config.radiusX;
            let ry = config.radiusY;
            let rz = config.radiusZ;

            // Add extra randomness to Bezier Curve (index 1)
            if (config.mode === 'chaotic') {
                // Randomly shift radii to move from sides and top
                rx += Math.sin(elapsed * 0.0007) * 50;
                ry += Math.cos(elapsed * 0.0005) * 60;
                angle += Math.sin(elapsed * 0.0003) * 0.5; // Extra wobble in angle
            }
            
            // Add gentle randomness to Pen Ruler (index 3)
            if (config.mode === 'dynamic') {
                angle += Math.sin(elapsed * 0.0004) * 0.15;
            }

            let x = Math.cos(angle) * rx * scale;
            let y = Math.sin(angle) * ry * scale;
            let z = Math.sin(angle) * rz * scale;

            // Apply tilt/rotation to the orbit plane
            if (config.orbitType === 'diagonal') {
                const tiltRad = config.tiltX * (Math.PI / 180);
                const tempY = y;
                y = tempY * Math.cos(tiltRad) - z * Math.sin(tiltRad);
                z = tempY * Math.sin(tiltRad) + z * Math.cos(tiltRad);
            } else if (config.orbitType === 'vertical') {
                const tempX = x;
                x = y;
                y = tempX;
            }

            const icon = item.querySelector('.float-element');
            const normalizedZ = (z + rz) / (2 * rz);
            let depthScale = 0.7 + (normalizedZ * 0.6);
            const opacity = 0.4 + (normalizedZ * 0.6);

            item.style.transform = `translate3d(${x}px, ${y}px, ${z}px) scale(${depthScale})`;
            item.style.opacity = opacity;
            item.style.zIndex = z > 0 ? 15 : 1;

            if (icon) {
                icon.style.transform = `rotate(${currentProgress * -360 * config.direction}deg)`;
            }
        });

        requestAnimationFrame(updateOrbit);
    }
    
    // Start animation
    updateOrbit();
}


// ===== Rating Buttons Golden Glow Animation =====
function initRatingGlowAnimation() {
    const ratingBreakdown = document.getElementById('rating-breakdown');
    const ratingHint = document.getElementById('rating-hint');
    if (!ratingBreakdown || !ratingHint) return;
    
    let isAutoAnimating = false;
    let timeouts = [];

    function clearAllTimeouts() {
        timeouts.forEach(t => clearTimeout(t));
        timeouts = [];
    }

    function prepareHintText() {
        const text = ratingHint.textContent.trim();
        ratingHint.innerHTML = '';
        
        try {
            const segmenter = new Intl.Segmenter('ar', { granularity: 'grapheme' });
            const segments = segmenter.segment(text);
            const fragment = document.createDocumentFragment();
            
            for (const { segment } of segments) {
                const span = document.createElement('span');
                span.className = 'letter';
                span.textContent = segment;
                if (segment === ' ') {
                    span.style.whiteSpace = 'pre';
                }
                fragment.appendChild(span);
            }
            ratingHint.appendChild(fragment);
        } catch (e) {
            [...text].forEach(char => {
                const span = document.createElement('span');
                span.className = 'letter';
                span.textContent = char;
                ratingHint.appendChild(span);
            });
        }
    }
    
    prepareHintText();
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Start animation if not already running and not in button mode
                if (!isAutoAnimating && !ratingHint.classList.contains('btn-mode')) {
                    startCombinedSequence();
                }
            } else {
                // Stop animation when out of view to reset state
                clearAllTimeouts();
                isAutoAnimating = false;
                
                // Reset visual states
                document.querySelectorAll('.rating-row').forEach(r => r.classList.remove('golden-glow', 'glow-fade-out'));
                document.querySelectorAll('.rating-hint .letter').forEach(l => l.classList.remove('glow', 'fade-out'));
            }
        });
    }, {
        threshold: 0.1
    });
    
    observer.observe(ratingBreakdown);
    
    // AUTO-START: Trigger animation on page load as if "Select All" was clicked
    // This ensures the animation loop starts immediately without user interaction
    setTimeout(() => {
        if (!isAutoAnimating && !ratingHint.classList.contains('btn-mode')) {
            // Check if element is visible in viewport
            const rect = ratingBreakdown.getBoundingClientRect();
            const isVisible = (rect.top < window.innerHeight && rect.bottom >= 0);
            if (isVisible) {
                startCombinedSequence();
            }
        }
    }, 100);
    
    function startCombinedSequence() {
        if (isAutoAnimating || ratingHint.classList.contains('btn-mode')) return;
        isAutoAnimating = true;
        
        const ratingRows = document.querySelectorAll('.rating-row');
        if (ratingRows.length === 0) {
            isAutoAnimating = false;
            return;
        }
        
        ratingRows.forEach(row => row.classList.remove('golden-glow', 'glow-fade-out'));
        
        const delayBetween = 600;
        
        ratingRows.forEach((row, index) => {
            let t = setTimeout(() => {
                row.classList.add('golden-glow');
                
                if (index === ratingRows.length - 1) {
                    let t2 = setTimeout(() => {
                        ratingRows.forEach((offRow, offIndex) => {
                            let t3 = setTimeout(() => {
                                offRow.classList.remove('golden-glow');
                                offRow.classList.add('glow-fade-out');
                                
                                // Trigger text animation when stars start fading
                                if (offIndex === 0) { // Start as soon as the first one starts fading
                                    let t4 = setTimeout(() => {
                                        animateHintText();
                                    }, 200); 
                                    timeouts.push(t4);
                                }
                                
                                let t5 = setTimeout(() => {
                                    offRow.classList.remove('glow-fade-out');
                                }, 1200);
                                timeouts.push(t5);
                            }, offIndex * 250);
                            timeouts.push(t3);
                        });
                    }, delayBetween);
                    timeouts.push(t2);
                }
            }, index * delayBetween);
            timeouts.push(t);
        });
    }
    
    function animateHintText() {
        if (ratingHint.classList.contains('btn-mode')) {
            isAutoAnimating = false;
            return;
        }
        
        const letters = ratingHint.querySelectorAll('.letter');
        if (letters.length === 0) {
            // If no letters found, re-prepare the text and restart the sequence
            prepareHintText();
            isAutoAnimating = false;
            // Schedule restart to continue the loop
            let tRetry = setTimeout(() => {
                const rect = ratingBreakdown.getBoundingClientRect();
                const isVisible = (rect.top < window.innerHeight && rect.bottom >= 0);
                if (isVisible && !ratingHint.classList.contains('btn-mode')) {
                    startCombinedSequence();
                }
            }, 500);
            timeouts.push(tRetry);
            return;
        }

        const letterDelay = 80;
        
        letters.forEach((letter, index) => {
            // 1. Light up each letter
            let tLight = setTimeout(() => {
                letter.classList.remove('fade-out');
                letter.classList.add('glow');
                
                // 2. NEW LOGIC: When we reach the last letter (حرف الزين), start fading out ALL letters
                if (index === letters.length - 1) {
                    let tWait = setTimeout(() => {
                        letters.forEach((l, i) => {
                            let tFade = setTimeout(() => {
                                l.classList.remove('glow');
                                l.classList.add('fade-out');
                                
                                // Restart sequence after all letters faded
                                if (i === letters.length - 1) {
                                    let tRestart = setTimeout(() => {
                                        isAutoAnimating = false;
                                        // Check if still in view to continue loop
                                        const rect = ratingBreakdown.getBoundingClientRect();
                                        const isVisible = (rect.top < window.innerHeight && rect.bottom >= 0);
                                        if (isVisible && !ratingHint.classList.contains('btn-mode')) {
                                            startCombinedSequence();
                                        }
                                    }, 1000); // Reduced restart delay for smoother loop
                                    timeouts.push(tRestart);
                                }
                            }, i * 40);
                            timeouts.push(tFade);
                        });
                    }, 100); // Very short delay after last letter lights up before starting fade
                    timeouts.push(tWait);
                }
            }, index * letterDelay);
            timeouts.push(tLight);
        });
    }

    const ratingRows = document.querySelectorAll('.rating-row');
    ratingRows.forEach(row => {
        row.addEventListener('click', function() {
            switchToButtonMode();
        });
    });

    function switchToButtonMode() {
        clearAllTimeouts();
        isAutoAnimating = true; 
        
        document.querySelectorAll('.rating-row').forEach(r => {
            r.classList.remove('golden-glow', 'glow-fade-out');
        });
        document.querySelectorAll('.rating-hint .letter').forEach(l => {
            l.classList.remove('glow', 'fade-out');
        });
        
        if (!ratingHint.classList.contains('btn-mode')) {
            const currentLang = window.i18n ? window.i18n.currentLang : 'ar';
            const selectAllText = currentLang === 'ar' ? 'حدد الكل' : 'Select All';
            
            ratingHint.classList.add('btn-mode');
            ratingHint.textContent = selectAllText;
            
            ratingHint.onclick = function(e) {
                e.preventDefault();
                resetToDefault();
            };
        }
    }

    function resetToDefault() {
        ratingHint.classList.remove('btn-mode');
        ratingHint.onclick = null;
        
        const currentLang = window.i18n ? window.i18n.currentLang : 'ar';
        const originalText = window.i18n ? window.i18n.t('testimonials.ratingHint') : (currentLang === 'ar' ? 'اختر تقييمًا لعرض المزيد.' : 'Select a rating to see more.');
        
        ratingHint.textContent = originalText;
        prepareHintText();
        
        isAutoAnimating = false;
        startCombinedSequence(); 
        
        if (window.showAllTestimonials) window.showAllTestimonials();
    }
}

// ===== Footer Description Animation - Light up until "في" then fade out =====
function initFooterDescAnimation() {
    const footerDesc = document.getElementById('footer-desc-animated');
    if (!footerDesc) return;

    let timeouts = [];
    let isAnimating = false;

    function clearAllTimeouts() {
        timeouts.forEach(t => clearTimeout(t));
        timeouts = [];
    }

    function prepareFooterText() {
        const currentLang = window.i18n ? window.i18n.currentLang : 'ar';
        const text = currentLang === 'ar' 
            ? 'مصمم جرافيك متخصص في إنشاء تصاميم نظيفة وجذابة تخدم هدفاً واضحاً'
            : 'Graphic designer specialized in creating clean and attractive designs that serve a clear purpose';
        
        footerDesc.innerHTML = '';
        
        try {
            const segmenter = new Intl.Segmenter(currentLang === 'ar' ? 'ar' : 'en', { granularity: 'grapheme' });
            const segments = segmenter.segment(text);
            const fragment = document.createDocumentFragment();
            
            for (const { segment } of segments) {
                const span = document.createElement('span');
                span.className = 'footer-letter';
                span.textContent = segment;
                if (segment === ' ') {
                    span.style.whiteSpace = 'pre';
                }
                fragment.appendChild(span);
            }
            footerDesc.appendChild(fragment);
        } catch (e) {
            [...text].forEach(char => {
                const span = document.createElement('span');
                span.className = 'footer-letter';
                span.textContent = char;
                footerDesc.appendChild(span);
            });
        }
    }

    prepareFooterText();

    // Find the index of "في" in the text (for Arabic) or "in" (for English)
    function findTriggerIndex() {
        const currentLang = window.i18n ? window.i18n.currentLang : 'ar';
        const text = footerDesc.textContent;
        
        if (currentLang === 'ar') {
            // Find "في" - it's at position after "متخصص "
            const searchWord = 'في';
            const index = text.indexOf(searchWord);
            if (index !== -1) {
                // Return the index of the last letter of "في" (which is ي)
                return index + searchWord.length - 1;
            }
        } else {
            // For English, find "in"
            const searchWord = 'in';
            const index = text.indexOf(searchWord);
            if (index !== -1) {
                return index + searchWord.length - 1;
            }
        }
        return Math.floor(text.length / 3); // Fallback: 1/3 of text
    }

    function startFooterAnimation() {
        if (isAnimating) return;
        isAnimating = true;

        const letters = footerDesc.querySelectorAll('.footer-letter');
        if (letters.length === 0) {
            prepareFooterText();
            isAnimating = false;
            setTimeout(startFooterAnimation, 500);
            return;
        }

        const triggerIndex = findTriggerIndex();
        const letterDelay = 60; // Speed for lighting up each letter

        // Reset all letters
        letters.forEach(letter => {
            letter.classList.remove('glow', 'fade-out');
        });

        // Phase 1: Light up letters one by one until trigger index
        let currentIndex = 0;

        function lightUpNextLetter() {
            if (currentIndex < letters.length) {
                letters[currentIndex].classList.add('glow');
                currentIndex++;

                // When we reach the trigger word "في", start fading
                if (currentIndex > triggerIndex) {
                    // Start fading out from the beginning, letter by letter
                    let fadeIndex = 0;
                    function fadeNextLetter() {
                        if (fadeIndex < letters.length) {
                            // Continue lighting up remaining letters
                            if (currentIndex < letters.length) {
                                letters[currentIndex].classList.add('glow');
                                currentIndex++;
                            }
                            
                            // Fade out from beginning
                            letters[fadeIndex].classList.remove('glow');
                            letters[fadeIndex].classList.add('fade-out');
                            fadeIndex++;

                            let t = setTimeout(fadeNextLetter, letterDelay);
                            timeouts.push(t);
                        } else {
                            // All letters have faded, restart after a pause
                            let tRestart = setTimeout(() => {
                                isAnimating = false;
                                // Check if visible before restarting
                                const rect = footerDesc.getBoundingClientRect();
                                const isVisible = (rect.top < window.innerHeight && rect.bottom >= 0);
                                if (isVisible) {
                                    startFooterAnimation();
                                }
                            }, 1500);
                            timeouts.push(tRestart);
                        }
                    }
                    let t = setTimeout(fadeNextLetter, letterDelay);
                    timeouts.push(t);
                } else {
                    let t = setTimeout(lightUpNextLetter, letterDelay);
                    timeouts.push(t);
                }
            }
        }

        lightUpNextLetter();
    }

    // Intersection Observer to start animation when visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (!isAnimating) {
                    startFooterAnimation();
                }
            } else {
                clearAllTimeouts();
                isAnimating = false;
                // Reset letters
                document.querySelectorAll('.footer-letter').forEach(l => {
                    l.classList.remove('glow', 'fade-out');
                });
            }
        });
    }, { threshold: 0.1 });

    observer.observe(footerDesc);

    // Re-initialize on language change
    window.addEventListener('languageChanged', function() {
        clearAllTimeouts();
        isAnimating = false;
        prepareFooterText();
        
        // Restart if visible
        const rect = footerDesc.getBoundingClientRect();
        const isVisible = (rect.top < window.innerHeight && rect.bottom >= 0);
        if (isVisible) {
            setTimeout(startFooterAnimation, 500);
        }
    });
}
