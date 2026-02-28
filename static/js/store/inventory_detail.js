// ==================== INVENTORY DETAIL PAGE ====================
// Handles: Edit, Delete, Restock actions

document.addEventListener('DOMContentLoaded', function() {
    initializeButtons();
});

// ==================== INITIALIZE BUTTONS ====================
function initializeButtons() {
    const editBtn = document.getElementById('editBtn');
    const deleteBtn = document.getElementById('deleteBtn');
    const restockBtn = document.getElementById('restockBtn');

    if (editBtn) {
        editBtn.addEventListener('click', handleEdit);
    }

    if (deleteBtn) {
        deleteBtn.addEventListener('click', handleDelete);
    }

    if (restockBtn) {
        restockBtn.addEventListener('click', handleRestock);
    }
}

// ==================== HANDLE EDIT ====================
function handleEdit() {
    // Get product ID from URL or data attribute
    const productId = getProductIdFromUrl();
    
    // Redirect to edit page
    window.location.href = `/inventory/${productId}/edit/`;
}

// ==================== HANDLE DELETE ====================
function handleDelete() {
    // Show confirmation dialog
    if (confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
        const productId = getProductIdFromUrl();
        const deleteBtn = document.getElementById('deleteBtn');
        
        // Disable button and show loading
        deleteBtn.disabled = true;
        deleteBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Deleting...';
        
        // Send delete request
        // In real implementation, use AJAX:
        // fetch(`/inventory/${productId}/delete/`, {
        //     method: 'POST',
        //     headers: {
        //         'X-CSRFToken': getCookie('csrftoken')
        //     }
        // })
        // .then(response => response.json())
        // .then(data => {
        //     if (data.success) {
        //         showToast('Product deleted successfully', 'success');
        //         setTimeout(() => {
        //             window.location.href = '/inventory/';
        //         }, 1500);
        //     }
        // });
        
        // For demo: simulate deletion
        setTimeout(() => {
            showToast('Product deleted successfully', 'success');
            setTimeout(() => {
                window.location.href = '/inventory/';
            }, 1500);
        }, 1000);
    }
}

// ==================== HANDLE RESTOCK ====================
function handleRestock() {
    const productId = getProductIdFromUrl();
    
    // Redirect to restock page or show modal
    window.location.href = `/inventory/${productId}/restock/`;
}

// ==================== HELPER FUNCTIONS ====================

// Get product ID from URL
function getProductIdFromUrl() {
    const pathParts = window.location.pathname.split('/');
    // Assuming URL pattern: /inventory/<id>/
    const idIndex = pathParts.indexOf('inventory') + 1;
    return pathParts[idIndex];
}

// Show toast notification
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

// Get CSRF token
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

// Add animation styles (only if not already added)
if (!document.getElementById('pos-animations')) {
    const animationStyles = document.createElement('style');
    animationStyles.id = 'pos-animations';
    animationStyles.textContent = `
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        @keyframes slideOutRight {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
    `;
    document.head.appendChild(animationStyles);
}

console.log('Inventory Detail page initialized!');