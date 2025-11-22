// Advanced JavaScript for Assignment 6

// Package data - Variables, Arrays, Objects
const packages = [
    { 
        id: 'paris', 
        name: 'Paris Romance', 
        destination: 'Paris, France', 
        durationDays: 7, 
        basePrice: 2499, 
        season: 'summer',
        includes: 'Flights, Hotel, Breakfast, City Tour, Seine Cruise'
    },
    { 
        id: 'tokyo', 
        name: 'Tokyo Adventure', 
        destination: 'Tokyo, Japan', 
        durationDays: 8, 
        basePrice: 3299, 
        season: 'summer',
        includes: 'Flights, Hotel, Breakfast, Bullet Train, Mount Fuji Trip'
    },
    { 
        id: 'dubai', 
        name: 'Dubai Luxury', 
        destination: 'Dubai, UAE', 
        durationDays: 6, 
        basePrice: 2899, 
        season: 'winter',
        includes: 'Flights, 5-star Hotel, Breakfast, Desert Safari, Burj Khalifa'
    },
    { 
        id: 'bali', 
        name: 'Bali Paradise', 
        destination: 'Bali, Indonesia', 
        durationDays: 9, 
        basePrice: 1999, 
        season: 'monsoon',
        includes: 'Flights, Resort, Breakfast, Spa, Rice Terrace Tour'
    },
    { 
        id: 'swiss', 
        name: 'Swiss Alps', 
        destination: 'Switzerland', 
        durationDays: 10, 
        basePrice: 4199, 
        season: 'winter',
        includes: 'Flights, Chalet Stay, Breakfast, Train Pass, Lake Tour'
    },
    { 
        id: 'mediterranean', 
        name: 'Mediterranean Cruise', 
        destination: 'Italy, Greece, Spain', 
        durationDays: 12, 
        basePrice: 3999, 
        season: 'summer',
        includes: 'Cruise, Flights, Meals, Shore Excursions, Wine Tasting'
    }
];

// Gallery data with attributes
const galleryImages = [
    {
        id: 'paris-1',
        src: 'images/paris.jpg',
        largeSrc: 'images/paris-large.jpg',
        title: 'Eiffel Tower at Sunset',
        description: 'The iconic Eiffel Tower illuminated against the Parisian skyline at golden hour.',
        destination: 'paris',
        alt: 'Eiffel Tower illuminated at night in Paris, France'
    },
    {
        id: 'tokyo-1',
        src: 'images/tokyo.jpg',
        largeSrc: 'images/tokyo-large.jpg',
        title: 'Tokyo City Lights',
        description: 'The bustling Shibuya crossing in Tokyo, showcasing the vibrant city life.',
        destination: 'tokyo',
        alt: 'Neon-lit streets of Shibuya crossing in Tokyo, Japan'
    },
    {
        id: 'dubai-1',
        src: 'images/dubai.jpg',
        largeSrc: 'images/dubai-large.jpg',
        title: 'Burj Khalifa Majesty',
        description: 'The magnificent Burj Khalifa towering over the Dubai skyline.',
        destination: 'dubai',
        alt: 'Burj Khalifa towering over Dubai skyline, UAE'
    },
    {
        id: 'bali-1',
        src: 'images/bali.jpg',
        largeSrc: 'images/bali-large.jpg',
        title: 'Bali Paradise',
        description: 'Lush rice terraces and tropical landscapes of beautiful Bali.',
        destination: 'bali',
        alt: 'Rice terraces and tropical landscape in Bali, Indonesia'
    },
    {
        id: 'swiss-1',
        src: 'images/swiss.jpg',
        largeSrc: 'images/swiss-large.jpg',
        title: 'Alpine Serenity',
        description: 'Snow-capped peaks and pristine lakes in the Swiss Alps.',
        destination: 'swiss',
        alt: 'Snow-capped Alps and pristine lakes in Switzerland'
    }
];

// Function to calculate final price using operators and control flow
function calculateFinalPrice(packageData) {
    let finalPrice = packageData.basePrice;
    
    // Seasonal multiplier using switch statement
    switch(packageData.season) {
        case 'summer':
            finalPrice *= 1.2; // 20% increase in summer
            break;
        case 'winter':
            finalPrice *= 1.3; // 30% increase in winter
            break;
        case 'monsoon':
            finalPrice *= 0.9; // 10% discount in monsoon
            break;
        default:
            break;
    }
    
    // Weekend surcharge if duration includes weekend
    if (packageData.durationDays > 5) {
        finalPrice += 150; // Weekend surcharge
    }
    
    return Math.round(finalPrice);
}

// Function to render packages table using loops
function renderPackagesTable(filteredPackages = packages) {
    const tableBody = document.getElementById('packagesTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    // Loop through packages to render table rows
    for (let i = 0; i < filteredPackages.length; i++) {
        const pkg = filteredPackages[i];
        const finalPrice = calculateFinalPrice(pkg);
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${pkg.name}</strong></td>
            <td>${pkg.destination}</td>
            <td>${pkg.durationDays} Days / ${pkg.durationDays - 1} Nights</td>
            <td class="season-${pkg.season}">${pkg.season.charAt(0).toUpperCase() + pkg.season.slice(1)}</td>
            <td>$${pkg.basePrice}</td>
            <td><strong>$${finalPrice}</strong></td>
            <td><a href="booking.html?package=${pkg.id}" class="btn btn-primary">Book Now</a></td>
        `;
        tableBody.appendChild(row);
    }
}

// Function to sort packages by price
function sortPackagesByPrice() {
    const sortedPackages = [...packages].sort((a, b) => {
        return calculateFinalPrice(a) - calculateFinalPrice(b);
    });
    renderPackagesTable(sortedPackages);
}

// Function to filter packages by season
function filterPackagesBySeason(season) {
    if (season === 'all') {
        renderPackagesTable();
    } else {
        const filteredPackages = packages.filter(pkg => pkg.season === season);
        renderPackagesTable(filteredPackages);
    }
}

// Function to render gallery using loops and attributes
function renderGallery(filteredImages = galleryImages, viewMode = 'grid') {
    const galleryContainer = document.getElementById('galleryContainer');
    if (!galleryContainer) return;
    
    galleryContainer.className = viewMode === 'grid' ? 'gallery-grid' : 'gallery-list';
    
    galleryContainer.innerHTML = '';
    
    // Loop through gallery images
    for (let i = 0; i < filteredImages.length; i++) {
        const image = filteredImages[i];
        
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        galleryItem.innerHTML = `
            <img src="${image.src}" 
                 alt="${image.alt}" 
                 title="${image.title}"
                 data-large="${image.largeSrc}"
                 data-title="${image.title}"
                 data-description="${image.description}"
                 onclick="openModal(this)">
            <div class="gallery-caption">
                <h3>${image.title}</h3>
                <p>${image.description}</p>
            </div>
        `;
        
        galleryContainer.appendChild(galleryItem);
    }
}

// Modal functions for gallery
function openModal(imgElement) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    
    // Read attributes and set modal content
    modalImg.src = imgElement.getAttribute('data-large');
    modalImg.alt = imgElement.alt;
    modalTitle.textContent = imgElement.getAttribute('data-title');
    modalDescription.textContent = imgElement.getAttribute('data-description');
    
    modal.style.display = 'block';
    
    // Style updates via JS
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('imageModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Form validation and price calculation functions
function validateForm() {
    const requiredFields = document.querySelectorAll('#bookingForm [required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = 'red';
            isValid = false;
        } else {
            field.style.borderColor = '#ddd';
        }
    });
    
    // Email validation
    const email = document.getElementById('email');
    if (email && email.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            email.style.borderColor = 'red';
            isValid = false;
        }
    }
    
    return isValid;
}

function calculateEstimatedPrice() {
    const packageSelect = document.getElementById('package');
    const travelersSelect = document.getElementById('travelers');
    const departureDate = document.getElementById('departureDate');
    const returnDate = document.getElementById('returnDate');
    const promoCode = document.getElementById('promoCode');
    
    if (!packageSelect.value || !travelersSelect.value || !departureDate.value || !returnDate.value) {
        return;
    }
    
    // Find selected package
    const selectedPackage = packages.find(pkg => pkg.id === packageSelect.value);
    if (!selectedPackage) return;
    
    // Calculate nights using Date objects
    const depDate = new Date(departureDate.value);
    const retDate = new Date(returnDate.value);
    const nights = Math.ceil((retDate - depDate) / (1000 * 60 * 60 * 24));
    
    let basePrice = calculateFinalPrice(selectedPackage);
    let guestsSurcharge = 0;
    let promoDiscount = 0;
    
    // Guests multiplier using operators and control flow
    const travelers = parseInt(travelersSelect.value);
    if (travelers > 2) {
        guestsSurcharge = basePrice * 0.2; // 20% surcharge for >2 guests
    }
    
    // Promo code using switch statement
    switch(promoCode.value.toUpperCase()) {
        case 'EARLYBIRD':
            promoDiscount = basePrice * 0.1; // 10% discount
            break;
        case 'GROUP20':
            if (travelers >= 4) {
                promoDiscount = basePrice * 0.2; // 20% discount for groups
            }
            break;
        case 'WINTERFUN':
            if (selectedPackage.season === 'winter') {
                promoDiscount = basePrice * 0.15; // 15% winter discount
            }
            break;
        default:
            promoDiscount = 0;
    }
    
    const estimatedTotal = (basePrice + guestsSurcharge - promoDiscount) * travelers;
    
    // Update price estimator display
    document.getElementById('basePrice').textContent = `$${basePrice}`;
    document.getElementById('duration').textContent = nights;
    document.getElementById('travelersCount').textContent = travelers;
    document.getElementById('guestsSurcharge').textContent = `$${Math.round(guestsSurcharge)}`;
    document.getElementById('promoDiscount').textContent = `-$${Math.round(promoDiscount)}`;
    document.getElementById('estimatedTotal').innerHTML = `<strong>$${Math.round(estimatedTotal)}</strong>`;
}

// Navigation highlighting and scroll behavior
function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// Smooth scrolling for anchor links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// DOM Content Loaded - Initialize everything
document.addEventListener('DOMContentLoaded', function() {
    // Initialize packages table
    if (document.getElementById('packagesTableBody')) {
        renderPackagesTable();
        
        // Setup package controls
        document.getElementById('sortPriceBtn').addEventListener('click', sortPackagesByPrice);
        document.getElementById('seasonFilter').addEventListener('change', function() {
            filterPackagesBySeason(this.value);
        });
    }
    
    // Initialize gallery
    if (document.getElementById('galleryContainer')) {
        renderGallery();
        
        // Setup gallery controls
        document.getElementById('gridViewBtn').addEventListener('click', function() {
            renderGallery(galleryImages, 'grid');
            this.classList.add('active');
            document.getElementById('listViewBtn').classList.remove('active');
        });
        
        document.getElementById('listViewBtn').addEventListener('click', function() {
            renderGallery(galleryImages, 'list');
            this.classList.add('active');
            document.getElementById('gridViewBtn').classList.remove('active');
        });
        
        document.getElementById('destinationFilter').addEventListener('change', function() {
            const filteredImages = this.value === 'all' 
                ? galleryImages 
                : galleryImages.filter(img => img.destination === this.value);
            renderGallery(filteredImages);
        });
    }
    
    // Initialize booking form
    if (document.getElementById('bookingForm')) {
        // Populate package options
        const packageSelect = document.getElementById('package');
        packages.forEach(pkg => {
            const option = document.createElement('option');
            option.value = pkg.id;
            option.textContent = `${pkg.name} - $${calculateFinalPrice(pkg)}`;
            packageSelect.appendChild(option);
        });
        
        // Setup form validation and price calculation
        const formInputs = document.querySelectorAll('#bookingForm input, #bookingForm select');
        formInputs.forEach(input => {
            input.addEventListener('change', calculateEstimatedPrice);
            input.addEventListener('input', calculateEstimatedPrice);
        });
        
        // Form submission
        document.getElementById('bookingForm').addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateForm()) {
                alert('Booking submitted successfully! You will receive a confirmation email.');
                this.reset();
                // Reset price estimator
                document.querySelectorAll('.estimator-details span[id]').forEach(span => {
                    span.textContent = span.id.includes('estimatedTotal') ? '<strong>$0</strong>' : '$0';
                });
                document.getElementById('duration').textContent = '0';
                document.getElementById('travelersCount').textContent = '0';
            } else {
                document.getElementById('submitBtn').disabled = true;
                setTimeout(() => {
                    document.getElementById('submitBtn').disabled = false;
                }, 2000);
            }
        });
    }
    
    // Setup navigation and scrolling
    updateActiveNavLink();
    setupSmoothScrolling();
    
    // Close modal when clicking outside
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
});
