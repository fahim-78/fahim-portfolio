document.addEventListener('DOMContentLoaded', () => {
    
    // CUSTOM CURSOR
    const dot = document.getElementById('cursor-dot');
    const circle = document.getElementById('cursor-circle');

    document.addEventListener('mousemove', (e) => {
        const { clientX: x, clientY: y } = e;
        
        // Immediate position for dot
        dot.style.transform = `translate(${x}px, ${y}px)`;
        
        // Delayed position for circle (smooth lag)
        circle.animate({
            transform: `translate(${x}px, ${y}px)`
        }, { duration: 500, fill: "forwards" });
    });

    // Cursor interactivty on hover
    const links = document.querySelectorAll('a, button, .btn, .skill-card, .work-item');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            circle.style.width = '60px';
            circle.style.height = '60px';
            circle.style.borderColor = 'var(--text-primary)';
            circle.style.backgroundColor = 'var(--accent-color)';
            circle.style.mixBlendMode = 'difference';
            circle.style.opacity = '1';
        });
        link.addEventListener('mouseleave', () => {
            circle.style.width = '32px';
            circle.style.height = '32px';
            circle.style.borderColor = 'var(--accent-color)';
            circle.style.backgroundColor = 'transparent';
            circle.style.mixBlendMode = 'normal';
            circle.style.opacity = '0.5';
        });
    });

    // SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => revealOnScroll.observe(el));

    // NAVBAR SCROLL EFFECT
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // MOBILE MENU TOGGLE
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const menuLinks = navLinks.querySelectorAll('a');

    const toggleMenu = () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : 'auto';
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // SMOOTH SCROLL WITH OFFSET
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = nav.offsetHeight;
                window.scrollTo({
                    top: target.offsetTop - navHeight,
                    behavior: 'smooth'
                });
            }
        });
    });

    // CONTACT FORM SUBMISSION
    const contactForm = document.querySelector('.contact-form');
    const formStatus = document.getElementById('contact-status');
    const submitBtn = document.getElementById('submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Reset status
            formStatus.style.display = 'none';
            formStatus.className = 'form-status';
            
            // UI Loading state
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'SENDING...';
            submitBtn.disabled = true;

            const formData = new FormData(contactForm);

            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    formStatus.innerText = 'Message sent successfully! I will get back to you soon.';
                    formStatus.classList.add('success');
                    contactForm.reset();
                } else {
                    const data = await response.json();
                    if (data.errors) {
                        formStatus.innerText = data.errors.map(error => error.message).join(', ');
                    } else {
                        formStatus.innerText = 'Oops! There was a problem submitting your form';
                    }
                    formStatus.classList.add('error');
                }
            } catch (error) {
                formStatus.innerText = 'Oops! There was a problem connecting to the server.';
                formStatus.classList.add('error');
            } finally {
                formStatus.style.display = 'block';
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
});
