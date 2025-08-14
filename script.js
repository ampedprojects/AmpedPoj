
// Amped Projects Website Interactivity
document.addEventListener('DOMContentLoaded', function() {
    // Form is now handled by Formspree via HTML action attribute
    // The form will submit directly to Formspree and redirect to their success page
    // No additional JavaScript needed for basic Formspree functionality
    
    // Optional: Add loading state and custom messages
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            // Basic validation
            const name = form.name.value.trim();
            const email = form.email.value.trim();
            const message = form.message.value.trim();
            
            if (!name || !email || !message) {
                e.preventDefault();
                alert('Please fill in all fields.');
                return;
            }
            
            // Show loading state (optional)
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Mobile menu toggle
    function handleMenu() {
        const menuBtn = document.querySelector('.menu-toggle');
        const navLinks = document.querySelector('.nav-links');
        function toggleMenu() {
            navLinks.classList.toggle('open');
        }
        menuBtn.addEventListener('click', toggleMenu);
        
        function checkWidth() {
            if(window.innerWidth <= 700) {
                menuBtn.style.display = 'block';
                navLinks.style.display = navLinks.classList.contains('open') ? 'flex' : 'none';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '60px';
                navLinks.style.right = '10px';
                navLinks.style.background = '#222';
                navLinks.style.boxShadow = '0 2px 12px rgba(0,0,0,0.15)';
                navLinks.style.borderRadius = '12px';
                navLinks.style.zIndex = '1000';
                navLinks.style.width = '180px';
                navLinks.style.padding = '1rem 0';
                navLinks.querySelectorAll('a').forEach(a => {
                    a.style.color = '#fff';
                    a.style.padding = '0.7rem 1rem';
                    a.style.textAlign = 'left';
                });
            } else {
                menuBtn.style.display = 'none';
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'row';
                navLinks.style.position = '';
                navLinks.style.top = '';
                navLinks.style.right = '';
                navLinks.style.background = '';
                navLinks.style.boxShadow = '';
                navLinks.style.borderRadius = '';
                navLinks.style.zIndex = '';
                navLinks.style.width = '';
                navLinks.style.padding = '';
                navLinks.querySelectorAll('a').forEach(a => {
                    a.style.color = '';
                    a.style.padding = '';
                    a.style.textAlign = '';
                });
            }
        }
        window.addEventListener('resize', checkWidth);
        checkWidth();
        
        navLinks.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                if(window.innerWidth <= 700) {
                    navLinks.classList.remove('open');
                    navLinks.style.display = 'none';
                }
            });
        });
    }
    document.addEventListener('DOMContentLoaded', handleMenu);
});
