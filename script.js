// Hotel data with real London hotels - embedded directly in JavaScript
const londonHotels = [
    {
        id: 1,
        name: "The Savoy",
        location: "Strand, Covent Garden",
        rating: "4.8",
        description: "Legendary luxury hotel with exclusive gaming partnerships and world-class amenities in the heart of London's theatre district.",
        image: "https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "From £495/night",
        amenities: ["Casino Partnership", "Spa", "Fine Dining", "River Views", "Concierge", "24/7 Service"],
        featured: true,
        badge: "Premium"
    },
    {
        id: 2,
        name: "The Ritz London",
        location: "Piccadilly, Mayfair",
        rating: "4.9",
        description: "Iconic luxury hotel near exclusive gaming establishments, offering unparalleled elegance and traditional British hospitality.",
        image: "https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "From £695/night",
        amenities: ["Private Gaming", "Michelin Dining", "Spa", "Shopping", "Palm Court", "Butler Service"],
        featured: true,
        badge: "Exclusive"
    },
    {
        id: 3,
        name: "Claridge's",
        location: "Brook Street, Mayfair",
        rating: "4.7",
        description: "Art Deco masterpiece offering sophisticated accommodations near London's most prestigious gaming venues.",
        image: "https://images.pexels.com/photos/271619/pexels-photo-271619.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "From £575/night",
        amenities: ["Gaming Access", "Afternoon Tea", "Spa", "Fine Dining", "Shopping", "Concierge"],
        featured: true,
        badge: "Heritage"
    },
    {
        id: 4,
        name: "The Langham, London",
        location: "Portland Place, Fitzrovia",
        rating: "4.6",
        description: "Historic luxury hotel with convenient access to major casino venues and exceptional dining experiences.",
        image: "https://images.pexels.com/photos/1838640/pexels-photo-1838640.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "From £395/night",
        amenities: ["Casino Nearby", "Artesian Bar", "Spa", "Fine Dining", "Shopping", "24/7 Service"],
        featured: false,
        badge: "Classic"
    },
    {
        id: 5,
        name: "The Dorchester",
        location: "Park Lane, Mayfair",
        rating: "4.8",
        description: "Legendary Park Lane hotel offering luxury accommodations with easy access to exclusive gaming establishments.",
        image: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "From £525/night",
        amenities: ["Gaming Partnership", "Michelin Stars", "Spa", "Hyde Park Views", "Shopping", "Concierge"],
        featured: false,
        badge: "Luxury"
    },
    {
        id: 6,
        name: "Hotel Café Royal",
        location: "Regent Street, Piccadilly",
        rating: "4.5",
        description: "Boutique luxury hotel in the heart of London's entertainment district, minutes from major casino venues.",
        image: "https://images.pexels.com/photos/2373201/pexels-photo-2373201.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "From £425/night",
        amenities: ["Casino Access", "Rooftop Terrace", "Spa", "Fine Dining", "Shopping", "24/7 Service"],
        featured: false,
        badge: "Boutique"
    },
    {
        id: 7,
        name: "The Connaught",
        location: "Carlos Place, Mayfair",
        rating: "4.9",
        description: "Discreet luxury in Mayfair with exclusive access to private gaming clubs and world-renowned dining.",
        image: "https://images.pexels.com/photos/1134180/pexels-photo-1134180.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "From £645/night",
        amenities: ["Private Gaming", "Michelin Dining", "Spa", "Personal Butler", "Shopping", "Concierge"],
        featured: true,
        badge: "Elite"
    },
    {
        id: 8,
        name: "The Zetter Townhouse",
        location: "Seymour Street, Marylebone",
        rating: "4.4",
        description: "Charming boutique hotel with easy access to casino venues and unique London gaming experiences.",
        image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "From £285/night",
        amenities: ["Casino Nearby", "Cocktail Lounge", "Fine Dining", "Unique Rooms", "24/7 Service", "Concierge"],
        featured: false,
        badge: "Charming"
    },
    {
        id: 9,
        name: "The Ned",
        location: "Poultry, City of London",
        rating: "4.6",
        description: "Stylish hotel in a former banking hall, offering unique accommodations near emerging gaming venues.",
        image: "https://images.pexels.com/photos/2290753/pexels-photo-2290753.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "From £355/night",
        amenities: ["Gaming Access", "Multiple Restaurants", "Rooftop Pool", "Spa", "Banking Hall Bar", "24/7 Service"],
        featured: false,
        badge: "Unique"
    },
    {
        id: 10,
        name: "Shangri-La at The Shard",
        location: "London Bridge, Southwark",
        rating: "4.7",
        description: "Luxury hotel with spectacular views, offering easy access to London's diverse gaming and entertainment options.",
        image: "https://images.pexels.com/photos/2373204/pexels-photo-2373204.jpeg?auto=compress&cs=tinysrgb&w=800",
        price: "From £465/night",
        amenities: ["Gaming Concierge", "Sky Views", "Infinity Pool", "Michelin Dining", "Spa", "24/7 Service"],
        featured: false,
        badge: "Views"
    }
];

// Premium hotels subset - filtered from main array
const premiumHotels = londonHotels.filter(hotel => hotel.featured);

// Area information data
const londonAreas = {
    mayfair: {
        name: "Mayfair",
        icon: "🏛️",
        description: "Luxury hotels near exclusive private gaming clubs",
        details: "Mayfair - London's most prestigious district home to exclusive private gaming clubs, luxury shopping, and world-class hotels. Experience gaming at its finest in this affluent neighborhood."
    },
    coventGarden: {
        name: "Covent Garden",
        icon: "🎭",
        description: "Hotels near the famous Hippodrome Casino",
        details: "Covent Garden - The cultural heart of London, home to the famous Hippodrome Casino and numerous entertainment venues. Perfect blend of gaming, theatre, and dining."
    },
    leicesterSquare: {
        name: "Leicester Square",
        icon: "🎰",
        description: "Heart of London's casino entertainment district",
        details: "Leicester Square - London's entertainment hub featuring major casinos, cinemas, and nightlife. The beating heart of London's gaming scene."
    },
    parkLane: {
        name: "Park Lane",
        icon: "🌟",
        description: "Prestigious hotels with gaming facilities",
        details: "Park Lane - Luxury hotel district overlooking Hyde Park, offering prestigious accommodations with easy access to exclusive gaming establishments."
    }
};

// Deal packages data
const dealPackages = [
    {
        id: 1,
        title: "Weekend Gaming Package",
        description: "2 nights luxury accommodation + £200 gaming credits + breakfast",
        badge: "Up to 40% Off",
        price: "From £299/night",
        cta: "Claim Deal Now"
    },
    {
        id: 2,
        title: "Private Gaming Suite",
        description: "Exclusive high-roller experience with personal concierge service",
        badge: "VIP Experience",
        price: "From £899/night",
        cta: "Book VIP Experience"
    },
    {
        id: 3,
        title: "Luxury Casino Escape",
        description: "3 nights + spa treatments + fine dining + gaming credits",
        badge: "Premium Package",
        price: "From £599/night",
        cta: "View Package"
    }
];

// DOM manipulation functions
function createHotelCard(hotel) {
    return `
        <div class="hotel-card" data-hotel-id="${hotel.id}">
            <div class="hotel-image" style="background-image: url('${hotel.image}')">
                <div class="hotel-badge">${hotel.badge}</div>
            </div>
            <div class="hotel-content">
                <div class="hotel-header">
                    <h3>${hotel.name}</h3>
                    <div class="hotel-rating">
                        <i class="fas fa-star"></i> ${hotel.rating}
                    </div>
                </div>
                <div class="hotel-location">
                    <i class="fas fa-map-marker-alt"></i>
                    ${hotel.location}
                </div>
                <p class="hotel-description">${hotel.description}</p>
                <div class="hotel-amenities">
                    ${hotel.amenities.map(amenity => `<span class="amenity">${amenity}</span>`).join('')}
                </div>
                <div class="hotel-footer">
                    <div class="hotel-price">${hotel.price}</div>
                    <button class="btn btn-primary">View Details & Book</button>
                </div>
            </div>
        </div>
    `;
}

function createPremiumCard(hotel) {
    return `
        <div class="premium-card" data-hotel-id="${hotel.id}">
            <h3>${hotel.name}</h3>
            <p>${hotel.description}</p>
            <ul class="premium-features">
                ${hotel.amenities.slice(0, 4).map(amenity => `<li>${amenity}</li>`).join('')}
            </ul>
            <div style="margin-top: 1rem;">
                <strong style="color: #d4af37;">${hotel.price}</strong>
            </div>
            <button class="btn btn-primary" style="margin-top: 1rem; width: 100%;">
                Book Premium Experience
            </button>
        </div>
    `;
}

// Initialize page content
function initializePage() {
    // Populate hotels grid
    const hotelsGrid = document.getElementById('hotelsGrid');
    if (hotelsGrid) {
        hotelsGrid.innerHTML = londonHotels.map(hotel => createHotelCard(hotel)).join('');
    }

    // Populate premium grid
    const premiumGrid = document.getElementById('premiumGrid');
    if (premiumGrid) {
        premiumGrid.innerHTML = premiumHotels.map(hotel => createPremiumCard(hotel)).join('');
    }

    // Add event listeners
    addEventListeners();
}

// Event listeners
function addEventListeners() {
    // Mobile navigation
    const hamburger = document.querySelector('.nav-hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu && navMenu.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            }
        });
    });

    // Hotel card interactions
    document.querySelectorAll('.hotel-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.classList.contains('btn')) {
                const hotelId = this.dataset.hotelId;
                showHotelDetails(hotelId);
            }
        });
    });

    // Book hotel buttons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            if (this.textContent.includes('Book') || this.textContent.includes('View Details')) {
                showBookingModal();
            } else if (this.textContent.includes('Claim') || this.textContent.includes('Deal')) {
                showDealsModal();
            }
        });
    });

    // Area cards
    document.querySelectorAll('.area-card').forEach(card => {
        card.addEventListener('click', function() {
            const area = this.dataset.area;
            showAreaDetails(area);
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(0, 0, 0, 0.95)';
            } else {
                navbar.style.background = 'rgba(0, 0, 0, 0.8)';
            }
        }
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe cards for animation
    document.querySelectorAll('.hotel-card, .deal-card, .area-card, .premium-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Modal functions
function showHotelDetails(hotelId) {
    const hotel = londonHotels.find(h => h.id == hotelId);
    if (hotel) {
        alert(`${hotel.name}\n\nLocation: ${hotel.location}\nRating: ${hotel.rating}/5\n\n${hotel.description}\n\nPrice: ${hotel.price}\n\nAmenities: ${hotel.amenities.join(', ')}\n\nClick OK to book this hotel or explore more details on our booking platform.`);
    }
}

function showBookingModal() {
    alert('Booking system would open here!\n\nThis would typically redirect to a secure booking platform where you can:\n\n• Select dates\n• Choose room type\n• Add gaming packages\n• Complete secure payment\n• Receive confirmation\n\nFor demo purposes, this is just an alert.');
}

function showDealsModal() {
    alert('Special Deals Available!\n\n🎰 Weekend Gaming Package: Up to 40% off + £200 gaming credits\n🌟 VIP Experience: Private gaming suite with concierge\n💎 Luxury Escape: 3 nights + spa + dining + credits\n\nContact our reservations team at +44 20 7123 4567 or book online for exclusive rates!');
}

function showAreaDetails(area) {
    const areaKey = area.replace('-', '');
    const areaData = londonAreas[areaKey];
    
    if (areaData) {
        alert(areaData.details);
    } else {
        alert('Explore this exciting London gaming district!');
    }
}

// Search functionality
function searchHotels(query) {
    const filtered = londonHotels.filter(hotel => 
        hotel.name.toLowerCase().includes(query.toLowerCase()) ||
        hotel.location.toLowerCase().includes(query.toLowerCase()) ||
        hotel.description.toLowerCase().includes(query.toLowerCase())
    );
    
    const hotelsGrid = document.getElementById('hotelsGrid');
    if (hotelsGrid) {
        hotelsGrid.innerHTML = filtered.map(hotel => createHotelCard(hotel)).join('');
    }
}

// Filter functionality
function filterByArea(area) {
    const filtered = area === 'all' 
        ? londonHotels 
        : londonHotels.filter(hotel => hotel.location.toLowerCase().includes(area.toLowerCase()));
    
    const hotelsGrid = document.getElementById('hotelsGrid');
    if (hotelsGrid) {
        hotelsGrid.innerHTML = filtered.map(hotel => createHotelCard(hotel)).join('');
    }
}

// Contact form handler
function handleContactForm(event) {
    event.preventDefault();
    alert('Thank you for your inquiry! Our concierge team will contact you within 24 hours to assist with your luxury casino hotel booking.');
}

// Newsletter signup
function handleNewsletterSignup(email) {
    if (email && email.includes('@')) {
        alert('Thank you for subscribing to London Casino Elite updates! You\'ll receive exclusive deals and gaming venue news.');
    } else {
        alert('Please enter a valid email address.');
    }
}

// Initialize page when DOM is loaded
document.addEventListener('DOMContentLoaded', initializePage);

// Age verification functionality
function initializeAgeVerification() {
    const ageModal = document.getElementById('ageModal');
    const ageConfirm = document.getElementById('ageConfirm');
    const ageDecline = document.getElementById('ageDecline');
    
    // Check if user has already verified age
    const ageVerified = localStorage.getItem('ageVerified');
    
    if (!ageVerified) {
        // Show age verification modal
        setTimeout(() => {
            ageModal.classList.add('show');
        }, 1000);
    }
    
    // Handle age confirmation
    ageConfirm.addEventListener('click', function() {
        localStorage.setItem('ageVerified', 'true');
        ageModal.classList.remove('show');
    });
    
    // Handle age decline
    ageDecline.addEventListener('click', function() {
        alert('You must be 18 or older to access this website. You will be redirected to a general information page.');
        window.location.href = 'https://www.begambleaware.org';
    });
    
    // Prevent closing modal by clicking outside
    ageModal.addEventListener('click', function(e) {
        if (e.target === ageModal) {
            // Don't close - user must make a choice
            return false;
        }
    });
}

// Initialize age verification
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    initializeAgeVerification();
});

// Error handling
window.addEventListener('error', function(e) {
    console.error('Page error:', e.error);
});

// Performance optimization
window.addEventListener('load', function() {
    // Preload critical images
    const criticalImages = [
        'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg',
        'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg',
        'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});

// Export functions for testing
window.LondonCasinoElite = {
    searchHotels,
    filterByArea,
    showHotelDetails,
    showBookingModal,
    londonHotels,
    premiumHotels,
    londonAreas,
    dealPackages
};