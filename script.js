// Advanced Hello World JavaScript
class AdvancedHelloWorld {
    constructor() {
        this.clickCount = 0;
        this.greetCount = 0;
        this.startTime = Date.now();
        this.currentLanguage = 'en';
        this.isAnimating = false;
        
        // Greeting messages in different languages
        this.greetings = {
            en: { hello: 'Hello', world: 'World', message: 'Welcome to the most advanced Hello World experience!' },
            es: { hello: 'Hola', world: 'Mundo', message: '¡Bienvenido a la experiencia Hello World más avanzada!' },
            fr: { hello: 'Bonjour', world: 'Monde', message: 'Bienvenue dans l\'expérience Hello World la plus avancée!' },
            de: { hello: 'Hallo', world: 'Welt', message: 'Willkommen zur fortschrittlichsten Hello World Erfahrung!' },
            ja: { hello: 'こんにちは', world: '世界', message: '最も高度な Hello World 体験へようこそ！' },
            zh: { hello: '你好', world: '世界', message: '欢迎来到最先进的 Hello World 体验！' },
            ar: { hello: 'مرحبا', world: 'عالم', message: 'مرحبا بكم في أكثر تجربة Hello World تقدما!' },
            ru: { hello: 'Привет', world: 'Мир', message: 'Добро пожаловать в самый продвинутый Hello World опыт!' }
        };
        
        this.surpriseMessages = [
            "🎉 You're awesome!",
            "🌟 Keep exploring!",
            "🚀 To infinity and beyond!",
            "💫 Magic happens here!",
            "🎈 You found a secret!",
            "🌈 Colorful greetings!",
            "⚡ Powered by creativity!",
            "🎪 Welcome to the show!"
        ];
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.startTimer();
        this.initTheme();
        this.createInitialParticles();
        this.initIntersectionObserver();
    }
    
    bindEvents() {
        // Button event listeners
        document.getElementById('greetBtn').addEventListener('click', () => this.handleGreeting());
        document.getElementById('animateBtn').addEventListener('click', () => this.animateText());
        document.getElementById('surpriseBtn').addEventListener('click', () => this.showSurprise());
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());
        document.getElementById('languageSelect').addEventListener('change', (e) => this.changeLanguage(e.target.value));
        
        // Add click tracking to all interactive elements
        document.addEventListener('click', (e) => {
            if (e.target.matches('button, .feature-card, .stat-item')) {
                this.incrementClick();
                this.createClickParticles(e);
            }
        });
        
        // Notification close button
        document.querySelector('.notification-close').addEventListener('click', () => {
            this.hideNotification();
        });
        
        // Feature card interactions
        document.querySelectorAll('.feature-card').forEach(card => {
            card.addEventListener('click', () => this.handleFeatureClick(card));
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        
        // Mouse move effects
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    }
    
    handleGreeting() {
        this.greetCount++;
        this.updateGreetCounter();
        
        const greeting = this.greetings[this.currentLanguage];
        const message = `${greeting.hello} ${greeting.world}! 🌍`;
        
        this.showNotification(message);
        this.animateTitle();
        this.createCelebrationParticles();
        
        // Add special effects every 5th greeting
        if (this.greetCount % 5 === 0) {
            this.triggerSpecialEffect();
        }
    }
    
    animateText() {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        const mainTitle = document.getElementById('mainTitle');
        
        mainTitle.classList.add('animate-text');
        
        setTimeout(() => {
            mainTitle.classList.remove('animate-text');
            this.isAnimating = false;
        }, 1000);
        
        this.createWaveParticles();
    }
    
    showSurprise() {
        const randomMessage = this.surpriseMessages[Math.floor(Math.random() * this.surpriseMessages.length)];
        this.showNotification(randomMessage);
        
        // Random color change for shapes
        this.randomizeShapeColors();
        
        // Create burst of particles
        this.createBurstParticles();
        
        // Random animation effect
        const effects = ['shake', 'pulse', 'bounce'];
        const randomEffect = effects[Math.floor(Math.random() * effects.length)];
        document.body.classList.add(randomEffect);
        
        setTimeout(() => {
            document.body.classList.remove(randomEffect);
        }, 1000);
    }
    
    changeLanguage(lang) {
        this.currentLanguage = lang;
        const greeting = this.greetings[lang];
        
        // Update title text
        const titleWords = document.querySelectorAll('.title-word');
        titleWords[0].textContent = greeting.hello;
        titleWords[0].setAttribute('data-text', greeting.hello);
        titleWords[1].textContent = greeting.world;
        titleWords[1].setAttribute('data-text', greeting.world);
        
        // Update subtitle
        document.getElementById('subtitle').textContent = greeting.message;
        
        this.showNotification(`Language changed to ${this.getLanguageName(lang)}! 🌍`);
    }
    
    getLanguageName(code) {
        const names = {
            en: 'English', es: 'Spanish', fr: 'French', de: 'German',
            ja: 'Japanese', zh: 'Chinese', ar: 'Arabic', ru: 'Russian'
        };
        return names[code] || 'Unknown';
    }
    
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        
        // Update theme button icon
        const themeBtn = document.getElementById('themeToggle');
        themeBtn.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        
        // Save theme preference
        localStorage.setItem('theme', newTheme);
        
        this.showNotification(`Switched to ${newTheme} theme! ${newTheme === 'dark' ? '🌙' : '☀️'}`);
    }
    
    initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        const themeBtn = document.getElementById('themeToggle');
        themeBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    }
    
    incrementClick() {
        this.clickCount++;
        document.getElementById('clickCounter').textContent = this.clickCount;
    }
    
    updateGreetCounter() {
        document.getElementById('greetCounter').textContent = this.greetCount;
    }
    
    startTimer() {
        setInterval(() => {
            const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
            const minutes = Math.floor(elapsed / 60);
            const seconds = elapsed % 60;
            
            document.getElementById('timeDisplay').textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }
    
    showNotification(message) {
        const notification = document.getElementById('notification');
        const text = notification.querySelector('.notification-text');
        
        text.textContent = message;
        notification.classList.add('show');
        
        // Auto-hide after 4 seconds
        setTimeout(() => {
            this.hideNotification();
        }, 4000);
    }
    
    hideNotification() {
        document.getElementById('notification').classList.remove('show');
    }
    
    animateTitle() {
        const title = document.getElementById('mainTitle');
        title.classList.add('pulse');
        
        setTimeout(() => {
            title.classList.remove('pulse');
        }, 600);
    }
    
    createClickParticles(event) {
        const particleCount = 8;
        const colors = ['#667eea', '#764ba2', '#f093fb', '#ed8936'];
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particle.style.left = event.clientX + 'px';
            particle.style.top = event.clientY + 'px';
            
            // Random direction
            const angle = (Math.PI * 2 * i) / particleCount;
            const velocity = 50 + Math.random() * 50;
            const deltaX = Math.cos(angle) * velocity;
            const deltaY = Math.sin(angle) * velocity;
            
            particle.style.setProperty('--deltaX', deltaX + 'px');
            particle.style.setProperty('--deltaY', deltaY + 'px');
            
            document.getElementById('particleContainer').appendChild(particle);
            
            // Remove particle after animation
            setTimeout(() => {
                particle.remove();
            }, 3000);
        }
    }
    
    createCelebrationParticles() {
        const container = document.getElementById('particleContainer');
        const particleCount = 20;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * window.innerWidth + 'px';
            particle.style.top = window.innerHeight + 'px';
            particle.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
            particle.style.animation = `particleFloat ${2 + Math.random() * 2}s ease-out forwards`;
            
            container.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 4000);
        }
    }
    
    createWaveParticles() {
        const container = document.getElementById('particleContainer');
        const particleCount = 15;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = (i * (window.innerWidth / particleCount)) + 'px';
            particle.style.top = '50%';
            particle.style.background = '#667eea';
            particle.style.animationDelay = (i * 0.1) + 's';
            
            container.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 3000);
        }
    }
    
    createBurstParticles() {
        const container = document.getElementById('particleContainer');
        const particleCount = 30;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = centerX + 'px';
            particle.style.top = centerY + 'px';
            particle.style.background = `hsl(${Math.random() * 360}, 80%, 60%)`;
            particle.style.width = (4 + Math.random() * 6) + 'px';
            particle.style.height = particle.style.width;
            
            container.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 3000);
        }
    }
    
    createInitialParticles() {
        // Create some ambient particles on load
        setTimeout(() => {
            this.createCelebrationParticles();
        }, 1000);
    }
    
    randomizeShapeColors() {
        const shapes = document.querySelectorAll('.shape');
        const colors = ['#667eea', '#764ba2', '#f093fb', '#ed8936', '#9f7aea'];
        
        shapes.forEach(shape => {
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            shape.style.background = randomColor;
        });
    }
    
    triggerSpecialEffect() {
        // Special milestone effect
        document.body.style.animation = 'none';
        document.body.offsetHeight; // Trigger reflow
        document.body.style.animation = 'pulse 0.8s ease-in-out';
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 800);
        
        this.showNotification(`🎉 Milestone reached! ${this.greetCount} greetings!`);
    }
    
    handleFeatureClick(card) {
        const feature = card.getAttribute('data-feature');
        const messages = {
            animations: '🎨 Smooth animations make everything beautiful!',
            multilingual: '🌍 Greetings from around the world!',
            interactive: '⚡ Click, hover, and interact with everything!',
            responsive: '📱 Perfect on desktop, tablet, and mobile!'
        };
        
        this.showNotification(messages[feature] || 'Feature clicked!');
        card.classList.add('pulse');
        
        setTimeout(() => {
            card.classList.remove('pulse');
        }, 600);
    }
    
    handleKeyboard(event) {
        // Keyboard shortcuts
        switch(event.key) {
            case 'h':
            case 'H':
                if (event.ctrlKey || event.metaKey) {
                    event.preventDefault();
                    this.handleGreeting();
                }
                break;
            case 'a':
            case 'A':
                if (event.ctrlKey || event.metaKey) {
                    event.preventDefault();
                    this.animateText();
                }
                break;
            case 's':
            case 'S':
                if (event.ctrlKey || event.metaKey) {
                    event.preventDefault();
                    this.showSurprise();
                }
                break;
            case 't':
            case 'T':
                if (event.ctrlKey || event.metaKey) {
                    event.preventDefault();
                    this.toggleTheme();
                }
                break;
        }
    }
    
    handleMouseMove(event) {
        // Create subtle mouse trail effect (throttled)
        if (Math.random() > 0.95) { // Only 5% chance to create particle
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = event.clientX + 'px';
            particle.style.top = event.clientY + 'px';
            particle.style.width = '2px';
            particle.style.height = '2px';
            particle.style.background = 'rgba(102, 126, 234, 0.3)';
            particle.style.animation = 'particleFloat 1s ease-out forwards';
            
            document.getElementById('particleContainer').appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 1000);
        }
    }
    
    initIntersectionObserver() {
        // Animate elements when they come into view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        // Observe feature cards
        document.querySelectorAll('.feature-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AdvancedHelloWorld();
    
    // Add some loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Add some console Easter eggs
console.log('%c🌟 Welcome to Advanced Hello World! 🌟', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cKeyboard shortcuts:', 'color: #764ba2; font-size: 14px; font-weight: bold;');
console.log('Ctrl/Cmd + H: Say Hello');
console.log('Ctrl/Cmd + A: Animate Text');
console.log('Ctrl/Cmd + S: Surprise');
console.log('Ctrl/Cmd + T: Toggle Theme');
console.log('%cMade with ❤️ and lots of ☕', 'color: #f093fb; font-style: italic;');
