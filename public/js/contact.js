// ============================================
// CONTACT PAGE JAVASCRIPT
// ============================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect form data
        const formData = new FormData(this);
        const messageData = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            subject: formData.get('subject'),
            message: formData.get('message'),
            subscribe: formData.get('subscribe') ? true : false
        };
        
        // Validate required fields
        if (!messageData.name || !messageData.email || !messageData.subject || !messageData.message) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }
        
        // Save contact message
        saveContactMessage(messageData);
        
        // Send confirmation email
        const emailSubject = `We received your message - ${messageData.subject}`;
        const emailBody = `
Hello ${messageData.name},

Thank you for contacting TravelVerse! We've received your message and will get back to you as soon as possible.

Message Details:
- Subject: ${messageData.subject}
- Phone: ${messageData.phone || 'Not provided'}
- Message: ${messageData.message}

Best regards,
TravelVerse Team
        `;
        
        sendEmailNotification(messageData.email, emailSubject, emailBody);
        
        // Show success modal
        const modal = document.getElementById('contactSuccessModal');
        if (modal) {
            modal.classList.add('active');
        }
        
        // Show notification
        showNotification('Message sent successfully! We\'ll be in touch soon.', 'success');
        
        // Reset form
        this.reset();
        
        // Log to console for debugging
        console.log('Contact message saved:', messageData);
    });
}

console.log('✅ Contact script loaded successfully');
