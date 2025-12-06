// ===================================
// Smooth Scrolling for Navigation Links
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        
        // Handle edge case for links that just point to #
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerOffset = 80; // Height of sticky header
            const elementPosition = targetSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Booking Form Handler (Demo Mode)
// ===================================

const bookingForm = document.getElementById('booking-form');
const successMessage = document.getElementById('success-message');

if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show success message
        successMessage.classList.add('show');
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Optional: Reset form after showing message
        setTimeout(() => {
            bookingForm.reset();
        }, 500);
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 5000);
        
        // TODO: In production, replace this with actual form submission
        // Example:
        // const formData = new FormData(bookingForm);
        // fetch('/api/bookings', {
        //     method: 'POST',
        //     body: formData
        // })
        // .then(response => response.json())
        // .then(data => {
        //     // Handle success response
        //     console.log('Booking confirmed:', data);
        // })
        // .catch(error => {
        //     // Handle error
        //     console.error('Booking error:', error);
        // });
    });
}

// ===================================
// Back to Top Button
// ===================================

const backToTopButton = document.getElementById('back-to-top');

// Show/hide button based on scroll position
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

// Scroll to top when button is clicked
if (backToTopButton) {
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===================================
// Header Background on Scroll
// ===================================

const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add shadow to header when scrolled
    if (currentScroll > 50) {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// Mobile Menu Toggle (Basic Implementation)
// ===================================

const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show-menu');
        navToggle.classList.toggle('active');
    });
    
    // Close menu when clicking on nav links (mobile)
    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
            navToggle.classList.remove('active');
        });
    });
}

// ===================================
// Set Minimum Date for Booking Form
// ===================================

const dateInput = document.getElementById('date');

if (dateInput) {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    
    // Set maximum date to 6 months from now
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 6);
    dateInput.setAttribute('max', maxDate.toISOString().split('T')[0]);
}

// ===================================
// Intersection Observer for Animations (Optional Enhancement)
// ===================================

// Observe elements and add fade-in animation when they come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply to specific elements (optional - can be commented out if not needed)
document.querySelectorAll('.boat-card, .step-card, .highlight-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===================================
// Console Message for Developers
// ===================================

console.log('%c🚤 Ksamil Boats - Website Loaded Successfully', 'color: #00B4D8; font-size: 16px; font-weight: bold;');
console.log('%cTo connect this site to a real booking system:', 'color: #6C757D; font-size: 12px;');
console.log('%c1. Replace the form submit handler in script.js (line ~35)', 'color: #6C757D; font-size: 11px;');
console.log('%c2. Create an API endpoint to handle booking requests', 'color: #6C757D; font-size: 11px;');
console.log('%c3. Integrate with a calendar/availability system', 'color: #6C757D; font-size: 11px;');
console.log('%c4. Set up email/SMS notifications for bookings', 'color: #6C757D; font-size: 11px;');

