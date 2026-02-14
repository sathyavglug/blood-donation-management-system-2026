// Particles Configuration
particlesJS('particles-js', {
    particles: {
        number: { value: 60, density: { enable: true, value_area: 800 } },
        color: { value: ['#ff1744', '#651fff', '#2979ff'] },
        shape: { type: 'circle' },
        opacity: { value: 0.4, random: true, anim: { enable: true, speed: 1, opacity_min: 0.1 } },
        size: { value: 3, random: true },
        line_linked: { enable: true, distance: 150, color: '#ffffff', opacity: 0.2, width: 1 },
        move: { enable: true, speed: 2, direction: 'none', random: false, straight: false, out_mode: 'out' }
    },
    interactivity: {
        detect_on: 'canvas',
        events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' } },
        modes: { grab: { distance: 140, line_linked: { opacity: 0.5 } }, push: { particles_nb: 4 } }
    },
    retina_detect: true
});

// ==================== Admin Authentication ====================
const ADMIN_USERNAME = 'sathya';
const ADMIN_PASSWORD = 'sathya_143';

// Check admin login on page load  
document.addEventListener('DOMContentLoaded', () => {
    const isAdminLoggedIn = sessionStorage.getItem('adminLoggedIn') === 'true';

    if (isAdminLoggedIn) {
        showDashboard();
    } else {
        showLoginScreen();
    }

    setupAdminLogin();
});

function showLoginScreen() {
    document.getElementById('adminLoginScreen').style.display = 'block';
    document.getElementById('adminDashboard').style.display = 'none';
    document.getElementById('logoutBtn').style.display = 'none';
}

function showDashboard() {
    document.getElementById('adminLoginScreen').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'block';
    document.getElementById('logoutBtn').style.display = 'block';

    loadStatistics();
    loadDonors();
    loadRequests();
    loadMessages();
    setupFilters();
}

function setupAdminLogin() {
    const loginForm = document.getElementById('adminLoginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const username = document.getElementById('adminUsername').value;
            const password = document.getElementById('adminPassword').value;

            if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
                sessionStorage.setItem('adminLoggedIn', 'true');
                showNotification('Login successful! Welcome Admin', 'success');

                setTimeout(() => {
                    showDashboard();
                }, 1000);
            } else {
                showNotification('Invalid credentials! Please try again.', 'error');
            }
        });
    }
}

function logoutAdmin() {
    sessionStorage.removeItem('adminLoggedIn');
    showNotification('Logged out successfully!', 'success');
    setTimeout(() => {
        showLoginScreen();
    }, 1000);
}

// ==================== Load Statistics ====================
function loadStatistics() {
    const donors = JSON.parse(localStorage.getItem('donors') || '[]');
    const requests = JSON.parse(localStorage.getItem('bloodRequests') || '[]');
    const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');

    document.getElementById('totalDonors').textContent = donors.length;
    document.getElementById('totalRequests').textContent = requests.length;
    document.getElementById('pendingRequests').textContent = requests.filter(r => r.status === 'Pending').length;
    document.getElementById('totalMessages').textContent = messages.length;
}

// Load Donors Table
function loadDonors(searchTerm = '', bloodGroupFilter = '') {
    const donors = JSON.parse(localStorage.getItem('donors') || '[]');
    const tableBody = document.getElementById('donorsTableBody');

    // Filter donors
    let filteredDonors = donors;

    if (searchTerm) {
        filteredDonors = filteredDonors.filter(donor =>
            (donor.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (donor.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (donor.phone || '').includes(searchTerm)
        );
    }

    if (bloodGroupFilter) {
        filteredDonors = filteredDonors.filter(donor => donor.bloodGroup === bloodGroupFilter);
    }

    if (filteredDonors.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="9">
                    <div class="empty-state">
                        <div class="empty-state-icon">📭</div>
                        <p>No donors found</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = filteredDonors.map((donor, index) => `
        <tr>
            <td>${index + 1}</td>
            <td><strong>${donor.name}</strong></td>
            <td><span class="blood-group-badge">${donor.bloodGroup}</span></td>
            <td>${donor.age}</td>
            <td>${donor.gender}</td>
            <td>${donor.phone}</td>
            <td>${donor.email}</td>
            <td>${donor.address || 'N/A'}</td>
            <td>${donor.lastDonationDate ? new Date(donor.lastDonationDate).toLocaleDateString() : 'Never'}</td>
        </tr>
    `).join('');
}

// Load Blood Requests Table
function loadRequests(searchTerm = '', statusFilter = '', bloodGroupFilter = '') {
    const requests = JSON.parse(localStorage.getItem('bloodRequests') || '[]');
    const tableBody = document.getElementById('requestsTableBody');

    // Filter requests
    let filteredRequests = requests;

    if (searchTerm) {
        filteredRequests = filteredRequests.filter(request =>
            request.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            request.hospitalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            request.city.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    if (statusFilter) {
        filteredRequests = filteredRequests.filter(request => request.status === statusFilter);
    }

    if (bloodGroupFilter) {
        filteredRequests = filteredRequests.filter(request => request.bloodGroupNeeded === bloodGroupFilter);
    }

    if (filteredRequests.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="10">
                    <div class="empty-state">
                        <div class="empty-state-icon">📭</div>
                        <p>No blood requests found</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = filteredRequests.map((request, index) => {
        const statusClass = request.status === 'Pending' ? 'badge-pending' :
            request.status === 'Approved' ? 'badge-approved' : 'badge-rejected';

        return `
            <tr>
                <td>${index + 1}</td>
                <td><strong>${request.patientName}</strong></td>
                <td><span class="blood-group-badge">${request.bloodGroupNeeded}</span></td>
                <td>${request.unitsRequired}</td>
                <td>${request.hospitalName}</td>
                <td>${request.city}</td>
                <td>${request.contactNumber}</td>
                <td>${request.requestDate ? new Date(request.requestDate).toLocaleDateString() : 'N/A'}</td>
                <td><span class="badge ${statusClass}">${request.status}</span></td>
                <td>
                    <div class="action-buttons">
                        ${request.status === 'Pending' ? `
                            <button class="btn btn-primary btn-small" onclick="updateRequestStatus(${request.id}, 'Approved')">Approve</button>
                            <button class="btn btn-secondary btn-small" onclick="updateRequestStatus(${request.id}, 'Rejected')">Reject</button>
                        ` : `<span style="color: var(--text-muted);">No action</span>`}
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// Load Contact Messages Table
function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    const tableBody = document.getElementById('messagesTableBody');

    if (messages.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="5">
                    <div class="empty-state">
                        <div class="empty-state-icon">📭</div>
                        <p>No contact messages found</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = messages.map((message, index) => `
        <tr>
            <td>${index + 1}</td>
            <td><strong>${message.name}</strong></td>
            <td>${message.email}</td>
            <td>${message.message}</td>
            <td>${new Date(message.date).toLocaleString()}</td>
        </tr>
    `).join('');
}

// Update Request Status
function updateRequestStatus(requestId, newStatus) {
    const requests = JSON.parse(localStorage.getItem('bloodRequests') || '[]');
    const requestIndex = requests.findIndex(r => r.id === requestId);

    if (requestIndex !== -1) {
        requests[requestIndex].status = newStatus;
        localStorage.setItem('bloodRequests', JSON.stringify(requests));

        showNotification(`Request ${newStatus.toLowerCase()} successfully!`, 'success');

        loadStatistics();
        loadRequests();
    }
}

// Setup Filters
function setupFilters() {
    // Donor search
    document.getElementById('donorSearch').addEventListener('input', (e) => {
        const searchTerm = e.target.value;
        const bloodGroupFilter = document.getElementById('bloodGroupFilter').value;
        loadDonors(searchTerm, bloodGroupFilter);
    });

    // Blood group filter
    document.getElementById('bloodGroupFilter').addEventListener('change', (e) => {
        const searchTerm = document.getElementById('donorSearch').value;
        const bloodGroupFilter = e.target.value;
        loadDonors(searchTerm, bloodGroupFilter);
    });

    // Request search
    document.getElementById('requestSearch').addEventListener('input', (e) => {
        const searchTerm = e.target.value;
        const statusFilter = document.getElementById('statusFilter').value;
        loadRequests(searchTerm, statusFilter);
    });

    // Status filter
    document.getElementById('statusFilter').addEventListener('change', (e) => {
        const searchTerm = document.getElementById('requestSearch').value;
        const statusFilter = e.target.value;
        const bloodGroupFilter = document.getElementById('requestBloodGroupFilter').value;
        loadRequests(searchTerm, statusFilter, bloodGroupFilter);
    });

    // Request Blood group filter
    document.getElementById('requestBloodGroupFilter').addEventListener('change', (e) => {
        const searchTerm = document.getElementById('requestSearch').value;
        const statusFilter = document.getElementById('statusFilter').value;
        const bloodGroupFilter = e.target.value;
        loadRequests(searchTerm, statusFilter, bloodGroupFilter);
    });
}

// Export Functions
function exportDonors() {
    const donors = JSON.parse(localStorage.getItem('donors') || '[]');

    if (donors.length === 0) {
        showNotification('No donors to export!', 'error');
        return;
    }

    const headers = ['Name', 'Blood Group', 'Age', 'Gender', 'Phone', 'Email', 'Address', 'Last Donation Date'];
    const csvContent = [
        headers.join(','),
        ...donors.map(donor => [
            `"${donor.name}"`,
            donor.bloodGroup,
            donor.age,
            donor.gender,
            donor.phone,
            donor.email,
            `"${donor.address || 'N/A'}"`,
            donor.lastDonationDate ? new Date(donor.lastDonationDate).toLocaleDateString() : 'Never'
        ].join(','))
    ].join('\n');

    downloadCSV(csvContent, 'donors.csv');
    showNotification('Donors exported successfully!', 'success');
}

function exportRequests() {
    const requests = JSON.parse(localStorage.getItem('bloodRequests') || '[]');

    if (requests.length === 0) {
        showNotification('No requests to export!', 'error');
        return;
    }

    const headers = ['Patient Name', 'Blood Group', 'Units Required', 'Hospital', 'City', 'Contact', 'Status', 'Date'];
    const csvContent = [
        headers.join(','),
        ...requests.map(request => [
            `"${request.patientName}"`,
            request.bloodGroupNeeded,
            request.unitsRequired,
            `"${request.hospitalName}"`,
            `"${request.city}"`,
            request.contactNumber,
            request.status,
            request.requestDate ? new Date(request.requestDate).toLocaleDateString() : 'N/A'
        ].join(','))
    ].join('\n');

    downloadCSV(csvContent, 'blood_requests.csv');
    showNotification('Requests exported successfully!', 'success');
}

function exportMessages() {
    const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');

    if (messages.length === 0) {
        showNotification('No messages to export!', 'error');
        return;
    }

    const headers = ['Name', 'Email', 'Message', 'Date'];
    const csvContent = [
        headers.join(','),
        ...messages.map(message => [
            message.name,
            message.email,
            `"${message.message}"`,
            new Date(message.date).toLocaleString()
        ].join(','))
    ].join('\n');

    downloadCSV(csvContent, 'contact_messages.csv');
    showNotification('Messages exported successfully!', 'success');
}

function downloadCSV(content, filename) {
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Notification System
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;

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
        .notification-content { display: flex; align-items: center; gap: 0.75rem; }
        .notification-icon {
            width: 24px; height: 24px; border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
            font-weight: bold; font-size: 1rem;
        }
        .notification-success { border-left: 4px solid #00e676; }
        .notification-success .notification-icon { background: #00e676; color: #000; }
        .notification-error { border-left: 4px solid #ff1744; }
        .notification-error .notification-icon { background: #ff1744; color: #fff; }
        .notification-message { color: #fff; font-weight: 500; }
        @keyframes slideIn {
            from { transform: translateX(400px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;

    if (!document.querySelector('#notification-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'notification-styles';
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}
