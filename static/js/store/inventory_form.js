// ==================== INVENTORY FORM PAGE ====================
// Handles: Form validation, image upload, focus effects

document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

// ==================== INITIALIZATION ====================
function initializePage() {
    initializeInputEffects();
    initializeImageUpload();
    initializeValidation();
}

// ==================== INPUT FOCUS/BLUR EFFECTS ====================
function initializeInputEffects() {
    const inputs = document.querySelectorAll(".input");

    inputs.forEach((input) => {
        // Focus effect
        input.addEventListener("focus", function() {
            this.parentNode.classList.add("focus");
        });

        // Blur effect
        input.addEventListener("blur", function() {
            if (this.value == "") {
                this.parentNode.classList.remove("focus");
            }
        });

        // Check if input has value on load (for edit mode)
        if (input.value !== "") {
            input.parentNode.classList.add("focus");
        }
    });
}

// ==================== IMAGE UPLOAD ====================
function initializeImageUpload() {
    const uploadArea = document.getElementById('uploadArea');
    const imageInput = document.getElementById('image');
    const imagePreview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    const removeImageBtn = document.getElementById('removeImage');

    if (!uploadArea || !imageInput) return;

    // Click to upload
    uploadArea.addEventListener('click', () => {
        imageInput.click();
    });

    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--primary-color)';
        uploadArea.style.background = 'rgba(124, 58, 237, 0.05)';
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = '';
        uploadArea.style.background = '';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '';
        uploadArea.style.background = '';

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleImageFile(files[0]);
        }
    });

    // File input change
    imageInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleImageFile(e.target.files[0]);
        }
    });

    // Remove image
    if (removeImageBtn) {
        removeImageBtn.addEventListener('click', () => {
            imageInput.value = '';
            imagePreview.style.display = 'none';
            uploadArea.style.display = 'block';
        });
    }

    function handleImageFile(file) {
        // Validate file type
        if (!file.type.startsWith('image/')) {
            showToast('Please select an image file', 'error');
            return;
        }

        // Validate file size (5MB)
        if (file.size > 5 * 1024 * 1024) {
            showToast('Image size must be less than 5MB', 'error');
            return;
        }

        // Preview image
        const reader = new FileReader();
        reader.onload = (e) => {
            previewImg.src = e.target.result;
            imagePreview.style.display = 'block';
            uploadArea.style.display = 'none';
        };
        reader.readAsDataURL(file);
    }
}

// ==================== FORM VALIDATION ====================
function initializeValidation() {
    const form = document.getElementById('productForm');
    const submitBtn = document.getElementById('submitBtn');

    if (!form) return;

    // Prevent default submit, validate first
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear all previous errors
        clearAllErrors();

        // Validate all fields
        if (validateForm()) {
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';

            // Submit form (in real app, this would send to backend)
            setTimeout(() => {
                showToast('Product saved successfully!', 'success');
                setTimeout(() => {
                    window.location.href = '/inventory/';
                }, 1500);
            }, 1000);

            // For real submission:
            // form.submit();
        }
    });
}

function validateForm() {
    let isValid = true;

    // Get all inputs
    const name = document.getElementById('name');
    const price = document.getElementById('price');
    const stock = document.getElementById('stock');
    const category = document.getElementById('category');

    // Validate product name
    if (!name.value.trim()) {
        showError(name, 'Product name is required');
        if (isValid) name.focus();
        isValid = false;
    } else if (name.value.trim().length < 3) {
        showError(name, 'Product name must be at least 3 characters');
        if (isValid) name.focus();
        isValid = false;
    }

    // Validate price
    if (!price.value) {
        showError(price, 'Price is required');
        if (isValid) price.focus();
        isValid = false;
    } else if (parseFloat(price.value) <= 0) {
        showError(price, 'Price must be greater than 0');
        if (isValid) price.focus();
        isValid = false;
    }

    // Validate stock
    if (!stock.value) {
        showError(stock, 'Stock quantity is required');
        if (isValid) stock.focus();
        isValid = false;
    } else if (parseInt(stock.value) < 0) {
        showError(stock, 'Stock cannot be negative');
        if (isValid) stock.focus();
        isValid = false;
    }

    // Validate category
    if (!category.value) {
        showError(category, 'Please select a category');
        if (isValid) category.focus();
        isValid = false;
    }

    return isValid;
}

function showError(input, message) {
    const container = input.parentNode;
    container.classList.add('error');

    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error-message';
    errorDiv.textContent = message;

    container.insertAdjacentElement('afterend', errorDiv);
}

function clearError(input) {
    const container = input.parentNode;
    container.classList.remove('error');

    const parentContainer = container.parentNode;
    const errorMsg = parentContainer.querySelector('.field-error-message');
    if (errorMsg) {
        errorMsg.remove();
    }
}

function clearAllErrors() {
    document.querySelectorAll('.input-container').forEach(container => {
        container.classList.remove('error');
    });
    document.querySelectorAll('.field-error-message').forEach(msg => {
        msg.remove();
    });
}

// Clear errors when user starts typing
document.querySelectorAll('.input').forEach(input => {
    input.addEventListener('input', function() {
        clearError(this);
    });
});

// ==================== AUTO-GENERATE SKU ====================
const nameInput = document.getElementById('name');
const skuInput = document.getElementById('sku');

if (nameInput && skuInput) {
    nameInput.addEventListener('blur', function() {
        // Only auto-generate if SKU is empty
        if (!skuInput.value && this.value) {
            const sku = generateSKU(this.value);
            skuInput.value = sku;
            skuInput.parentNode.classList.add('focus');
        }
    });
}

function generateSKU(productName) {
    // Generate SKU from product name
    const prefix = productName.substring(0, 3).toUpperCase().replace(/[^A-Z]/g, '');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${prefix}-${random}`;
}

// ==================== TOAST NOTIFICATIONS ====================
function showToast(message, type = 'info') {
    let toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toastContainer';
        toastContainer.style.cssText = `
            position: fixed;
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

console.log('Inventory Form page initialized!');