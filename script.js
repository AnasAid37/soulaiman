 // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Navbar scroll effect
        let lastScroll = 0;
        const nav = document.querySelector('nav');
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                nav.style.padding = '1rem 0';
            } else {
                nav.style.padding = '1.5rem 0';
            }
            
            lastScroll = currentScroll;
        });

        // Form submission with mailto
        document.querySelector('form').addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.querySelector('input[type="text"]').value;
            const email = document.querySelector('input[type="email"]').value;
            const message = document.querySelector('textarea').value;
            
            const subject = `Message de ${name} via Portfolio`;
            const body = `Nom: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
            
            window.location.href = `mailto:soulaimanemak7@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
        });