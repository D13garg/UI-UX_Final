// Form validation and submission handling
document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('bookingForm');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            const requiredFields = bookingForm.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    field.style.borderColor = 'red';
                    isValid = false;
                } else {
                    field.style.borderColor = '#ddd';
                }
            });
            
            // Validate date logic
            const departureDate = document.getElementById('departureDate').value;
            const returnDate = document.getElementById('returnDate').value;
            
            if (departureDate && returnDate) {
                const depDate = new Date(departureDate);
                const retDate = new Date(returnDate);
                const today = new Date();
                
                if (depDate < today.setHours(0,0,0,0)) {
                    alert('Departure date cannot be in the past!');
                    document.getElementById('departureDate').style.borderColor = 'red';
                    isValid = false;
                } else if (retDate <= depDate) {
                    alert('Return date must be after departure date!');
                    document.getElementById('returnDate').style.borderColor = 'red';
                    isValid = false;
                }
            }
            
            if (isValid) {
                // Show success message (in a real application, this would submit to server)
                alert('Thank you for your booking request! Our travel experts will contact you within 24 hours.');
                bookingForm.reset();
            }
        });
        
        // Real-time validation feedback
        const inputs = bookingForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.hasAttribute('required') && !this.value.trim()) {
                    this.style.borderColor = 'red';
                } else {
                    this.style.borderColor = '#ddd';
                }
            });
            
            input.addEventListener('input', function() {
                if (this.style.borderColor === 'red' && this.value.trim()) {
                    this.style.borderColor = '#ddd';
                }
            });
        });
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Package selection from URL parameter (if coming from packages page)
    const urlParams = new URLSearchParams(window.location.search);
    const selectedPackage = urlParams.get('package');
    if (selectedPackage && document.getElementById('package')) {
        document.getElementById('package').value = selectedPackage;
    }
});
