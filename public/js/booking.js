// ============================================
// BOOKING PAGE JAVASCRIPT
// ============================================

const bookingForm = document.getElementById('bookingForm');
const packageSelect = document.querySelector('select[name="package"]');
const travelersInput = document.querySelector('input[name="travelers"]');
const departureInput = document.querySelector('input[name="departureDate"]');

// Package pricing map
const packagePrices = {
    'Paris Romantic Escape - $2,499': 2499,
    'Tokyo Modern Adventure - $3,299': 3299,
    'Bali Tropical Paradise - $1,899': 1899,
    'Maldives Luxury Retreat - $4,599': 4599,
    'New York City Lights - $1,699': 1699,
    'Safari African Adventure - $3,899': 3899
};

// Update booking summary
function updateBookingSummary() {
    const selectedPackage = packageSelect?.value || 'Not selected';
    const travelers = parseInt(travelersInput?.value) || 1;
    const departureDate = departureInput?.value || 'Not selected';
    
    const basePrice = packagePrices[selectedPackage] || 0;
    const totalPrice = basePrice * travelers;
    
    const summaryPackage = document.getElementById('summaryPackage');
    const summaryTravelers = document.getElementById('summaryTravelers');
    const summaryDate = document.getElementById('summaryDate');
    const summaryTotal = document.getElementById('summaryTotal');
    
    if (summaryPackage) summaryPackage.textContent = selectedPackage !== '' ? selectedPackage : 'Not selected';
    if (summaryTravelers) summaryTravelers.textContent = travelers;
    if (summaryDate) summaryDate.textContent = departureDate ? formatDate(departureDate) : 'Not selected';
    if (summaryTotal) summaryTotal.textContent = formatCurrency(totalPrice);
}

// Add event listeners for summary updates
if (packageSelect) packageSelect.addEventListener('change', updateBookingSummary);
if (travelersInput) travelersInput.addEventListener('input', updateBookingSummary);
if (departureInput) departureInput.addEventListener('change', updateBookingSummary);

// Form submission
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect form data
        const formData = new FormData(this);
        const bookingData = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            package: formData.get('package'),
            travelers: parseInt(formData.get('travelers')),
            departureDate: formData.get('departureDate'),
            accommodation: formData.get('accommodation'),
            preferences: Array.from(document.querySelectorAll('input[name="preferences"]:checked'))
                .map(cb => cb.value),
            specialRequests: formData.get('specialRequests'),
            paymentMethod: formData.get('paymentMethod')
        };
        
        // Validate required fields
        if (!bookingData.firstName || !bookingData.lastName || !bookingData.email || 
            !bookingData.phone || !bookingData.package || !bookingData.departureDate) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }
        
        // Save booking
        const bookingId = saveBooking(bookingData);
        
        // Send email notification
        const emailSubject = `Booking Confirmation - ${bookingData.package}`;
        const emailBody = `
Hello ${bookingData.firstName} ${bookingData.lastName},

Your booking has been confirmed!

Booking Details:
- Booking ID: ${bookingId}
- Package: ${bookingData.package}
- Number of Travelers: ${bookingData.travelers}
- Departure Date: ${formatDate(bookingData.departureDate)}
- Accommodation: ${bookingData.accommodation}
- Payment Method: ${bookingData.paymentMethod}

We'll see you soon!
        `;
        
        sendEmailNotification(bookingData.email, emailSubject, emailBody);
        
        // Show success modal
        const modal = document.getElementById('successModal');
        const bookingRef = document.getElementById('bookingRef');
        if (modal && bookingRef) {
            bookingRef.textContent = bookingId;
            modal.classList.add('active');
        }
        
        // Show notification
        showNotification('Booking confirmed! Check your email for details.', 'success');
        
        // Log to console for debugging
        console.log('Booking saved:', bookingData);
    });
}

// Set minimum date to today
if (departureInput) {
    const today = new Date().toISOString().split('T')[0];
    departureInput.min = today;
}

console.log('✅ Booking script loaded successfully');
