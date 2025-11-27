// ========================================
// CityPulse Dashboard - script.js
// Smart City Information Dashboard
// ========================================

// ========== City Data ==========
const cityData = {
    name: "Metro City",
    temperature: 24,
    aqi: 65,
    trafficDensity: 72,
    
    // City Alerts Data
    alerts: [
        {
            id: 1,
            title: "Heavy Traffic on Main Street",
            category: "Traffic",
            date: "2025-11-17",
            description: "Expect delays due to road construction until 6 PM."
        },
        {
            id: 2,
            title: "Air Quality Advisory",
            category: "Health",
            date: "2025-11-17",
            description: "Moderate air quality. Sensitive groups should limit outdoor activities."
        },
        {
            id: 3,
            title: "Thunderstorm Warning",
            category: "Weather",
            date: "2025-11-16",
            description: "Possible thunderstorms this evening. Stay indoors if possible."
        },
        {
            id: 4,
            title: "Park Renovation Complete",
            category: "Public Notices",
            date: "2025-11-15",
            description: "Central Park renovation finished. New playground now open!"
        },
        {
            id: 5,
            title: "Highway 101 Closure",
            category: "Traffic",
            date: "2025-11-16",
            description: "Emergency maintenance on Highway 101 northbound lanes."
        },
        {
            id: 6,
            title: "Free Health Screening",
            category: "Health",
            date: "2025-11-14",
            description: "City Hospital offering free health screenings this weekend."
        },
        {
            id: 7,
            title: "Weekend Sunny Forecast",
            category: "Weather",
            date: "2025-11-15",
            description: "Perfect weather expected this weekend. Great for outdoor activities!"
        },
        {
            id: 8,
            title: "New Bus Routes Added",
            category: "Public Notices",
            date: "2025-11-13",
            description: "Three new express bus routes starting December 1st."
        },
        {
            id: 9,
            title: "Downtown Parking Alert",
            category: "Traffic",
            date: "2025-11-17",
            description: "Limited parking downtown due to annual city festival."
        },
        {
            id: 10,
            title: "Flu Shot Campaign",
            category: "Health",
            date: "2025-11-12",
            description: "Get your flu shot at any city health center this month."
        }
    ],
    
    // Map Zones Data
    zones: [
        {
            id: 1,
            name: "Central Park",
            type: "Parks",
            description: "150-acre urban park with walking trails, playgrounds, and picnic areas.",
            contact: "(555) 123-4567",
            hours: "6:00 AM - 10:00 PM",
            x: 20,
            y: 30
        },
        {
            id: 2,
            name: "City General Hospital",
            type: "Hospitals",
            description: "24/7 emergency services, specialized care units, and outpatient clinics.",
            contact: "(555) 911-0000",
            hours: "24/7",
            x: 60,
            y: 25
        },
        {
            id: 3,
            name: "Metro High School",
            type: "Schools",
            description: "Public high school serving grades 9-12 with STEM focus.",
            contact: "(555) 234-5678",
            hours: "7:30 AM - 4:00 PM",
            x: 35,
            y: 60
        },
        {
            id: 4,
            name: "Riverside Mall",
            type: "Malls",
            description: "Premier shopping destination with 200+ stores and restaurants.",
            contact: "(555) 345-6789",
            hours: "10:00 AM - 9:00 PM",
            x: 70,
            y: 55
        },
        {
            id: 5,
            name: "Union Transit Station",
            type: "Transit",
            description: "Major transit hub connecting metro, bus, and regional rail services.",
            contact: "(555) 456-7890",
            hours: "5:00 AM - 12:00 AM",
            x: 50,
            y: 75
        },
        {
            id: 6,
            name: "Lakeside Park",
            type: "Parks",
            description: "Scenic waterfront park perfect for jogging, fishing, and relaxation.",
            contact: "(555) 123-4568",
            hours: "6:00 AM - 10:00 PM",
            x: 80,
            y: 35
        }
    ]
};

// ========== Utility Functions ==========
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// Format date helper
const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
};

// Get AQI status
const getAQIStatus = (aqi) => {
    if (aqi <= 50) return { color: 'progress-green', label: 'Good' };
    if (aqi <= 100) return { color: 'progress-yellow', label: 'Moderate' };
    if (aqi <= 150) return { color: 'progress-orange', label: 'Unhealthy for Sensitive' };
    return { color: 'progress-red', label: 'Unhealthy' };
};

// Get traffic status
const getTrafficStatus = (density) => {
    if (density <= 40) return { color: 'progress-green', label: 'Light' };
    if (density <= 70) return { color: 'progress-yellow', label: 'Moderate' };
    return { color: 'progress-red', label: 'Heavy' };
};

// ========== Navigation ==========
const initNavigation = () => {
    const hamburger = $('#hamburger');
    const navMenu = $('#navMenu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        $$('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
};

// ========== Home Dashboard ==========
const initDashboard = () => {
    // Update time every second
    const updateTime = () => {
        const now = new Date();
        const timeElement = $('#currentTime');
        const dateElement = $('#currentDate');
        
        if (timeElement) {
            timeElement.textContent = now.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
        }
        
        if (dateElement) {
            dateElement.textContent = now.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        }
    };
    
    updateTime();
    setInterval(updateTime, 1000);
    
    // Update AQI display
    const aqiStatus = getAQIStatus(cityData.aqi);
    const aqiStatusEl = $('#aqiStatus');
    const aqiProgressEl = $('#aqiProgress');
    
    if (aqiStatusEl && aqiProgressEl) {
        aqiStatusEl.textContent = aqiStatus.label;
        aqiProgressEl.className = `progress-fill ${aqiStatus.color}`;
        aqiProgressEl.style.width = `${cityData.aqi}%`;
    }
    
    // Update Traffic display
    const trafficStatus = getTrafficStatus(cityData.trafficDensity);
    const trafficStatusEl = $('#trafficStatus');
    const trafficProgressEl = $('#trafficProgress');
    
    if (trafficStatusEl && trafficProgressEl) {
        trafficStatusEl.textContent = trafficStatus.label;
        trafficProgressEl.className = `progress-fill ${trafficStatus.color}`;
        trafficProgressEl.style.width = `${cityData.trafficDensity}%`;
    }
};

// ========== Alerts Page ==========
const initAlerts = () => {
    const alertsGrid = $('#alertsGrid');
    const filterButtons = $$('.filter-btn');
    
    if (!alertsGrid) return;
    
    let currentFilter = 'All';
    
    // Render alerts
    const renderAlerts = (filter = 'All') => {
        const filteredAlerts = filter === 'All' 
            ? cityData.alerts 
            : cityData.alerts.filter(alert => alert.category === filter);
        
        alertsGrid.innerHTML = '';
        
        filteredAlerts.forEach((alert, index) => {
            const alertCard = document.createElement('div');
            alertCard.className = 'alert-card';
            alertCard.style.animationDelay = `${index * 0.1}s`;
            
            const badgeClass = 
                alert.category === 'Traffic' ? 'badge-traffic' :
                alert.category === 'Health' ? 'badge-health' :
                alert.category === 'Weather' ? 'badge-weather' :
                'badge-public';
            
            alertCard.innerHTML = `
                <div class="alert-header">
                    <span class="alert-badge ${badgeClass}">${alert.category}</span>
                    <svg class="alert-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                    </svg>
                </div>
                <h3 class="alert-title">${alert.title}</h3>
                <p class="alert-description">${alert.description}</p>
                <div class="alert-date">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    ${formatDate(alert.date)}
                </div>
            `;
            
            alertsGrid.appendChild(alertCard);
        });
    };
    
    // Filter button handlers
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('filter-active'));
            button.classList.add('filter-active');
            
            // Render filtered alerts
            currentFilter = filter;
            renderAlerts(filter);
        });
    });
    
    // Initial render
    renderAlerts();
};

// ========== Map Page ==========
const initMap = () => {
    const mapCanvas = $('#mapCanvas');
    const modal = $('#zoneModal');
    
    if (!mapCanvas || !modal) return;
    
    // Render map zones
    cityData.zones.forEach(zone => {
        const zoneElement = document.createElement('div');
        zoneElement.className = 'map-zone';
        zoneElement.style.left = `${zone.x}%`;
        zoneElement.style.top = `${zone.y}%`;
        
        zoneElement.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
            </svg>
        `;
        
        zoneElement.addEventListener('click', () => openZoneModal(zone));
        mapCanvas.appendChild(zoneElement);
    });
    
    // Modal functions
    const openZoneModal = (zone) => {
        $('#modalTitle').textContent = zone.name;
        $('#modalType').textContent = zone.type;
        $('#modalDescription').textContent = zone.description;
        $('#modalContact').textContent = zone.contact;
        $('#modalHours').textContent = zone.hours;
        
        modal.classList.add('modal-active');
    };
    
    const closeModal = () => {
        modal.classList.remove('modal-active');
    };
    
    // Modal close handlers
    $('#modalClose').addEventListener('click', closeModal);
    $('#modalCloseBtn').addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
};

// ========== Feedback Page ==========
const initFeedback = () => {
    const form = $('#feedbackForm');
    const successModal = $('#successModal');
    
    if (!form || !successModal) return;
    
    // Form validation
    const validateField = (field, errorElement, validationFn, errorMessage) => {
        const value = field.value.trim();
        
        if (!validationFn(value)) {
            field.classList.add('error');
            errorElement.textContent = errorMessage;
            errorElement.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                ${errorMessage}
            `;
            return false;
        } else {
            field.classList.remove('error');
            errorElement.textContent = '';
            return true;
        }
    };
    
    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };
    
    // Real-time validation
    const nameField = $('#name');
    const emailField = $('#email');
    const messageField = $('#message');
    
    nameField.addEventListener('blur', () => {
        validateField(
            nameField,
            $('#nameError'),
            (val) => val.length > 0,
            'Name is required'
        );
    });
    
    emailField.addEventListener('blur', () => {
        const value = emailField.value.trim();
        if (value.length === 0) {
            validateField(
                emailField,
                $('#emailError'),
                (val) => val.length > 0,
                'Email is required'
            );
        } else {
            validateField(
                emailField,
                $('#emailError'),
                validateEmail,
                'Please enter a valid email address'
            );
        }
    });
    
    messageField.addEventListener('blur', () => {
        validateField(
            messageField,
            $('#messageError'),
            (val) => val.length > 0,
            'Message is required'
        );
    });
    
    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = validateField(
            nameField,
            $('#nameError'),
            (val) => val.length > 0,
            'Name is required'
        );
        
        const isEmailValid = validateField(
            emailField,
            $('#emailError'),
            (val) => validateEmail(val) && val.length > 0,
            'Please enter a valid email address'
        );
        
        const isMessageValid = validateField(
            messageField,
            $('#messageError'),
            (val) => val.length > 0,
            'Message is required'
        );
        
        // If all valid, show success modal
        if (isNameValid && isEmailValid && isMessageValid) {
            successModal.classList.add('modal-active');
            form.reset();
            
            // Remove error states
            [nameField, emailField, messageField].forEach(field => {
                field.classList.remove('error');
            });
            ['nameError', 'emailError', 'messageError'].forEach(id => {
                $(`#${id}`).textContent = '';
            });
        }
    });
    
    // Success modal close
    const closeSuccessModal = () => {
        successModal.classList.remove('modal-active');
    };
    
    $('#successModalClose').addEventListener('click', closeSuccessModal);
    
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) closeSuccessModal();
    });
};

// ========== Initialize Based on Page ==========
document.addEventListener('DOMContentLoaded', () => {
    // Initialize navigation on all pages
    initNavigation();
    
    // Get current page
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1);
    
    // Initialize page-specific functionality
    if (page === '' || page === 'index.html') {
        initDashboard();
    } else if (page === 'alerts.html') {
        initAlerts();
    } else if (page === 'map.html') {
        initMap();
    } else if (page === 'feedback.html') {
        initFeedback();
    }
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
});