// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    mirror: false
});

// Initialize Bootstrap tooltips
const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    if (window.scrollY > 60) {
        navbar.classList.add('shadow-sm');
        navbar.style.padding = '0.7rem 0';
        navbar.style.background = 'rgba(5, 7, 18, 0.55)';
    } else {
        navbar.classList.remove('shadow-sm');
        navbar.style.padding = '';
        navbar.style.background = 'rgba(5, 7, 18, 0.25)';
    }
});

// Form submission handling with animation
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Here you would typically send the data to a server
        console.log('Form submitted:', data);
        
        // Show success message using Bootstrap alert with animation
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert alert-success alert-dismissible fade show mt-3';
        alertDiv.innerHTML = `
            <i class="fas fa-check-circle me-2"></i>
            Thank you for your message! I will get back to you soon.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;
        
        // Add alert with animation
        contactForm.parentNode.insertBefore(alertDiv, contactForm.nextSibling);
        
        // Reset form with animation
        const formElements = this.elements;
        for (let i = 0; i < formElements.length; i++) {
            if (formElements[i].type !== 'submit') {
                formElements[i].value = '';
            }
        }
    });
}

// Add active class to nav links on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href')?.slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Reveal animations (IntersectionObserver)
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length > 0) {
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
        revealEls.forEach(el => el.classList.add('is-visible'));
    } else {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.18 });

        revealEls.forEach(el => revealObserver.observe(el));
    }
}

// Typing effect for hero name (safe: updates only textContent)
const heroTyped = document.getElementById('heroTyped');
if (heroTyped) {
    const typedText = heroTyped.getAttribute('aria-label') || 'Jils Shaiju';
    heroTyped.textContent = '';

    let i = 0;
    const typeWriter = () => {
        if (i <= typedText.length) {
            heroTyped.textContent = typedText.slice(0, i);
            i++;
            setTimeout(typeWriter, 90);
        }
    };
    typeWriter();
}

// Space starfield animation (canvas)
const canvas = document.getElementById('spaceCanvas');
if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
        let width = 0;
        let height = 0;
        let dpr = 1;

        const stars = [];
        const starCount = () => Math.min(180, Math.max(70, Math.floor((width * height) / 16000)));

        function resize() {
            dpr = window.devicePixelRatio || 1;
            width = window.innerWidth;
            height = window.innerHeight;

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            stars.length = 0;
            const n = starCount();
            for (let i = 0; i < n; i++) {
                stars.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    r: Math.random() * 1.6 + 0.2,
                    s: Math.random() * 0.5 + 0.2,
                    tw: Math.random() * Math.PI * 2
                });
            }
        }

        function draw() {
            ctx.clearRect(0, 0, width, height);

            // Subtle nebula glow
            const g = ctx.createRadialGradient(width * 0.5, height * 0.1, 0, width * 0.5, height * 0.1, Math.max(width, height) * 0.7);
            g.addColorStop(0, 'rgba(109, 40, 217, 0.12)');
            g.addColorStop(0.5, 'rgba(6, 182, 212, 0.06)');
            g.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, width, height);

            for (const star of stars) {
                star.y += star.s;
                if (star.y > height + 10) {
                    star.y = -10;
                    star.x = Math.random() * width;
                }
                star.tw += 0.02;
                const alpha = 0.35 + 0.65 * Math.abs(Math.sin(star.tw));
                ctx.fillStyle = `rgba(234, 242, 255, ${alpha})`;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function animate() {
            draw();
            requestAnimationFrame(animate);
        }

        resize();
        window.addEventListener('resize', resize);
        animate();
    }
}

// Profile picture upload preview (localStorage)
const profileInput = document.getElementById('profileInput');
const profilePreview = document.getElementById('profilePreview');
const profileRemove = document.getElementById('profileRemove');
const profileStorageKey = 'portfolioProfilePic';
const defaultPic = 'https://via.placeholder.com/320x320.png?text=Upload+Photo';

if (profilePreview) {
    const saved = localStorage.getItem(profileStorageKey);
    if (saved) profilePreview.src = saved;
}

if (profileInput) {
    profileInput.addEventListener('change', () => {
        const file = profileInput.files && profileInput.files[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('Please select an image file.');
            return;
        }

        // Keep it simple: convert to DataURL for preview persistence.
        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = String(reader.result || '');
            if (!dataUrl) return;
            localStorage.setItem(profileStorageKey, dataUrl);
            profilePreview.src = dataUrl;
        };
        reader.readAsDataURL(file);
    });
}

if (profileRemove) {
    profileRemove.addEventListener('click', () => {
        localStorage.removeItem(profileStorageKey);
        if (profileInput) profileInput.value = '';
        if (profilePreview) profilePreview.src = defaultPic;
    });
}

// Add hover effect to project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.querySelector('.project-overlay').style.opacity = '1';
    });
    
    card.addEventListener('mouseleave', function() {
        this.querySelector('.project-overlay').style.opacity = '0';
    });
});
