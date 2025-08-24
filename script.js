/* ============================================
   REDSEA STEM HACK CLUB - UNIFIED JAVASCRIPT
   All interactive features and functionality
   ============================================ */

console.log('🚀 RedSea STEM Hack Club - Loading all systems...');

// ============================================
// CONFIGURATION & CONSTANTS
// ============================================

const APP_CONFIG = {
    GOOGLE_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbxEJMEa2-UslkZPbyctxgwUu4BLM64v3z_lWT1ID_P0eTF1ETFk3CIcONB2UTmgtnFS/exec',
    REFRESH_INTERVAL: 30000,
    LAST_UPDATE_KEY: 'dashboardLastUpdate',
    HIGH_BOARD_FORM_URL: 'https://forms.gle/aGjKVprAtm3PRBTx8',
    ANIMATION_DURATION: 800,
    SCROLL_OFFSET: 80
};

// ============================================
// MAIN INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('📱 Initializing RedSea STEM Hack Club website...');
    
    // Initialize all modules
    initializeLoadingScreen();
    initializeNavigation();
    initializeScrollAnimations();
    initializeHeroEffects();
    initializeFormHandlers();
    initializeDashboard();
    initializeAccessibility();
    initializeParticles();
    initializeCustomCursor();
    
    console.log('✅ All systems loaded successfully!');
    console.log('💡 Tip: Try the Konami code for a surprise!');
});

// ============================================
// LOADING SCREEN MODULE
// ============================================

function initializeLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (!loadingScreen) return;
    
    // Hide body overflow during loading
    document.body.style.overflow = 'hidden';
    
    window.addEventListener('load', function() {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            
            setTimeout(() => {
                loadingScreen.remove();
                document.body.style.overflow = 'auto';
                
                // Trigger page entrance animations
                triggerEntranceAnimations();
            }, 500);
        }, 1200); // Minimum loading time for better UX
    });
}

function triggerEntranceAnimations() {
    const elementsToAnimate = document.querySelectorAll('.hero-title, .hero-subtitle, .nav-menu');
    elementsToAnimate.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('fade-in-up');
        }, index * 100);
    });
}

// ============================================
// NAVIGATION MODULE
// ============================================

function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (!navbar) return;
    
    // Scroll effect for navbar
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar.classList.add('scrolled');
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
            navbar.style.backdropFilter = 'blur(20px)';
            navbar.style.borderBottom = '2px solid #e62b1e';
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.background = 'rgba(10, 10, 10, 0.9)';
            navbar.style.backdropFilter = 'blur(20px)';
            navbar.style.borderBottom = '1px solid rgba(230, 43, 30, 0.2)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Add smooth animation
            if (navMenu.classList.contains('active')) {
                navMenu.style.animation = 'fadeInDown 0.3s ease-out';
            }
        });

        // Close mobile menu when clicking on links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const targetPosition = target.offsetTop - APP_CONFIG.SCROLL_OFFSET;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Handle external home links
    if (window.location.hash === '#home') {
        setTimeout(() => {
            const heroSection = document.getElementById('home');
            if (heroSection) {
                const targetPosition = heroSection.offsetTop - APP_CONFIG.SCROLL_OFFSET;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }, 100);
    }
}

// ============================================
// SCROLL ANIMATIONS MODULE
// ============================================

function initializeScrollAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    // Staggered animation observer
    const staggeredObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Add staggered animation to children
                const children = entry.target.querySelectorAll('.info-card, .activity-card, .leader-card, .step-item, .benefit-item, .stat-card');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('slide-in-up');
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Observe sections for staggered animations
    document.querySelectorAll('section').forEach(el => {
        staggeredObserver.observe(el);
    });

    // Individual element observer
    const elementObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, { threshold: 0.2 });

    // Observe individual elements
    document.querySelectorAll('.hero-title, .hero-subtitle, .section-title, .hero-logo').forEach(el => {
        elementObserver.observe(el);
    });
}

// ============================================
// HERO EFFECTS MODULE
// ============================================

function initializeHeroEffects() {
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    const heroLogo = document.querySelector('.hero-logo');
    let ticking = false;
    
    if (hero && heroLogo) {
        function updateParallax() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.2;
            
            if (scrolled < hero.offsetHeight) {
                heroLogo.style.transform = `translateY(${rate}px)`;
            }
            ticking = false;
        }
        
        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        });
    }
    
    // Enhanced card interactions
    const interactiveCards = document.querySelectorAll('.activity-card, .info-card, .leader-card, .benefit-item, .stat-card, .step-item');
    
    interactiveCards.forEach(card => {
        // Mouse enter effect
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(230, 43, 30, 0.25)';
            this.style.zIndex = '10';
            this.style.borderColor = '#e62b1e';
        });
        
        // Mouse leave effect
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
            this.style.zIndex = '';
            this.style.borderColor = '';
        });

        // Add subtle tilt effect on mouse move
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const mouseX = e.clientX - centerX;
            const mouseY = e.clientY - centerY;
            
            const tiltX = (mouseY / rect.height) * 10;
            const tiltY = (mouseX / rect.width) * -10;
            
            this.style.transform = `translateY(-8px) scale(1.02) perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        });
    });
}

// ============================================
// FORM HANDLERS MODULE
// ============================================

function initializeFormHandlers() {
    const signupForm = document.getElementById('signupForm');
    if (!signupForm) return;
    
    console.log('📝 Initializing signup form...');
    
    const submitBtn = signupForm.querySelector('.submit-btn');
    const btnText = submitBtn?.querySelector('.btn-text');
    const btnLoading = submitBtn?.querySelector('.btn-loading');
    
    if (!submitBtn || !btnText || !btnLoading) {
        console.error('Submit button elements not found');
        return;
    }
    
    // High Board Member redirect handling
    const membershipTypeSelect = document.getElementById('membershipType');
    if (membershipTypeSelect) {
        membershipTypeSelect.addEventListener('change', function() {
            if (this.value === 'High Board Member') {
                window.open(APP_CONFIG.HIGH_BOARD_FORM_URL, '_blank');
                showHighBoardRedirectModal();
                setTimeout(() => {
                    this.value = '';
                }, 500);
            }
        });
    }
    
    // Form validation
    function validateForm() {
        const requiredFields = signupForm.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                showFieldError(field, 'This field is required');
                isValid = false;
            } else {
                clearFieldError(field);
            }
        });
        
        // Validate email format
        const email = document.getElementById('email');
        if (email && email.value && !isValidEmail(email.value)) {
            showFieldError(email, 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate phone number format
        const phone = document.getElementById('phone');
        if (phone && phone.value && !isValidPhone(phone.value)) {
            showFieldError(phone, 'Please enter a valid phone number');
            isValid = false;
        }
        
        // Check if at least one interest is selected
        const interests = signupForm.querySelectorAll('input[name="interests"]:checked');
        if (interests.length === 0) {
            showError('Please select at least one area of interest');
            isValid = false;
        }
        
        return isValid;
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }
    
    function showFieldError(field, message) {
        clearFieldError(field);
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        
        field.parentNode.appendChild(errorDiv);
        field.classList.add('error');
    }
    
    function clearFieldError(field) {
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        field.classList.remove('error');
    }
    
    function showError(message) {
        const existingErrors = document.querySelectorAll('.form-error');
        existingErrors.forEach(error => error.remove());
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'form-error';
        errorDiv.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${message}`;
        
        signupForm.insertBefore(errorDiv, submitBtn);
        errorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    function showLoading() {
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline-flex';
        submitBtn.classList.add('loading');
    }
    
    function hideLoading() {
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        submitBtn.classList.remove('loading');
    }
    
    function collectFormData() {
        const formData = new FormData(signupForm);
        const data = {};
        
        // Get basic form fields
        for (let [key, value] of formData.entries()) {
            if (key !== 'interests' && key !== 'contribute') {
                data[key] = value;
            }
        }
        
        // Get selected interests
        const interests = Array.from(signupForm.querySelectorAll('input[name="interests"]:checked'))
            .map(checkbox => checkbox.value);
        data.interests = interests.join(', ');
        
        // Get contribution preferences
        const contribute = Array.from(signupForm.querySelectorAll('input[name="contribute"]:checked'))
            .map(checkbox => checkbox.value);
        data.contribute = contribute.join(', ');
        
        // Get Daydream training preference
        const daydreamTraining = document.querySelector('input[name="daydreamTraining"]:checked');
        if (daydreamTraining) {
            data.daydreamTraining = 'yes';
        }
        
        // Add timestamp and metadata
        data.timestamp = new Date().toISOString();
        data.submissionDate = new Date().toLocaleDateString();
        data.submissionTime = new Date().toLocaleTimeString();
        data.userAgent = navigator.userAgent;
        data.referrer = document.referrer || 'Direct';
        
        return data;
    }
    
    async function submitToGoogleSheets(data) {
        try {
            const formData = new URLSearchParams();
            for (const [key, value] of Object.entries(data)) {
                formData.append(key, value);
            }
            
            // Try CORS first, fallback to no-cors
            let response;
            try {
                response = await fetch(APP_CONFIG.GOOGLE_SCRIPT_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData
                });
                
                if (response.ok) {
                    const result = await response.json();
                    return result;
                }
            } catch (corsError) {
                console.log('CORS method failed, trying no-cors method...');
            }
            
            // Fallback to no-cors mode
            await fetch(APP_CONFIG.GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: formData
            });
            
            return { success: true, message: 'Form submitted successfully!' };
            
        } catch (error) {
            console.error('Error submitting form:', error);
            return { success: false, message: error.message };
        }
    }
    
    // Form submission handler
    signupForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Clear existing errors
        const existingErrors = document.querySelectorAll('.form-error, .field-error');
        existingErrors.forEach(error => error.remove());
        
        // Validate form
        if (!validateForm()) {
            return;
        }
        
        // Check if user selected High Board Member
        const membershipType = document.getElementById('membershipType').value;
        if (membershipType === 'High Board Member') {
            window.open(APP_CONFIG.HIGH_BOARD_FORM_URL, '_blank');
            showHighBoardRedirectModal();
            return;
        }
        
        showLoading();
        
        try {
            const formData = collectFormData();
            
            // Add realistic delay
            await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
            
            const result = await submitToGoogleSheets(formData);
            
            if (result.success) {
        setTimeout(() => {
                    showSuccessModal();
                    setTimeout(() => {
                        signupForm.reset();
                        clearAllErrors();
                    }, 500);
                }, 300);
                
                console.log('✅ Registration completed successfully!', {
                    name: formData.fullName,
                    email: formData.email,
                    membershipType: formData.membershipType,
                    timestamp: new Date().toISOString()
                });
            } else {
                throw new Error(result.message || 'Registration failed');
            }
            
        } catch (error) {
            console.error('❌ Registration error:', error);
            
            let errorMessage = 'Oops! Something went wrong. ';
            if (error.message.includes('fetch')) {
                errorMessage += 'Please check your internet connection and try again.';
            } else if (error.message.includes('timeout')) {
                errorMessage += 'The request timed out. Please try again.';
            } else {
                errorMessage += 'Please refresh the page and try again. If the problem persists, contact us directly.';
            }
            
            showError(errorMessage);
            
        } finally {
            hideLoading();
        }
    });
    
    // Real-time validation
    const inputs = signupForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                showFieldError(this, 'This field is required');
            } else {
                clearFieldError(this);
                
                if (this.type === 'email' && this.value && !isValidEmail(this.value)) {
                    showFieldError(this, 'Please enter a valid email address');
                } else if (this.type === 'tel' && this.value && !isValidPhone(this.value)) {
                    showFieldError(this, 'Please enter a valid phone number');
                }
            }
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
    
    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            
            if (value.startsWith('20')) {
                value = value.replace(/(\d{2})(\d{3})(\d{3})(\d{4})/, '+$1 $2 $3 $4');
            } else if (value.length === 11 && value.startsWith('01')) {
                value = value.replace(/(\d{2})(\d{4})(\d{5})/, '$1 $2 $3');
            }
            
            this.value = value;
        });
    }
    
    // Interest selection limit
    const interestCheckboxes = signupForm.querySelectorAll('input[name="interests"]');
    if (interestCheckboxes.length > 0) {
        interestCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const checkedBoxes = signupForm.querySelectorAll('input[name="interests"]:checked');
                if (checkedBoxes.length > 4) {
                    this.checked = false;
                    showError('Please select a maximum of 4 interests');
                }
            });
        });
    }

    function clearAllErrors() {
        const existingErrors = document.querySelectorAll('.form-error, .field-error');
        existingErrors.forEach(error => error.remove());
        
        const fields = signupForm.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
        fields.forEach(field => {
            field.classList.remove('error');
            const formGroup = field.closest('.form-group');
            if (formGroup) {
                formGroup.classList.remove('has-error');
            }
        });
    }
}

// ============================================
// DASHBOARD & REMAINING MODULES
// ============================================

function initializeDashboard() {
    if (!document.querySelector('.dashboard-stats')) return;
    
    console.log('📊 Initializing dashboard...');
    
    initializeCounters();
    initializeProgressBars();
    setupDashboardEvents();
    loadDashboardData();
    startAutoRefresh();
}

function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

function animateCounter(element) {
    const target = parseInt(element.textContent) || 0;
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

function initializeProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const targetWidth = progressBar.style.width;
                
                progressBar.style.width = '0%';
                
                setTimeout(() => {
                    progressBar.style.transition = 'width 1.5s ease-in-out';
                    progressBar.style.width = targetWidth;
                }, 100);
                
                observer.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => observer.observe(bar));
}

function setupDashboardEvents() {
    // Add to Calendar functionality
    const calendarBtn = document.querySelector('.btn-primary');
    if (calendarBtn && calendarBtn.textContent.includes('Add to Calendar')) {
        calendarBtn.addEventListener('click', function() {
            const event = {
                title: 'RedSea STEM Hack Club Meeting',
                startDate: '20250901T153000Z',
                endDate: '20250901T173000Z',
                description: 'Weekly hack club meeting - First meeting of the new academic year!',
                location: 'Computer Lab, RedSea STEM High School'
            };
            addToCalendar(event);
        });
    }
    
    // WhatsApp group button
    const whatsappBtn = document.querySelector('.btn-secondary');
    if (whatsappBtn && whatsappBtn.textContent.includes('WhatsApp')) {
        whatsappBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showWhatsAppModal();
        });
    }
}

async function loadDashboardData() {
    try {
        showLoadingIndicator();
        
        const response = await fetch(APP_CONFIG.GOOGLE_SCRIPT_URL, {
            method: 'GET',
            mode: 'cors'
        });
        
        if (response.ok) {
            const data = await response.json();
            if (data.success) {
                updateDashboardWithRealData(data);
                localStorage.setItem(APP_CONFIG.LAST_UPDATE_KEY, new Date().toISOString());
            } else {
                loadFallbackData();
            }
        } else {
            throw new Error('Network response was not ok');
        }
        
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        loadFallbackData();
    } finally {
        hideLoadingIndicator();
    }
}

function updateDashboardWithRealData(data) {
    const memberCountElement = document.querySelector('[data-stat="member-count"] .stat-number');
    if (memberCountElement) {
        memberCountElement.textContent = data.memberCount || 0;
    }
    
    if (data.recentMembers && data.recentMembers.length > 0) {
        updateRecentMembersList(data.recentMembers);
    }
    
    updateLastRefreshTime(data.lastUpdated);
    updateDashboardStatus('Connected - Live Data', 'success');
    
    console.log('✅ Dashboard updated with real data:', data);
}

function loadFallbackData() {
    const fallbackData = {
        memberCount: 0,
        recentMembers: [],
        message: 'New club launching September 2025! Be among the first to join.'
    };
    
    updateDashboardWithRealData(fallbackData);
    updateDashboardStatus('Offline Mode - Launch Countdown', 'warning');
}

function updateRecentMembersList(members) {
    const membersList = document.querySelector('#recent-members-list');
    if (!membersList) return;
    
    membersList.innerHTML = '';
    
    if (members.length === 0) {
        membersList.innerHTML = `
            <div class="no-members-yet">
                <i class="fas fa-users text-muted"></i>
                <p>No members yet - be the first to join!</p>
                <a href="signup.html" class="btn btn-primary btn-sm">Join Now</a>
            </div>
        `;
        return;
    }
    
    members.forEach(member => {
        const memberCard = document.createElement('div');
        memberCard.className = 'member-card';
        memberCard.innerHTML = `
            <div class="member-avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="member-info">
                <h4>${escapeHtml(member.name)}</h4>
                <p>${escapeHtml(member.membershipType)}</p>
                <small class="text-muted">${formatDate(member.timestamp)}</small>
            </div>
            <div class="member-status">
                <span class="status-badge active">Active</span>
            </div>
        `;
        membersList.appendChild(memberCard);
    });
}

function updateDashboardStatus(message, type = 'info') {
    const statusElement = document.querySelector('#dashboard-status');
    if (!statusElement) return;
    
    statusElement.className = `dashboard-status ${type}`;
    statusElement.innerHTML = `
        <i class="fas fa-circle"></i>
        <span>${message}</span>
    `;
}

function updateLastRefreshTime(timestamp) {
    const lastUpdateElement = document.querySelector('#last-update');
    if (!lastUpdateElement) return;
    
    const updateTime = timestamp ? new Date(timestamp) : new Date();
    lastUpdateElement.textContent = `Last updated: ${formatTime(updateTime)}`;
}

function showLoadingIndicator() {
    const indicators = document.querySelectorAll('.loading-indicator');
    indicators.forEach(indicator => {
        indicator.style.display = 'block';
    });
}

function hideLoadingIndicator() {
    const indicators = document.querySelectorAll('.loading-indicator');
    indicators.forEach(indicator => {
        indicator.style.display = 'none';
    });
}

function startAutoRefresh() {
    setInterval(() => {
        console.log('🔄 Auto-refreshing dashboard data...');
        loadDashboardData();
    }, APP_CONFIG.REFRESH_INTERVAL);
}

function initializeAccessibility() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
}

function initializeParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particles-container';
    particleContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        pointer-events: none;
        z-index: 1;
    `;
    
    hero.style.position = 'relative';
    hero.appendChild(particleContainer);
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 6 + 2}px;
            height: ${Math.random() * 6 + 2}px;
            background: ${Math.random() > 0.5 ? 
                `rgba(230, 43, 30, ${Math.random() * 0.4 + 0.1})` : 
                `rgba(255, 255, 255, ${Math.random() * 0.2 + 0.05})`};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${Math.random() * 20 + 10}s infinite ease-in-out;
            animation-delay: ${Math.random() * 5}s;
            box-shadow: 0 0 10px currentColor;
        `;
        particleContainer.appendChild(particle);
    }
}

function initializeCustomCursor() {
    if ('ontouchstart' in window) return;
    
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: rgba(230, 43, 30, 0.8);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease;
        mix-blend-mode: difference;
    `;
    document.body.appendChild(cursor);
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        
        cursor.style.left = cursorX - 10 + 'px';
        cursor.style.top = cursorY - 10 + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    const interactiveElements = document.querySelectorAll('a, button, .btn, .card, input, select, textarea, .nav-link');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursor.style.background = 'rgba(230, 43, 30, 0.4)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.background = 'rgba(230, 43, 30, 0.8)';
        });
    });
}

// ============================================
// MODAL FUNCTIONS
// ============================================

function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'flex';
        setTimeout(() => {
            createConfetti();
        }, 500);
    }
}

function showErrorModal() {
    const modal = document.getElementById('errorModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function showHighBoardRedirectModal() {
    let modal = document.getElementById('highBoardModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'highBoardModal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>👑 High Board Member Application</h2>
                </div>
                <div class="modal-body">
                    <p><strong>Perfect!</strong> High Board Members are our club leaders and have special responsibilities.</p>
                    <p><strong>You've been redirected to our specialized Google Form.</strong> Please complete ONLY that form - you don't need to fill out this website form.</p>
                    <ul>
                        <li>📋 Complete the High Board application form</li>
                        <li>📝 Answer leadership-focused questions</li>
                        <li>🎯 Share your vision for the club</li>
                        <li>✨ No need to fill the website form!</li>
                    </ul>
                    <p><strong>Note:</strong> If the form didn't open automatically, <a href="${APP_CONFIG.HIGH_BOARD_FORM_URL}" target="_blank" style="color: var(--primary-red);">click here to access the High Board application</a>.</p>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary" onclick="closeHighBoardModal()">Got it! 👍</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    modal.style.display = 'flex';
}

function showWhatsAppModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>💬 Join Our WhatsApp Group!</h2>
                <button class="close-btn" onclick="this.closest('.modal').remove()" style="background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; float: right;">&times;</button>
            </div>
            <div class="modal-body">
                <div style="text-align: center; margin: 2rem 0;">
                    <div style="font-size: 4rem; margin-bottom: 1rem;">📱</div>
                    <p>QR Code will be generated when we launch!</p>
                </div>
                <p>When we launch in September 2025, you'll be able to scan a QR code to join our WhatsApp group instantly!</p>
                <p><strong>For now, reach out to our team leaders:</strong></p>
                <div style="background: rgba(255,255,255,0.1); padding: 1rem; border-radius: 8px; margin: 1rem 0;">
                    <p>📧 Email: <a href="mailto:redsea.hackclub@gmail.com" style="color: var(--primary-red);">redsea.hackclub@gmail.com</a></p>
                    <p>🏫 Find us at RedSea STEM High School</p>
                </div>
                <div>
                    <h4>📋 Group Rules (Preview):</h4>
                    <ul style="text-align: left; margin-left: 1rem;">
                        <li>Keep discussions tech-related and helpful</li>
                        <li>Be respectful and supportive of all members</li>
                        <li>Share resources, ask questions, and help others</li>
                        <li>No spam or off-topic content</li>
                    </ul>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary" onclick="this.closest('.modal').remove()">Got it! 👍</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function addToCalendar(event) {
    const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${event.startDate}/${event.endDate}&details=${encodeURIComponent(event.description)}&location=${encodeURIComponent(event.location)}`;
    
    const icalData = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//RedSea STEM Hack Club//Website//EN
BEGIN:VEVENT
UID:${Date.now()}@redsea-hack-club.com
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART:${event.startDate}
DTEND:${event.endDate}
SUMMARY:${event.title}
DESCRIPTION:${event.description}
LOCATION:${event.location}
END:VEVENT
END:VCALENDAR`;
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>📅 Add to Calendar</h3>
                <button class="close-btn" onclick="this.closest('.modal').remove()" style="background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; float: right;">&times;</button>
            </div>
            <div class="modal-body">
                <p>Choose your preferred calendar app:</p>
                <div style="display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem;">
                    <a href="${googleCalUrl}" target="_blank" class="btn btn-primary" style="text-decoration: none;">
                        <i class="fab fa-google"></i> Google Calendar
                    </a>
                    <button class="btn btn-secondary" onclick="downloadIcal('${btoa(icalData)}')">
                        <i class="fas fa-calendar-alt"></i> Download .ics file
                    </button>
                    <button class="btn btn-secondary" onclick="copyToClipboard('${googleCalUrl}')">
                        <i class="fas fa-copy"></i> Copy Link
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function createConfetti() {
    const colors = ['#e62b1e', '#ff3333', '#ff6b6b', '#ffffff', '#f0f0f0'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}vw;
            top: -10px;
            z-index: 10000;
            pointer-events: none;
            border-radius: 50%;
            animation: confetti-fall ${2 + Math.random() * 3}s linear forwards;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

function closeAllModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
}

// ============================================
// GLOBAL MODAL FUNCTIONS
// ============================================

window.closeModal = function() {
    const modal = document.getElementById('successModal');
    if (modal) modal.style.display = 'none';
};

window.closeErrorModal = function() {
    const modal = document.getElementById('errorModal');
    if (modal) modal.style.display = 'none';
};

window.closeHighBoardModal = function() {
    const modal = document.getElementById('highBoardModal');
    if (modal) modal.style.display = 'none';
};

window.downloadIcal = function(encodedData) {
    const icalData = atob(encodedData);
    const blob = new Blob([icalData], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'hack-club-meeting.ics';
    a.click();
    URL.revokeObjectURL(url);
};

window.copyToClipboard = function(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('📋 Calendar link copied to clipboard!', 'success');
    }).catch(() => {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showNotification('📋 Calendar link copied to clipboard!', 'success');
    });
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function formatTime(date) {
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 5px 25px rgba(0,0,0,0.2);
        z-index: 10001;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in forwards';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// ============================================
// EASTER EGG & FINAL SETUP
// ============================================

let konamiCode = [];
const targetCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > targetCode.length) {
        konamiCode.shift();
    }
    
    if (JSON.stringify(konamiCode) === JSON.stringify(targetCode)) {
        showEasterEgg();
        konamiCode = [];
    }
});

function showEasterEgg() {
    const body = document.body;
    const originalBg = body.style.background;
    
    body.style.background = 'linear-gradient(45deg, #e62b1e, #ff3333, #ff6b6b, #ffffff, #000000)';
    body.style.backgroundSize = '200% 200%';
    body.style.animation = 'rainbow 2s ease infinite';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
    `;
    document.head.appendChild(style);
    
    const message = document.createElement('div');
    message.innerHTML = '🎉 You found the secret! Ultimate hacker level unlocked! 🎉';
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.9);
        color: white;
        padding: 2rem;
        border-radius: 12px;
        font-size: 1.5rem;
        text-align: center;
        z-index: 9999;
        animation: bounce 0.5s ease-in-out;
        border: 2px solid #e62b1e;
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        body.style.background = originalBg;
        body.style.animation = '';
        document.body.removeChild(message);
        document.head.removeChild(style);
    }, 3000);
}

// Close modals on outside click
window.addEventListener('click', function(e) {
    const modals = ['successModal', 'errorModal', 'highBoardModal'];
    modals.forEach(modalId => {
        const modal = document.getElementById(modalId);
        if (modal && e.target === modal) {
            modal.style.display = 'none';
        }
    });
});

console.log('🎉 RedSea STEM Hack Club website fully loaded!');
console.log('🚀 Features active: Navigation, Animations, Forms, Dashboard, Particles, Custom Cursor');
console.log('💻 Ready for an amazing experience!');
