// ============================================
// MAIN JAVASCRIPT - Global Functions
// ============================================

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        hamburger.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) navMenu.style.display = 'none';
        if (hamburger) hamburger.classList.remove('active');
        
        // Update active link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Newsletter Form Handler
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        console.log('Newsletter subscription:', email);
        alert('Thank you for subscribing!');
        this.reset();
    });
}

// Scroll Effects
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.08)';
    }
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    observer.observe(section);
});

// Close Modal
function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.remove('active');
        window.location.href = 'index.html';
    }
}

function closeContactModal() {
    const modal = document.getElementById('contactSuccessModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// Keyboard support for modals
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }
});

// ============================================
// LOCAL STORAGE FUNCTIONS
// ============================================

// Save booking to local storage
function saveBooking(bookingData) {
    let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const bookingId = 'BOOK-' + Date.now();
    bookingData.id = bookingId;
    bookingData.date = new Date().toLocaleDateString();
    bookingData.status = 'Confirmed';
    bookings.push(bookingData);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    return bookingId;
}

// Get all bookings from local storage
function getBookings() {
    return JSON.parse(localStorage.getItem('bookings')) || [];
}

// Save contact message to local storage
function saveContactMessage(messageData) {
    let messages = JSON.parse(localStorage.getItem('contacts')) || [];
    messageData.id = 'MSG-' + Date.now();
    messageData.date = new Date().toLocaleString();
    messages.push(messageData);
    localStorage.setItem('contacts', JSON.stringify(messages));
}

// Get all contact messages from local storage
function getContactMessages() {
    return JSON.parse(localStorage.getItem('contacts')) || [];
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Format date
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: ${type === 'success' ? '#4caf50' : '#ff6b6b'};
        color: white;
        padding: 1.5rem 2rem;
        border-radius: 50px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInUp 0.3s ease-out;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutDown 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ============================================
// EMAIL NOTIFICATION SIMULATION
// ============================================

function sendEmailNotification(email, subject, bookingDetails) {
    // In a real application, this would call a backend API to send emails
    console.log('Email notification sent to:', email);
    console.log('Subject:', subject);
    console.log('Details:', bookingDetails);
    
    // Simulating email send
    const emailData = {
        to: email,
        subject: subject,
        timestamp: new Date().toLocaleString(),
        details: bookingDetails
    };
    
    // Save to local storage for admin reference
    let sentEmails = JSON.parse(localStorage.getItem('sentEmails')) || [];
    sentEmails.push(emailData);
    localStorage.setItem('sentEmails', JSON.stringify(sentEmails));
}

console.log('✅ Main JavaScript loaded successfully');
