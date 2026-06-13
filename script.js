document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');

    function reveal() {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    }

    // Trigger on load and scroll
    window.addEventListener('scroll', reveal);
    // Initial trigger with a slight delay for hero section
    setTimeout(reveal, 100);

    // Smooth Scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 30,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Dynamic Blob Follower (optional subtle mouse interaction)
    const blobs = document.querySelectorAll('.blob');
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Very subtle movement of blobs towards mouse to make background feel alive
        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 0.01;
            const x = (mouseX - window.innerWidth / 2) * speed;
            const y = (mouseY - window.innerHeight / 2) * speed;
            
            // We combine this with the existing CSS animation via a wrapper or by updating transform 
            // but since CSS animation overrides transform, we'll just adjust margin
            blob.style.marginLeft = `${x}px`;
            blob.style.marginTop = `${y}px`;
        });
    });
});
