// LOGIN BACKGROUND ANINMATION

document.addEventListener("DOMContentLoaded", () => {
    // Background Circle Generation
    function createBackgroundCircles() {
        const container = document.getElementById('bgContainer');

        if (!container) return; // Exit if container doesn't exist

        const numbeOfCircles = 15;
        const sizes = ['small', 'medium', 'large'];
        const position = [
            // Top left
            { x: 5, y: 15 },
            { x: 15, y: 10 },
            { x: 10, y: 20 },
            // Top right
            { x: 85, y: 8, },
            { x: 90, y: 15, },
            { x: 80, y: 5, },
            // Bottom left
            { x: 8, y: 85 },
            { x: 12, y: 90 },
            { x: 5, y: 78 },
            // Bottom right
            { x: 88, y: 82 },
            { x: 85, y: 90 },
            { x: 92, y: 88 },
            // Centralized
            { x: 45, y: 25 },
            { x: 55, y: 70 },
            { x: 30, y: 50 },
        ];

        for (let i = 0; i < numbeOfCircles; i++) {
            const circle = document.createElement('div');
            circle.className = `bg-circle ${sizes[Math.floor(Math.random() * sizes.length)]}`;
            const pos = position[i];
            circle.style.left = `${pos.x}%`;
            circle.style.top = `${pos.y}%`;
            circle.style.animationDelay = `${Math.random() * 6}s`;
            const randomRotation = Math.random() * 45;
            circle.style.transform = `rotate(${randomRotation}deg)`;
            container.appendChild(circle);
        }
    }

    // Initialize background (can be used on all pages)
    createBackgroundCircles();
});

// ==================== INPUT FOCUS/BLUR EFFECTS ====================
const inputs = document.querySelectorAll('.input');

function focusFunc() {
    let parent = this.parentNode;
    parent.classList.add('focus');
}

function blurFunc() {
    let parent = this.parentNode;
    if (this.value == '') {
        parent.classList.remove('focus');
    }
}

inputs.forEach((input) => {
    input.addEventListener('focus', focusFunc);
    input.addEventListener('blur', blurFunc);

    // Check if input has value on page load (for browser autofill)
    if (input.value !== '') {
        input.parentNode.classList.add('focus');
    }
});

// ==================== PASSWORD TOGGLE ====================
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function() {
        // Toggle password visibility
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);

        // Toggle icon
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });
}

// ==================== FORM VALIDATION ====================
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');

if (loginForm && usernameInput && passwordInput) {

    // Validation functions
    function validateUsername(username) {
        if (!username || username.trim().length === 0) {
            return "Username is required.";
        }

        if (username.trim().length < 3) {
            return "Username must be at least 3 characters.";
        }

        if (username.length > 150) {
            return "Username is too long (maximum 150 characters).";
        }

        // Django username validation (alphanumeric, @, ., +, -, _)
        const usernameRegex = /^[\w.@+-]+$/;
        if (!usernameRegex.test(username)) {
            return "Username can only contain letters, numbers, and @/./+/-/_ characters.";
        }

        return null;
    }

    function validatePassword(password) {
        if (!password || password.length === 0) {
            return "Password is required.";
        }

        if (password.length < 8) {
            return "Password must be at least 8 characters."
        }

        if (password.length > 128) {
            return "Password is too long (maxixum of 128 characters).";
        }

        // Check for whitespace
        if (/\s/.test(password)) {
            return "Password cannot contain spaces.";
        }

        return null;
    }

    // Show error function
    function showError(input, message) {
        clearError(input);

        const container = input.parentNode;
        container.classList.add('error');

        // Create error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error-message';
        errorDiv.textContent = message;

        // Insert after the input container
        container.insertAdjacentElement('afterend', errorDiv);
    }

    // Clear error function
    function clearError(input) {
        const container = input.parentNode;
        container.classList.remove('error');

        // Remove error messages if exists
        const parentContainer = container.parentNode;
        const errorMsg = parentContainer.querySelector('.field-error-message');

        if (errorMsg) {
            errorMsg.remove();
        }
    }

    // Clear errors on input
    [usernameInput, passwordInput].forEach(input => {
        input.addEventListener('input', function() {
            clearError(this);
        });
    });

    // Form submission
    loginForm.addEventListener('submit', function(e) {
        // Clear all previous errors
        [usernameInput, passwordInput].forEach(clearError);

        let hasError = false;

        // Validate username first
        const usernameError = validateUsername(usernameInput.value);
        if (usernameError) {
            e.preventDefault();
            
            showError(usernameInput, usernameError);
            usernameInput.focus();
            hasError = true;
            return false;
        }

        // Validate password
        const passwordError = validatePassword(passwordInput.value);
        if (passwordError) {
            e.preventDefault();

            showError(passwordInput, passwordError);
            passwordInput.focus();
            hasError = true;
            return false;
        }

        // If no errors, show loading state
        if (!hasError) {
            const submitBtn = loginForm.querySelector('.btn-login');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
            submitBtn.disabled = true;
        }

        return !hasError;
    });

    // ==================== ADDITIONAL FEATURES ====================

    // Prevent multile form submissions
    let isSubmitting = false;
    loginForm.addEventListener('submit', function(e) {
        if (isSubmitting) {
            e.preventDefault();
            return false;
        }
        isSubmitting = true;
    });

    // Trim username on blur
    usernameInput.addEventListener('blur', function() {
        this.value = this.value.trim();
    });

    // Prevent password paste with spaces
    passwordInput.addEventListener('paste', function(e) {
        setTimeout(() => {
            if (/\s/.test(this.value)) {
                this.value = this.value.replace(/\s/g, '');
                showError(this, 'Password cannot contain spaces. Spaces removed');
                setTimeout(() => clearError(this), 3000);
            }
        }, 0);
    });
}

// ==================== AUTO-DISMISS ALERTS ====================
setTimeout(() => {
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alerts => {
        alert.style.animation = 'slideInDown 0.3s ease reverse';
        setTimeout(() => alert.remove(), 300);
    });
}, 5000);

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', function(e) {
    // Ctrl+L to focus username
    if (e.ctrlKey && e.key === 'l') {
        e.preventDefault();
        usernameInput?.focus();
    }
});

// ==================== DEMO CREDENTIALS CLICK TO FILL ====================
const demoItems = document.querySelectorAll('.demo-item');

demoItems.forEach(item => {
    item.style.cursor = 'pointer';
    item.setAttribute('title', 'Click to auto-fill');

    item.addEventListener('click', function() {
        const demoValue = this.querySelector('.demo-value').textContent;
        const [username, password] = demoValue.split(' / ');

        if (username && password) {
            usernameInput.value = username.trim();
            passwordInput.value = password.trim();

            // Trigger focus effect
            usernameInput.parentNode.classList.add('focus');
            passwordInput.parentNode.classList.add('focus');

            // Visual feedback
            this.style.background = 'rgba(124, 58, 237, 0.1)';
            setTimeout(() => {
                this.style.background = '';
            }, 300);

            // Focus on submit button
            loginForm.querySelector('.btn-login').focus();
        }
    });
});

console.log('login page initialized successfully!');