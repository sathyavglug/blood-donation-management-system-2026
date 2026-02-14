// ==================== Particles Configuration ====================
particlesJS('particles-js', {
    particles: {
        number: {
            value: 80,
            density: {
                enable: true,
                value_area: 800
            }
        },
        color: {
            value: ['#ff1744', '#651fff', '#2979ff', '#00e5ff']
        },
        shape: {
            type: 'circle',
            stroke: {
                width: 0,
                color: '#000000'
            }
        },
        opacity: {
            value: 0.5,
            random: true,
            anim: {
                enable: true,
                speed: 1,
                opacity_min: 0.1,
                sync: false
            }
        },
        size: {
            value: 3,
            random: true,
            anim: {
                enable: true,
                speed: 2,
                size_min: 0.1,
                sync: false
            }
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: '#ffffff',
            opacity: 0.2,
            width: 1
        },
        move: {
            enable: true,
            speed: 2,
            direction: 'none',
            random: false,
            straight: false,
            out_mode: 'out',
            bounce: false,
            attract: {
                enable: true,
                rotateX: 600,
                rotateY: 1200
            }
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: {
                enable: true,
                mode: 'grab'
            },
            onclick: {
                enable: true,
                mode: 'push'
            },
            resize: true
        },
        modes: {
            grab: {
                distance: 140,
                line_linked: {
                    opacity: 0.5
                }
            },
            push: {
                particles_nb: 4
            }
        }
    },
    retina_detect: true
});

// ==================== Navigation ====================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Hamburger animation
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translateY(10px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Active link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${current}` || (current === 'register' && href === '#donate')) {
            link.classList.add('active');
        }
    });
});

// ==================== Section Navigation ====================
function showSection(sectionId) {
    if (!sectionId) return;

    // Normal sections that should be visible on home page
    const homeSections = ['home', 'about', 'contact', 'why-donate', 'blood-groups'];

    // Hide all sections first
    const allSections = document.querySelectorAll('section, .why-donate-section, .blood-groups-section');
    allSections.forEach(section => {
        section.style.display = 'none';
    });

    // Special handling for home and its subsections
    if (sectionId === 'home' || sectionId === 'about' || sectionId === 'contact') {
        document.getElementById('home').style.display = 'block';
        document.querySelector('.why-donate-section').style.display = 'block';
        document.querySelector('.blood-groups-section').style.display = 'block';
        document.getElementById('about').style.display = 'block';
        document.getElementById('contact').style.display = 'block';

        // Scroll to the specific subsection if it's about or contact
        if (sectionId !== 'home') {
            const target = document.getElementById(sectionId);
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    } else {
        // Show the specific form section (register, request, login, profile, confirmation)
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    // Update URL hash without jumping (if called manually)
    if (window.location.hash !== `#${sectionId}`) {
        // history.pushState(null, null, `#${sectionId}`);
    }
}

// Handle hash navigation
function handleHashNavigation() {
    const hash = window.location.hash.substring(1);
    if (hash) {
        if (hash === 'donate') {
            showSection('register');
        } else {
            showSection(hash);
        }
    } else {
        showSection('home');
    }
}

// Listen for hash changes
window.addEventListener('hashchange', handleHashNavigation);

// Add click listeners to nav links to ensure showSection is called
document.querySelectorAll('.nav-link, .footer-section a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            const id = href.substring(1);
            if (id === 'donate') {
                showSection('register');
            } else {
                showSection(id);
            }
        }
    });
});

// ==================== Form Handling ====================

// Donor Registration Form
const donorRegistrationForm = document.getElementById('donorRegistrationForm');
if (donorRegistrationForm) {
    donorRegistrationForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = new FormData(donorRegistrationForm);
        const data = Object.fromEntries(formData);

        // Validation
        if (data.age < 18 || data.age > 65) {
            showNotification('Age must be between 18 and 65 years', 'error');
            return;
        }

        if (data.phone.length !== 10) {
            showNotification('Phone number must be 10 digits', 'error');
            return;
        }

        if (data.password.length < 6) {
            showNotification('Password must be at least 6 characters', 'error');
            return;
        }

        // Store in localStorage (simulating backend)
        let donors = JSON.parse(localStorage.getItem('donors') || '[]');

        // Check if email already exists
        if (donors.some(donor => donor.email === data.email)) {
            showNotification('Email already registered!', 'error');
            return;
        }

        donors.push({
            ...data,
            id: Date.now(),
            registeredDate: new Date().toISOString()
        });

        localStorage.setItem('donors', JSON.stringify(donors));

        showNotification('Registration successful! You can now login.', 'success');
        donorRegistrationForm.reset();

        // Redirect to login after 2 seconds
        setTimeout(() => {
            showSection('login');
        }, 2000);
    });
}

// Login Form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(loginForm);
        const loginEmail = formData.get('loginEmail');
        const password = formData.get('password');

        const donors = JSON.parse(localStorage.getItem('donors') || '[]');
        const donor = donors.find(d =>
            (d.email === loginEmail || d.phone === loginEmail) && d.password === password
        );

        if (donor) {
            localStorage.setItem('loggedInDonor', JSON.stringify(donor));
            showNotification(`Welcome back, ${donor.name}!`, 'success');

            // Show profile section (you can create a profile page)
            setTimeout(() => {
                showDonorProfile(donor);
            }, 1500);
        } else {
            showNotification('Invalid credentials!', 'error');
        }
    });
}

// Blood Request Form
const bloodRequestForm = document.getElementById('bloodRequestForm');
if (bloodRequestForm) {
    bloodRequestForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(bloodRequestForm);
        const data = Object.fromEntries(formData);

        // Validation
        if (data.unitsRequired < 1 || data.unitsRequired > 10) {
            showNotification('Units required must be between 1 and 10', 'error');
            return;
        }

        if (data.contactNumber.length !== 10) {
            showNotification('Contact number must be 10 digits', 'error');
            return;
        }

        // Store request
        let requests = JSON.parse(localStorage.getItem('bloodRequests') || '[]');
        requests.push({
            ...data,
            id: Date.now(),
            status: 'Pending',
            requestDate: new Date().toISOString()
        });

        localStorage.setItem('bloodRequests', JSON.stringify(requests));

        showNotification('Blood request submitted successfully! We will contact you soon.', 'success');
        bloodRequestForm.reset();

        // Show success message with request details
        setTimeout(() => {
            showRequestConfirmation(data);
        }, 2000);
    });
}

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Store message
        let messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
        messages.push({
            ...data,
            id: Date.now(),
            date: new Date().toISOString()
        });

        localStorage.setItem('contactMessages', JSON.stringify(messages));

        showNotification('Message sent successfully! We will get back to you soon.', 'success');
        contactForm.reset();
    });
}

// ==================== Notification System ====================
function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;

    // Add styles
    const styles = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            z-index: 10000;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            background: rgba(18, 24, 56, 0.95);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
            animation: slideIn 0.3s ease;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        
        .notification-icon {
            width: 24px;
            height: 24px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 1rem;
        }
        
        .notification-success {
            border-left: 4px solid #00e676;
        }
        
        .notification-success .notification-icon {
            background: #00e676;
            color: #000;
        }
        
        .notification-error {
            border-left: 4px solid #ff1744;
        }
        
        .notification-error .notification-icon {
            background: #ff1744;
            color: #fff;
        }
        
        .notification-info {
            border-left: 4px solid #2979ff;
        }
        
        .notification-info .notification-icon {
            background: #2979ff;
            color: #fff;
        }
        
        .notification-message {
            color: #fff;
            font-weight: 500;
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;

    // Add styles to document if not already present
    if (!document.querySelector('#notification-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'notification-styles';
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// ==================== Blood Card Interactions ====================
const bloodGroupInfo = {
    'A+': {
        title: 'A+ (A Positive)',
        description: 'A+ is the second most common blood type in India and worldwide.',
        canDonateTo: ['A+', 'AB+'],
        canReceiveFrom: ['A+', 'A-', 'O+', 'O-'],
        facts: [
            '35.7% of Indians have A+ blood',
            'A+ donors are always in demand for emergencies',
            'Can donate to A+ and AB+ recipients',
            'Universal recipient for A and O blood groups'
        ]
    },
    'A-': {
        title: 'A- (A Negative)',
        description: 'A- is a rare blood type, making A- donors very valuable.',
        canDonateTo: ['A+', 'A-', 'AB+', 'AB-'],
        canReceiveFrom: ['A-', 'O-'],
        facts: [
            'Only 0.8% of Indians have A- blood',
            'Can donate to both positive and negative A recipients',
            'Highly sought after for emergency situations',
            'Can only receive from A- and O- donors'
        ]
    },
    'B+': {
        title: 'B+ (B Positive)',
        description: 'B+ is a common blood type in India and Asia.',
        canDonateTo: ['B+', 'AB+'],
        canReceiveFrom: ['B+', 'B-', 'O+', 'O-'],
        facts: [
            '32.1% of Indians have B+ blood',
            'High demand in Indian hospitals',
            'Can donate to B+ and AB+ patients',
            'Can receive from B and O blood groups'
        ]
    },
    'B-': {
        title: 'B- (B Negative)',
        description: 'B- is a rare blood type, especially in India.',
        canDonateTo: ['B+', 'B-', 'AB+', 'AB-'],
        canReceiveFrom: ['B-', 'O-'],
        facts: [
            'Only 1.4% of Indians have B- blood',
            'Extremely valuable for rare cases',
            'Can donate to both B+ and B- recipients',
            'Limited donor pool makes it critical'
        ]
    },
    'O+': {
        title: 'O+ (O Positive)',
        description: 'O+ is the most common blood type and very important for donations.',
        canDonateTo: ['O+', 'A+', 'B+', 'AB+'],
        canReceiveFrom: ['O+', 'O-'],
        facts: [
            '30.2% of Indians have O+ blood',
            'Most common blood type in India',
            'Can donate to all positive blood types',
            'High demand in emergency situations'
        ]
    },
    'O-': {
        title: 'O- (O Negative) - Universal Donor',
        description: 'O- is the universal blood donor - can donate to anyone!',
        canDonateTo: ['All Blood Types (Universal Donor)'],
        canReceiveFrom: ['O-'],
        facts: [
            'Only 0.15% of Indians have O- blood',
            'Universal donor - can save any patient',
            'Most critical blood type for emergencies',
            'Always in short supply worldwide',
            'Can only receive from O- donors'
        ]
    },
    'AB+': {
        title: 'AB+ (AB Positive) - Universal Recipient',
        description: 'AB+ is the universal recipient - can receive from anyone!',
        canDonateTo: ['AB+'],
        canReceiveFrom: ['All Blood Types (Universal Recipient)'],
        facts: [
            '7.6% of Indians have AB+ blood',
            'Universal recipient - can receive any blood type',
            'Can only donate to AB+ patients',
            'Beneficial for AB+ patients in emergencies'
        ]
    },
    'AB-': {
        title: 'AB- (AB Negative)',
        description: 'AB- is the rarest blood type in India.',
        canDonateTo: ['AB+', 'AB-'],
        canReceiveFrom: ['A-', 'B-', 'AB-', 'O-'],
        facts: [
            'Only 0.3% of Indians have AB- blood',
            'Rarest blood type in India',
            'Can receive from all negative blood types',
            'Critical for rare medical cases'
        ]
    }
};

function showBloodInfo(bloodGroup) {
    const info = bloodGroupInfo[bloodGroup];
    if (!info) return;

    document.getElementById('modalBloodGroup').textContent = info.title;

    const infoHTML = `
        <p style="font-size: 1.1rem; margin-bottom: 1.5rem;">${info.description}</p>
        
        <div style="background: rgba(255, 23, 68, 0.1); padding: 1.5rem; border-radius: 12px; margin: 1.5rem 0;">
            <h3 style="color: var(--primary-light); margin-bottom: 1rem;">Can Donate To:</h3>
            <p style="color: var(--text-secondary);">${info.canDonateTo.join(', ')}</p>
        </div>

        <div style="background: rgba(101, 31, 255, 0.1); padding: 1.5rem; border-radius: 12px; margin: 1.5rem 0;">
            <h3 style="color: var(--secondary-light); margin-bottom: 1rem;">Can Receive From:</h3>
            <p style="color: var(--text-secondary);">${info.canReceiveFrom.join(', ')}</p>
        </div>

        <h3 style="color: var(--text-primary); margin: 1.5rem 0 1rem;">Important Facts:</h3>
        <ul style="list-style-position: inside; margin-left: 0;">
            ${info.facts.map(fact => `<li style="margin: 0.75rem 0; color: var(--text-secondary);">✓ ${fact}</li>`).join('')}
        </ul>

        <div style="text-align: center; margin-top: 2rem;">
            <button class="btn btn-primary" onclick="showSection('register')">Register as ${bloodGroup} Donor</button>
        </div>
    `;

    document.getElementById('modalBloodInfo').innerHTML = infoHTML;
    document.getElementById('bloodInfoModal').style.display = 'block';
}

function closeBloodModal() {
    document.getElementById('bloodInfoModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById('bloodInfoModal');
    if (event.target === modal) {
        closeBloodModal();
    }
}

const bloodCards = document.querySelectorAll('.blood-card');
bloodCards.forEach(card => {
    card.addEventListener('click', () => {
        const bloodGroup = card.dataset.group;
        showBloodInfo(bloodGroup);
    });
});

// ==================== Scroll Animations ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.stat-card, .blood-card, .about-card, .contact-card').forEach(el => {
    observer.observe(el);
});

// ==================== Helper Functions ====================
function showDonorProfile(donor) {
    const profileHTML = `
        <section id="profile" class="form-section" style="display: block;">
            <div class="container">
                <div class="form-container">
                    <h2 class="form-title">Donor Profile</h2>
                    <p class="form-subtitle">Welcome, ${donor.name}!</p>
                    
                    <div style="background: rgba(255, 255, 255, 0.05); padding: 2rem; border-radius: 12px; margin: 2rem 0;">
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem;">
                            <div>
                                <p style="color: var(--text-muted); margin-bottom: 0.5rem;">Name</p>
                                <p style="font-weight: 600;">${donor.name}</p>
                            </div>
                            <div>
                                <p style="color: var(--text-muted); margin-bottom: 0.5rem;">Blood Group</p>
                                <p style="font-weight: 600; color: var(--primary-color);">${donor.bloodGroup}</p>
                            </div>
                            <div>
                                <p style="color: var(--text-muted); margin-bottom: 0.5rem;">Age</p>
                                <p style="font-weight: 600;">${donor.age} years</p>
                            </div>
                            <div>
                                <p style="color: var(--text-muted); margin-bottom: 0.5rem;">Gender</p>
                                <p style="font-weight: 600;">${donor.gender}</p>
                            </div>
                            <div>
                                <p style="color: var(--text-muted); margin-bottom: 0.5rem;">Email</p>
                                <p style="font-weight: 600;">${donor.email}</p>
                            </div>
                            <div>
                                <p style="color: var(--text-muted); margin-bottom: 0.5rem;">Phone</p>
                                <p style="font-weight: 600;">${donor.phone}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                        <button class="btn btn-primary" onclick="showSection('home')">Go to Home</button>
                        <button class="btn btn-secondary" onclick="logout()">Logout</button>
                    </div>
                </div>
            </div>
        </section>
    `;

    // Hide all sections and show profile
    document.querySelectorAll('section').forEach(s => s.style.display = 'none');

    // Remove existing profile if any
    const existingProfile = document.getElementById('profile');
    if (existingProfile) {
        existingProfile.remove();
    }

    // Add new profile
    document.querySelector('footer').insertAdjacentHTML('beforebegin', profileHTML);
}

function showRequestConfirmation(data) {
    const confirmationHTML = `
        <section id="confirmation" class="form-section" style="display: block;">
            <div class="container">
                <div class="form-container">
                    <h2 class="form-title">Request Submitted</h2>
                    <div style="text-align: center; padding: 2rem 0;">
                        <div style="font-size: 4rem; margin-bottom: 1rem;">✓</div>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">Your blood request has been submitted successfully!</p>
                        
                        <div style="background: rgba(255, 255, 255, 0.05); padding: 2rem; border-radius: 12px; text-align: left;">
                            <h3 style="margin-bottom: 1rem;">Request Details:</h3>
                            <p><strong>Patient:</strong> ${data.patientName}</p>
                            <p><strong>Blood Group:</strong> ${data.bloodGroupNeeded}</p>
                            <p><strong>Units:</strong> ${data.unitsRequired}</p>
                            <p><strong>Hospital:</strong> ${data.hospitalName}</p>
                            <p><strong>City:</strong> ${data.city}</p>
                            <p><strong>Status:</strong> <span style="color: #ffa726;">Pending</span></p>
                        </div>
                        
                        <button class="btn btn-primary" style="margin-top: 2rem;" onclick="showSection('home')">Back to Home</button>
                    </div>
                </div>
            </div>
        </section>
    `;

    document.querySelectorAll('section').forEach(s => s.style.display = 'none');

    const existingConfirmation = document.getElementById('confirmation');
    if (existingConfirmation) {
        existingConfirmation.remove();
    }

    document.querySelector('footer').insertAdjacentHTML('beforebegin', confirmationHTML);
}

function logout() {
    localStorage.removeItem('loggedInDonor');
    showNotification('Logged out successfully!', 'success');
    setTimeout(() => {
        showSection('home');
    }, 1500);
}

// ==================== Initialize ====================
// Check if user is logged in on page load
window.addEventListener('load', () => {
    const loggedInDonor = localStorage.getItem('loggedInDonor');
    if (loggedInDonor) {
        // Update login button to show profile
        const loginBtn = document.querySelector('.btn-login');
        if (loginBtn) {
            loginBtn.textContent = 'Profile';
            loginBtn.onclick = (e) => {
                e.preventDefault();
                showDonorProfile(JSON.parse(loggedInDonor));
            };
        }
    }

    // Handle initial hash
    handleHashNavigation();
});
