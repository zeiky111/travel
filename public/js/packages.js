// ============================================
// PACKAGES PAGE JAVASCRIPT
// ============================================

const packages = [
    {
        name: 'Paris Romantic Escape',
        duration: '7 Days',
        people: '2-10 People',
        price: '$2,499',
        priceNum: 2499,
        description: 'Experience the magic of Paris with luxury accommodations and exclusive tours.',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        destination: 'Paris',
        days: 7
    },
    {
        name: 'Tokyo Modern Adventure',
        duration: '10 Days',
        people: '1-8 People',
        price: '$3,299',
        priceNum: 3299,
        description: 'Immerse yourself in Japanese culture with modern city experiences.',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        destination: 'Tokyo',
        days: 10
    },
    {
        name: 'Bali Tropical Paradise',
        duration: '5 Days',
        people: '2-6 People',
        price: '$1,899',
        priceNum: 1899,
        description: 'Relax in paradise with pristine beaches and luxury resorts.',
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        destination: 'Bali',
        days: 5
    },
    {
        name: 'Maldives Luxury Retreat',
        duration: '6 Days',
        people: '2-4 People',
        price: '$4,599',
        priceNum: 4599,
        description: 'Ultimate luxury in overwater bungalows with world-class service.',
        gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        destination: 'Maldives',
        days: 6
    },
    {
        name: 'New York City Lights',
        duration: '4 Days',
        people: '1-8 People',
        price: '$1,699',
        priceNum: 1699,
        description: 'Experience the energy and culture of the city that never sleeps.',
        gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        destination: 'New York',
        days: 4
    },
    {
        name: 'Safari African Adventure',
        duration: '8 Days',
        people: '4-12 People',
        price: '$3,899',
        priceNum: 3899,
        description: 'Wildlife safari experience through the African savanna.',
        gradient: 'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)',
        destination: 'Africa',
        days: 8
    }
];

// Render packages
function renderPackages(packagesToRender = packages) {
    const container = document.getElementById('packagesContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (packagesToRender.length === 0) {
        container.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; padding: 3rem;"><p>No packages found matching your filters.</p></div>';
        return;
    }
    
    packagesToRender.forEach((pkg, index) => {
        const card = document.createElement('div');
        card.className = 'package-card';
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <div class="package-image" style="background: ${pkg.gradient};"></div>
            <div class="package-content">
                <h3>${pkg.name}</h3>
                <div class="package-meta">
                    <span><i class="fas fa-calendar"></i> ${pkg.duration}</span>
                    <span><i class="fas fa-users"></i> ${pkg.people}</span>
                </div>
                <p>${pkg.description}</p>
                <div class="package-price">
                    <span class="price">${pkg.price}</span>
                    <a href="booking.html" class="book-btn">Book Now</a>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Filter packages
function filterPackages() {
    const destinationFilter = document.getElementById('destinationFilter')?.value || '';
    const priceFilter = document.getElementById('priceFilter')?.value || '';
    const durationFilter = document.getElementById('durationFilter')?.value || '';
    
    let filtered = packages;
    
    // Apply destination filter
    if (destinationFilter) {
        filtered = filtered.filter(pkg => pkg.destination === destinationFilter);
    }
    
    // Apply price filter
    if (priceFilter) {
        filtered = filtered.filter(pkg => {
            switch(priceFilter) {
                case 'under-2000':
                    return pkg.priceNum < 2000;
                case '2000-3000':
                    return pkg.priceNum >= 2000 && pkg.priceNum <= 3000;
                case '3000-4000':
                    return pkg.priceNum > 3000 && pkg.priceNum <= 4000;
                case 'above-4000':
                    return pkg.priceNum > 4000;
                default:
                    return true;
            }
        });
    }
    
    // Apply duration filter
    if (durationFilter) {
        filtered = filtered.filter(pkg => {
            switch(durationFilter) {
                case 'short':
                    return pkg.days <= 3;
                case 'medium':
                    return pkg.days >= 4 && pkg.days <= 7;
                case 'long':
                    return pkg.days > 7;
                default:
                    return true;
            }
        });
    }
    
    renderPackages(filtered);
}

// Add event listeners to filters
const destinationFilter = document.getElementById('destinationFilter');
const priceFilter = document.getElementById('priceFilter');
const durationFilter = document.getElementById('durationFilter');

if (destinationFilter) destinationFilter.addEventListener('change', filterPackages);
if (priceFilter) priceFilter.addEventListener('change', filterPackages);
if (durationFilter) durationFilter.addEventListener('change', filterPackages);

// Initial render
renderPackages();

console.log('✅ Packages script loaded successfully');
