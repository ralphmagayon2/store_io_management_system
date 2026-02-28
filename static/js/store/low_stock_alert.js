// ==================== LOW STOCK ALERT PAGE ====================
// Handles: Filtering, export, restock actions

document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

// ==================== INITIALIZATION ====================
function initializePage() {
    initializeFilters();
    initializeExport();
}

// ==================== FILTERS ====================
function initializeFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const statusFilter = document.getElementById('statusFilter');

    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }

    if (statusFilter) {
        statusFilter.addEventListener('change', applyFilters);
    }
}

function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const status = document.getElementById('statusFilter').value;

    const cards = document.querySelectorAll('.product-card');
    let visibleCount = 0;

    cards.forEach(card => {
        const name = card.dataset.name.toLowerCase();
        const cardCategory = card.dataset.category;
        const cardStatus = card.dataset.status;

        let show = true;

        // Search filter
        if (searchTerm && !name.includes(searchTerm)) {
            show = false;
        }

        // Category filter
        if (category && cardCategory !== category) {
            show = false;
        }

        // Status filter
        if (status && cardStatus !== status) {
            show = false;
        }

        card.style.display = show ? '' : 'none';
        if (show) visibleCount++;
    });

    console.log(`Showing ${visibleCount} products`);
}

// ==================== EXPORT ====================
function initializeExport() {
    const exportBtn = document.getElementById('exportBtn');
    
    if (exportBtn) {
        exportBtn.addEventListener('click', exportList);
    }
}

function exportList() {
    const cards = document.querySelectorAll('.product-card');
    const visibleCards = Array.from(cards).filter(card => card.style.display !== 'none');

    if (visibleCards.length === 0) {
        showToast('No products to export', 'warning');
        return;
    }

    let csv = 'Product Name,Category,Current Stock,Reorder Point,Status\n';

    visibleCards.forEach(card => {
        const name = card.dataset.name;
        const category = card.dataset.category;
        const stock = card.querySelector('.detail-row .danger, .detail-row .warning, .detail-row .info')?.textContent || '0';
        const status = card.dataset.status.toUpperCase();

        csv += `"${name}","${category}","${stock}","10","${status}"\n`;
    });

    // Create download
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `low_stock_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    showToast('Export successful!', 'success');
}

// ==================== ACTIONS ====================
function restockProduct(id) {
    // Redirect to restock page
    window.location.href = `/inventory/${id}/restock/`;
}

function viewDetails(id) {
    // Redirect to product detail page
    window.location.href = `/inventory/${id}/`;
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

console.log('Low Stock Alert page initialized!');