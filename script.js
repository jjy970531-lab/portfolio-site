// Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            navMenu.classList.remove('active');
        }
    });
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            entry.target.classList.remove('visible');
        }
    });
}, observerOptions);

// Observe project cards
document.querySelectorAll('.project-card').forEach((card, index) => {
    observer.observe(card);
    // Stagger animation delay
    card.style.transitionDelay = `${index * 0.2}s`;
});

// Observe contact section
const contactInfo = document.querySelector('.contact-info');
const contactFormElement = document.querySelector('.contact-form');

if (contactInfo) observer.observe(contactInfo);
if (contactFormElement) observer.observe(contactFormElement);

// Parallax Effect for Hero
const heroImage = document.querySelector('.profile-image');
let isHovering = false;
let parallaxY = 0;

// Store parallax value instead of directly setting transform
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && heroImage) {
        const heroHeight = hero.offsetHeight;
        if (scrolled < heroHeight) {
            parallaxY = scrolled * 0.3;
            updateImageTransform();
        } else {
            parallaxY = 0;
            updateImageTransform();
        }
    }
});

// Update transform considering both parallax and hover state
function updateImageTransform() {
    if (isHovering) {
        heroImage.style.transform = `rotate(0deg) scale(1.05) translateY(${parallaxY}px)`;
    } else {
        heroImage.style.transform = `rotate(-5deg) translateY(${parallaxY}px)`;
    }
}

// Handle hover events
if (heroImage) {
    heroImage.addEventListener('mouseenter', () => {
        isHovering = true;
        updateImageTransform();
    });
    
    heroImage.addEventListener('mouseleave', () => {
        isHovering = false;
        updateImageTransform();
    });
}

// Floating Emojis Animation
const floatingEmojis = document.querySelectorAll('.floating-emoji');
floatingEmojis.forEach((emoji, index) => {
    emoji.style.animationDelay = `${index * 0.3}s`;
});

// Project Cards Hover Effect and Click Navigation
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    // Make card clickable
    card.style.cursor = 'pointer';
    
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) rotate(2deg)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotate(0deg)';
    });
    
    // Click event to navigate to project page
    card.addEventListener('click', function() {
        const projectNumber = this.getAttribute('data-project');
        if (projectNumber) {
            window.location.href = `project${projectNumber}.html`;
        }
    });
});

// Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (name && email && message) {
            // Show success message (you can replace this with actual form submission)
            alert(`감사합니다, ${name}님! 메시지가 전송되었습니다. ✨`);
            
            // Reset form
            contactForm.reset();
            
            // Add celebration animation
            createConfetti();
        }
    });
}

// Confetti Animation
function createConfetti() {
    const colors = ['#FF6B9D', '#C77DFF', '#4ECDC4', '#FFE66D', '#FF8C42'];
    const emojis = ['🎉', '✨', '🌟', '💫', '🎈'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.fontSize = Math.random() * 20 + 15 + 'px';
            confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            confetti.style.animation = `confettiFall ${Math.random() * 2 + 2}s linear forwards`;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }, i * 50);
    }
}

// Add confetti animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 14, 39, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(255, 107, 157, 0.2)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Cursor Trail Effect (Optional - can be removed if too much)
let mouseX = 0;
let mouseY = 0;
let trail = [];

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Only create trail on hero section
    const hero = document.querySelector('.hero');
    if (hero && isElementInViewport(hero)) {
        createTrail(mouseX, mouseY);
    }
});

function createTrail(x, y) {
    const trailDot = document.createElement('div');
    trailDot.style.position = 'fixed';
    trailDot.style.left = x + 'px';
    trailDot.style.top = y + 'px';
    trailDot.style.width = '4px';
    trailDot.style.height = '4px';
    trailDot.style.borderRadius = '50%';
    trailDot.style.background = `linear-gradient(45deg, var(--color-pink), var(--color-purple))`;
    trailDot.style.pointerEvents = 'none';
    trailDot.style.zIndex = '9998';
    trailDot.style.opacity = '0.6';
    trailDot.style.transition = 'opacity 0.5s';
    
    document.body.appendChild(trailDot);
    
    setTimeout(() => {
        trailDot.style.opacity = '0';
        setTimeout(() => trailDot.remove(), 500);
    }, 100);
}

function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Add some random sparkle effects
function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.position = 'fixed';
    sparkle.style.left = Math.random() * 100 + '%';
    sparkle.style.top = Math.random() * 100 + '%';
    sparkle.style.fontSize = '20px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '9997';
    sparkle.style.opacity = '0';
    sparkle.style.animation = 'sparkle 2s ease-in-out';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => sparkle.remove(), 2000);
}

// Add sparkle animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkle {
        0%, 100% {
            opacity: 0;
            transform: scale(0);
        }
        50% {
            opacity: 1;
            transform: scale(1) rotate(180deg);
        }
    }
`;
document.head.appendChild(sparkleStyle);

// Create sparkles periodically
setInterval(() => {
    if (Math.random() > 0.7) {
        createSparkle();
    }
}, 3000);

// Portfolio Download Button - Visual Feedback
const downloadBtn = document.querySelector('.download-btn');
if (downloadBtn) {
    downloadBtn.addEventListener('click', function(e) {
        // Add visual feedback on click
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
}

