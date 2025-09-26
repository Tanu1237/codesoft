// Mobile Navigation Toggle
        const menuToggle = document.getElementById('menuToggle');
        const nav = document.getElementById('nav');
        
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
        });

        const scrollContainer = document.querySelector('.scroll-container');
 const scrollAmount = 620; // Adjust based on image width + padding
 function scrollLeft() {
     scrollContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
 }
 function scrollRight() {
     scrollContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
 }
 // Add event listeners for buttons (add <button> elements in HTML if using this)
 document.getElementById('scrollLeftBtn').addEventListener('click', scrollLeft);
 document.getElementById('scrollRightBtn').addEventListener('click', scrollRight);

        // Newsletter Form Validation
        const newsletterForm = document.getElementById('newsletterForm');
        const formMessage = document.getElementById('formMessage');
        
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            
            // Simple validation
            if (!validateEmail(email)) {
                formMessage.textContent = 'Please enter a valid email address.';
                formMessage.style.color = '#ff6b6b';
                return;
            }
            
            // Simulate form submission
            formMessage.textContent = 'Thank you for subscribing!';
            formMessage.style.color = '#fff';
            newsletterForm.reset();
            
            // Reset message after 3 seconds
            setTimeout(() => {
                formMessage.textContent = '';
            }, 3000);
        });
        
        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }