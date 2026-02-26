// ============================================
// ADMIN PANEL JAVASCRIPT
// ============================================

// Tab Navigation
const navItems = document.querySelectorAll('.nav-item');
const tabContents = document.querySelectorAll('.tab-content');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const tabName = item.getAttribute('data-tab');
        
        // Remove active class from all items and contents
        navItems.forEach(nav => nav.classList.remove('active'));
        tabContents.forEach(tab => tab.classList.remove('active'));
        
        // Add active class to clicked item and corresponding content
        item.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// Sidebar Toggle
const sidebarToggle = document.querySelector('.sidebar-toggle');
const sidebar = document.querySelector('.admin-sidebar');

if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });
}

// Close sidebar when clicking on main content
document.querySelector('.admin-main').addEventListener('click', () => {
    if (sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
    }
});

// ============================================
// DASHBOARD FUNCTIONALITY
// ============================================

function loadDashboard() {
    // Load bookings data
    const bookings = getBookings();
    const contacts = getContactMessages();
    
    // Update stats
    document.getElementById('totalBookings').textContent = bookings.length;
    document.getElementById('totalCustomers').textContent = new Set(bookings.map(b => b.email)).size;
    document.getElementById('newMessages').textContent = contacts.length;
    
    // Calculate total revenue
    const packagePrices = {
        'Paris Romantic Escape - $2,499': 2499,
        'Tokyo Modern Adventure - $3,299': 3299,
        'Bali Tropical Paradise - $1,899': 1899,
        'Maldives Luxury Retreat - $4,599': 4599,
        'New York City Lights - $1,699': 1699,
        'Safari African Adventure - $3,899': 3899
    };
    
    const totalRevenue = bookings.reduce((sum, booking) => {
        const price = packagePrices[booking.package] || 0;
        return sum + (price * booking.travelers);
    }, 0);
    
    document.getElementById('totalRevenue').textContent = formatCurrency(totalRevenue);
    
    // Load recent bookings
    loadRecentBookings(bookings);
    
    // Load bookings table
    loadBookingsTable(bookings);
    
    // Load messages
    loadMessages(contacts);
}

function loadRecentBookings(bookings) {
    const container = document.getElementById('recentBookingsList');
    if (!container) return;
    
    if (bookings.length === 0) {
        container.innerHTML = '<p class="empty-state">No bookings yet</p>';
        return;
    }
    
    const recentBookings = bookings.slice(-5).reverse();
    container.innerHTML = recentBookings.map(booking => `
        <div class="booking-item">
            <div>
                <strong>${booking.firstName} ${booking.lastName}</strong>
                <span> - ${booking.package}</span>
            </div>
            <span>${booking.date}</span>
        </div>
    `).join('');
}

function loadBookingsTable(bookings) {
    const tableBody = document.getElementById('bookingsTableBody');
    if (!tableBody) return;
    
    if (bookings.length === 0) {
        tableBody.innerHTML = '<tr class="empty-row"><td colspan="7">No bookings found</td></tr>';
        return;
    }
    
    const packagePrices = {
        'Paris Romantic Escape - $2,499': 2499,
        'Tokyo Modern Adventure - $3,299': 3299,
        'Bali Tropical Paradise - $1,899': 1899,
        'Maldives Luxury Retreat - $4,599': 4599,
        'New York City Lights - $1,699': 1699,
        'Safari African Adventure - $3,899': 3899
    };
    
    tableBody.innerHTML = bookings.map((booking, index) => {
        const price = packagePrices[booking.package] || 0;
        const total = formatCurrency(price * booking.travelers);
        
        return `
            <tr>
                <td>${booking.id}</td>
                <td>${booking.firstName} ${booking.lastName}</td>
                <td>${booking.package.split(' - ')[0]}</td>
                <td>${booking.date}</td>
                <td><span class="status-badge confirmed">${booking.status}</span></td>
                <td>${total}</td>
                <td>
                    <div class="action-buttons">
                        <button class="view-btn" onclick="viewBookingDetails('${booking.id}')">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="edit-btn" onclick="editBooking('${booking.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function loadMessages(contacts) {
    const container = document.getElementById('messagesList');
    if (!container) return;
    
    if (contacts.length === 0) {
        container.innerHTML = '<p class="empty-state">No messages yet</p>';
        return;
    }
    
    const messagesReverse = [...contacts].reverse();
    container.innerHTML = messagesReverse.map(contact => `
        <div class="message-card" onclick="viewMessageDetails('${contact.id}')">
            <div class="message-header">
                <strong>${contact.name}</strong>
                <span class="message-date">${contact.date}</span>
            </div>
            <div class="message-subject">${contact.subject}</div>
            <div class="message-preview">${contact.message.substring(0, 100)}...</div>
        </div>
    `).join('');
}

function viewBookingDetails(bookingId) {
    const bookings = getBookings();
    const booking = bookings.find(b => b.id === bookingId);
    
    if (!booking) return;
    
    const packagePrices = {
        'Paris Romantic Escape - $2,499': 2499,
        'Tokyo Modern Adventure - $3,299': 3299,
        'Bali Tropical Paradise - $1,899': 1899,
        'Maldives Luxury Retreat - $4,599': 4599,
        'New York City Lights - $1,699': 1699,
        'Safari African Adventure - $3,899': 3899
    };
    
    const price = packagePrices[booking.package] || 0;
    const total = formatCurrency(price * booking.travelers);
    
    const detailsContent = `
        <div class="detail-row">
            <div class="detail-group">
                <label>Booking ID</label>
                <p>${booking.id}</p>
            </div>
            <div class="detail-group">
                <label>Date</label>
                <p>${booking.date}</p>
            </div>
        </div>
        <div class="detail-row">
            <div class="detail-group">
                <label>Customer Name</label>
                <p>${booking.firstName} ${booking.lastName}</p>
            </div>
            <div class="detail-group">
                <label>Email</label>
                <p>${booking.email}</p>
            </div>
        </div>
        <div class="detail-row">
            <div class="detail-group">
                <label>Phone</label>
                <p>${booking.phone}</p>
            </div>
            <div class="detail-group">
                <label>Package</label>
                <p>${booking.package}</p>
            </div>
        </div>
        <div class="detail-row">
            <div class="detail-group">
                <label>Number of Travelers</label>
                <p>${booking.travelers}</p>
            </div>
            <div class="detail-group">
                <label>Departure Date</label>
                <p>${formatDate(booking.departureDate)}</p>
            </div>
        </div>
        <div class="detail-row">
            <div class="detail-group">
                <label>Accommodation</label>
                <p>${booking.accommodation}</p>
            </div>
            <div class="detail-group">
                <label>Payment Method</label>
                <p>${booking.paymentMethod}</p>
            </div>
        </div>
        <div class="detail-row">
            <div class="detail-group">
                <label>Preferences</label>
                <p>${booking.preferences.join(', ') || 'None'}</p>
            </div>
            <div class="detail-group">
                <label>Total Amount</label>
                <p><strong>${total}</strong></p>
            </div>
        </div>
        <div class="detail-row">
            <div class="detail-group">
                <label>Special Requests</label>
                <p>${booking.specialRequests || 'None'}</p>
            </div>
        </div>
    `;
    
    document.getElementById('bookingDetailsContent').innerHTML = detailsContent;
    document.getElementById('bookingModal').classList.add('active');
}

function viewMessageDetails(messageId) {
    const contacts = getContactMessages();
    const contact = contacts.find(c => c.id === messageId);
    
    if (!contact) return;
    
    const detailsContent = `
        <div class="detail-row">
            <div class="detail-group">
                <label>Name</label>
                <p>${contact.name}</p>
            </div>
            <div class="detail-group">
                <label>Email</label>
                <p>${contact.email}</p>
            </div>
        </div>
        <div class="detail-row">
            <div class="detail-group">
                <label>Phone</label>
                <p>${contact.phone || 'Not provided'}</p>
            </div>
            <div class="detail-group">
                <label>Subject</label>
                <p>${contact.subject}</p>
            </div>
        </div>
        <div class="detail-row">
            <div class="detail-group">
                <label>Date</label>
                <p>${contact.date}</p>
            </div>
            <div class="detail-group">
                <label>Newsletter Subscription</label>
                <p>${contact.subscribe ? 'Yes' : 'No'}</p>
            </div>
        </div>
        <div class="detail-row">
            <div class="detail-group">
                <label>Message</label>
                <p>${contact.message}</p>
            </div>
        </div>
    `;
    
    document.getElementById('messageDetailsContent').innerHTML = detailsContent;
    document.getElementById('messageModal').classList.add('active');
    document.getElementById('messageModal').dataset.messageId = messageId;
}

function editBooking(bookingId) {
    alert('Edit functionality would be implemented in a full application.\n\nBooking ID: ' + bookingId);
}

function deleteMessage() {
    const modal = document.getElementById('messageModal');
    const messageId = modal.dataset.messageId;
    
    if (!messageId) return;
    
    let messages = getContactMessages();
    messages = messages.filter(m => m.id !== messageId);
    localStorage.setItem('contacts', JSON.stringify(messages));
    
    modal.classList.remove('active');
    loadDashboard();
    showNotification('Message deleted successfully', 'success');
}

function closeBookingModal() {
    document.getElementById('bookingModal').classList.remove('active');
}

function closeMessageModal() {
    document.getElementById('messageModal').classList.remove('active');
}

// ============================================
// INITIALIZATION
// ============================================

// Load dashboard on page load
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.admin-main')) {
        loadDashboard();
        
        // Refresh data every 5 seconds
        setInterval(loadDashboard, 5000);
    }
});

// Close modals when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

console.log('✅ Admin script loaded successfully');
