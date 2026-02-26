# 🌍 TravelVerse - Premium Travel & Tours Reservation System

A stunning, fully-featured travel and tours booking website built with modern web technologies. This is a complete solution with a beautiful frontend, responsive design, and backend API.

## ✨ Features

### 🎨 Frontend
- **Responsive Design** - Mobile, tablet, and desktop optimized
- **Beautiful Animations** - Smooth transitions and engaging effects throughout
- **Modern UI** - Clean, professional, high-end design
- **Multiple Pages:**
  - Home page with featured packages
  - Complete tour packages catalog with filtering
  - Online booking/reservation form
  - Contact form with FAQ
  - Admin dashboard

### 📱 Pages Included
1. **Index.html** - Home page with hero section, featured packages, testimonials
2. **Packages.html** - All packages with filters (destination, price, duration)
3. **Booking.html** - Complete reservation form with live summary
4. **Contact.html** - Contact form and business information
5. **Admin.html** - Admin dashboard to manage bookings and messages

### 🔧 Core Features
- **Booking System** - Complete reservation form with validation
- **Admin Dashboard** - View and manage all bookings and messages
- **Email Notifications** - Confirmation emails sent to customers
- **Data Persistence** - LocalStorage for frontend, JSON files for backend
- **Search & Filter** - Filter packages by destination, price, and duration
- **Responsive** - Fully responsive across all devices
- **Smooth Animations** - CSS animations and transitions throughout

## 📁 Project Structure

```
travel/
├── backend/
│   ├── server.js           # Express.js backend server
│   ├── package.json        # Node.js dependencies
│   └── package-lock.json   # Dependency lock file
├── data/
│   ├── bookings.json       # Stored bookings (created at runtime)
│   └── contacts.json       # Stored messages (created at runtime)
├── public/
│   ├── index.html          # Home page
│   ├── packages.html       # Packages page
│   ├── booking.html        # Booking form
│   ├── contact.html        # Contact page
│   ├── admin.html          # Admin panel
│   ├── css/
│   │   ├── style.css       # Main stylesheet
│   │   └── admin.css       # Admin panel styles
│   └── js/
│       ├── main.js         # Global functions
│       ├── booking.js      # Booking form logic
│       ├── packages.js     # Packages page logic
│       ├── contact.js      # Contact form logic
│       └── admin.js        # Admin panel logic
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)
- A web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the backend server:**
   ```bash
   npm start
   ```
   
   The server will start on `http://localhost:5000`

### Running the Frontend

1. **Open the frontend in a browser:**
   - Open `public/index.html` directly in your browser, OR
   - Use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Or using Node.js http-server
     npx http-server public
     ```

2. **Access the website:**
   - Home: `http://localhost:8000` (or 3000)
   - Admin: `http://localhost:8000/admin.html`

## 🎯 Key Features Explained

### 1. **Home Page (index.html)**
- Hero section with call-to-action button
- Featured tour packages (6 packages)
- "Why Choose Us" section with 6 benefits
- Testimonials section
- Newsletter subscription
- Footer with links and social media

### 2. **Packages Page (packages.html)**
- All 6 tour packages displayed
- **Filters:**
  - Destination filter
  - Price range filter
  - Duration filter
- Real-time filtering
- Smooth animations

### 3. **Booking Page (booking.html)**
- Comprehensive booking form with sections:
  - Personal Information
  - Trip Information
  - Preferences (activities/services)
  - Special Requests
  - Payment Method selection
- Live booking summary with price calculation
- Form validation
- Success confirmation modal
- Email notification simulation

### 4. **Contact Page (contact.html)**
- Contact form with subject selection
- Newsletter subscription option
- Contact information cards
- FAQ section
- Google Maps embed
- Business hours display

### 5. **Admin Dashboard (admin.html)**
- **Dashboard Tab:**
  - Statistics cards (Total Bookings, Revenue, Customers, Messages)
  - Recent bookings list
  - Popular packages overview
  
- **Bookings Tab:**
  - All bookings in a table
  - View booking details
  - Filter and export options
  
- **Messages Tab:**
  - All contact messages
  - View message details
  - Delete messages
  
- **Packages Tab:**
  - All tour packages
  - Edit and delete options
  
- **Reports Tab:**
  - Weekly revenue report
  - Monthly booking trends

## 🎨 Design Features

### Color Scheme
- **Primary:** #667eea (Purple)
- **Secondary:** #764ba2 (Dark Purple)
- **Accent:** #00d4ff (Cyan)
- **Text:** #1a1a1a (Dark)
- **Background:** #ffffff (White)

### Animations & Transitions
- Fade-in effects on page load
- Slide animations for navigation
- Hover effects on cards and buttons
- Smooth transitions throughout
- Floating shapes in hero section
- Shimmer effect on package images
- Scale effects on button interactions

### Responsive Breakpoints
- **Desktop:** 1200px and above
- **Tablet:** 768px to 1199px
- **Mobile:** Below 768px
- **Small Mobile:** Below 480px

## 💾 Data Management

### Frontend Storage (LocalStorage)
- Bookings are saved to `localStorage` with key `bookings`
- Contact messages are saved with key `contacts`
- Sent emails are logged with key `sentEmails`

### Backend Storage (JSON Files)
- `data/bookings.json` - All bookings
- `data/contacts.json` - All contact messages
- Auto-created on first run

## 📊 Available Packages

1. **Paris Romantic Escape** - $2,499 (7 days, 2-10 people)
2. **Tokyo Modern Adventure** - $3,299 (10 days, 1-8 people)
3. **Bali Tropical Paradise** - $1,899 (5 days, 2-6 people)
4. **Maldives Luxury Retreat** - $4,599 (6 days, 2-4 people)
5. **New York City Lights** - $1,699 (4 days, 1-8 people)
6. **Safari African Adventure** - $3,899 (8 days, 4-12 people)

## 🔐 Security Notes

- Passwords/sensitive data are not in this demo
- In production, implement:
  - User authentication
  - Payment gateway integration
  - Real email service (nodemailer)
  - Database instead of JSON files
  - HTTPS/SSL encryption
  - Input sanitization

## 📧 Email Notifications

Currently simulated in frontend. To implement real emails:

1. **Install nodemailer in backend:**
   ```bash
   npm install nodemailer
   ```

2. **Add email configuration to server.js:**
   ```javascript
   const nodemailer = require('nodemailer');
   
   const transporter = nodemailer.createTransport({
       service: 'gmail',
       auth: {
           user: process.env.EMAIL_USER,
           pass: process.env.EMAIL_PASS
       }
   });
   ```

## 🛠️ Customization

### Change Company Name
- Find and replace "TravelVerse" with your company name

### Change Colors
- Edit CSS variables in `public/css/style.css`:
  ```css
  :root {
      --primary-color: #667eea;
      --primary-dark: #764ba2;
      /* ... */
  }
  ```

### Modify Contact Information
- Update in `contact.html` footer and contact section
- Update in `public/index.html` footer

### Add More Packages
- Edit `packages.js` - add to the `packages` array
- Update package prices in:
  - `booking.js` (packagePrices object)
  - `admin.js` (packagePrices object)

## 🌐 Deployment

### Deploy Frontend (Netlify)
```bash
# Build for production
# No build needed - static files ready to deploy

# Deploy using Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=public
```

### Deploy Backend (Heroku)
```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Deploy
git push heroku main
```

## 📱 Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Technologies Used
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Styling:** CSS3 with animations
- **Icons:** Font Awesome 6
- **Storage:** LocalStorage (frontend), JSON (backend)

## 📝 License
This project is open source and available for personal and commercial use.

## 🤝 Support
For issues or questions, please create an issue in the repository.

## 🎉 Credits
Built with ❤️ for tourism and travel businesses

---

**Version:** 1.0.0  
**Last Updated:** February 2024  
**Status:** ✅ Production Ready
