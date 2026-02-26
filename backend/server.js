const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Data storage
const DATA_DIR = path.join(__dirname, '../data');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');
const CONTACTS_FILE = path.join(DATA_DIR, 'contacts.json');

// Initialize data files
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

if (!fs.existsSync(BOOKINGS_FILE)) {
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify([], null, 2));
}

if (!fs.existsSync(CONTACTS_FILE)) {
    fs.writeFileSync(CONTACTS_FILE, JSON.stringify([], null, 2));
}

// Utility functions
function readJSON(filePath) {
    try {
        return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    } catch (err) {
        return [];
    }
}

function writeJSON(filePath, data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// Routes
app.get('/', (req, res) => {
    res.json({ message: 'TravelVerse API Server' });
});

// Booking endpoints
app.get('/api/bookings', (req, res) => {
    const bookings = readJSON(BOOKINGS_FILE);
    res.json(bookings);
});

app.post('/api/bookings', (req, res) => {
    try {
        const bookings = readJSON(BOOKINGS_FILE);
        const newBooking = {
            id: 'BOOK-' + Date.now(),
            ...req.body,
            date: new Date().toLocaleDateString(),
            status: 'Confirmed',
            createdAt: new Date().toISOString()
        };
        bookings.push(newBooking);
        writeJSON(BOOKINGS_FILE, bookings);
        
        // Send email notification (in production, use nodemailer)
        console.log('📧 Email notification sent to:', newBooking.email);
        
        res.status(201).json({ 
            success: true, 
            message: 'Booking created successfully',
            bookingId: newBooking.id 
        });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

app.get('/api/bookings/:id', (req, res) => {
    const bookings = readJSON(BOOKINGS_FILE);
    const booking = bookings.find(b => b.id === req.params.id);
    
    if (!booking) {
        return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    
    res.json(booking);
});

app.put('/api/bookings/:id', (req, res) => {
    try {
        let bookings = readJSON(BOOKINGS_FILE);
        const index = bookings.findIndex(b => b.id === req.params.id);
        
        if (index === -1) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }
        
        bookings[index] = { ...bookings[index], ...req.body };
        writeJSON(BOOKINGS_FILE, bookings);
        
        res.json({ success: true, message: 'Booking updated successfully' });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

app.delete('/api/bookings/:id', (req, res) => {
    try {
        let bookings = readJSON(BOOKINGS_FILE);
        bookings = bookings.filter(b => b.id !== req.params.id);
        writeJSON(BOOKINGS_FILE, bookings);
        
        res.json({ success: true, message: 'Booking deleted successfully' });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

// Contact endpoints
app.get('/api/contacts', (req, res) => {
    const contacts = readJSON(CONTACTS_FILE);
    res.json(contacts);
});

app.post('/api/contacts', (req, res) => {
    try {
        const contacts = readJSON(CONTACTS_FILE);
        const newContact = {
            id: 'MSG-' + Date.now(),
            ...req.body,
            date: new Date().toLocaleString(),
            createdAt: new Date().toISOString()
        };
        contacts.push(newContact);
        writeJSON(CONTACTS_FILE, contacts);
        
        // Send email notification (in production, use nodemailer)
        console.log('📧 Contact confirmation sent to:', newContact.email);
        
        res.status(201).json({ 
            success: true, 
            message: 'Message received successfully',
            messageId: newContact.id 
        });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

app.get('/api/contacts/:id', (req, res) => {
    const contacts = readJSON(CONTACTS_FILE);
    const contact = contacts.find(c => c.id === req.params.id);
    
    if (!contact) {
        return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    
    res.json(contact);
});

app.delete('/api/contacts/:id', (req, res) => {
    try {
        let contacts = readJSON(CONTACTS_FILE);
        contacts = contacts.filter(c => c.id !== req.params.id);
        writeJSON(CONTACTS_FILE, contacts);
        
        res.json({ success: true, message: 'Contact deleted successfully' });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

// Statistics endpoint
app.get('/api/statistics', (req, res) => {
    const bookings = readJSON(BOOKINGS_FILE);
    const contacts = readJSON(CONTACTS_FILE);
    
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
    
    res.json({
        totalBookings: bookings.length,
        totalContacts: contacts.length,
        totalCustomers: new Set(bookings.map(b => b.email)).size,
        totalRevenue: totalRevenue,
        avgOrderValue: bookings.length > 0 ? totalRevenue / bookings.length : 0
    });
});

// Error handling
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ success: false, message: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
    console.log(`
    ╔════════════════════════════════════════╗
    ║   TravelVerse API Server Running       ║
    ╠════════════════════════════════════════╣
    ║   📌 URL: http://localhost:${PORT}         ║
    ║   📁 Data Directory: ${DATA_DIR}         ║
    ╚════════════════════════════════════════╝
    `);
});
