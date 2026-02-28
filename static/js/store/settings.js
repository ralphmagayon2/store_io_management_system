// SETTINGS JS
// Handles: Tab navigation, settings updates

document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

// INITIALIZATION
function initializePage() {
    initializeTabNavigation();
}

// TAB NAVIGATION
function initializeTabNavigation() {
    const navItems = document.querySelectorAll('.tab-nav-btn');
    const tabs = document.querySelectorAll('.settings-tab');

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const tabId = this.dataset.tab;

            // Remove active class from all
            navItems.forEach(nav => nav.classList.remove('active'));
            tabs.forEach(tab => tab.classList.remove('active'));

            // Add active class to clicked
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// ACCOUNT SETTINGS
function saveAccountSettings() {
    const firstName = document.querySelector('#account input[type="text"]:nth-of-type(1)').value;
    const lastName = document.querySelector('#account input[type="text"]:nth-of-type(2)').value;
    const email = document.querySelector('#account input[type="email"]').value;

    if (!firstName || !lastName || !email) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    showToast('Saving account setttings.', 'info');

    // In real app, send to server:
    // fetch ('/api/settings/account/', {
    //     method: 'POST',
    //     body: JSON.stringify({ firstName, lastName, email })
    // })

    setTimeout(() => {
        showToast('Account settings saved successfully!', 'success');
    }, 1000);
}

function deleteAccount() {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone')) {
        if (confirm('This will permanently delete all your data. Are you absolutely sure?')) {
            showToast('Deleting account...', 'warning');

            // In real app:
            // fetch('/api/settings/delete-account/', {method: 'DELETE' })

            setTimeout(() => {
                showToast('Account deleted', success);
                // Redirect to login
                // window.location.href = '/accounts/;
            }, 2000);
        }
    }
}

// SECURITY SETTINGS
function changePassword() {
    const currentPassword = document.querySelector('#security input[placeholder*="current"]').value;
    const newPassword = document.querySelector('#security input[placeholder*="new password"]').value;
    const confirmPassword = document.querySelector('#security input[placeholder*="Confirm]"').value;

    // Validate
    if (!currentPassword || !newPassword || !confirmPassword) {
        showToast('Please fill in all password fields', 'error');
        return;
    }

    if (newPassword.length < 8) {
        showToast('New Password must be at least 8 characters', 'error');
        return;
    }

    if (newPassword !== confirmPassword) {
        showToast('New passwords do not match', 'error');
        return;
    }

    showToast('Updating password...', 'info');

    // In real app:
    // fetch('/api/settings/change-password/', {
    //     method: 'POST',
    //     body: JSON.stringify({ currentPassword, newPassword })
    // })

    setTimeout(() => {
        showToast('Password updated successfully!', 'success');

        // Clear inputs
        document.querySelectorAll('#security input[type="password"]').forEach(input => {
            input.value = '';
        });
    }, 1000);
}

// TOGGLE HANDLING
document.querySelectorAll('.toggle-switch input').forEach(toggle => {
    toggle.addEventListener('change', function() {
        const setting = this.closest('.toggle-option').querySelector('strong').textContent;
        const enabled = this.checked;

        showToast(`${setting} ${enabled ? 'enabled' : 'disabled'}`, 'success');

        // In real app:
        // fetch('/api/settings/toggle/', {
        //     method: 'POST',
        //     body: JSON.stringify({ setting, enabled })
        // })
    });
});

// PREFERENCES
function savePreferences() {
    const theme = document.querySelector('#preferences select:nth-of-type(1)').value;
    const language = document.querySelector('#preferences select:nth-of-type(2)').value;
    const currency = document.querySelector('#preferences select:nth-of-type(3)').value;

    showToast('Saving preferences...', 'info');

    // In real app:
    // fetch('/api/settings/preferences/', {
    //     method: 'POST',
    //     body: JSON.stringify({ theme, language, currency })
    // })

    setTimeout(() => {
        showToast('Preferences saved successfully!', 'success');
    }, 1000);
}

// TOAST NOTIFICATIONS
function showToast(message, type = 'info') {
    let toastContainer = document.getElementById('toastContainer');

    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toastContainer';
        toastContainer.style.cssText = `
            position: fixed:
            top: 90px;
            right: 20px;
            z-index: 10000;
        `;
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.style.cssText = `
        background: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        margin-bottom: 0.5rem;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        min-width: 250px;
        animation: slideInRight 0.3s ease;
        border-left: 4px solid;
    `;

    let icon, borderColor;
    switch(type) {
        case 'success':
            icon = 'check-circle';
            borderColor = '#10b981';
            break;
        case 'error':
            icon = 'exclamation-circle';
            borderColor = '#ef4444';
            break;
        case 'warning':
            icon = 'exclamation-triangle';
            borderColor = '#f59e0b';
            break;
        default:
            icon = 'info-circle';
            borderColor = '#3b82f6';
    }

    toast.style.borderLeftColor = borderColor;
    toast.innerHTML = `
        <i class="fas fa-${icon}" style="color: ${borderColor}; font-size: 1.25rem;"></i>
        <span style="color: #1f2937; font-weight: 500;">${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

console.log('Settings page initialized!');