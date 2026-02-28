// ==================== SALES LIST PAGE ====================
// Handles: Filtering, sorting, exporting sales data

document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

// ==================== INITIALIZATION ====================
function initializePage() {
    initializeFilters();
    initializeSort();
    initializeExport();
    setDefaultDates();
}

// ==================== FILTERS ====================
function initializeFilters() {
    const resetBtn = document.getElementById('resetFilters');
    const dateFrom = document.getElementById('dateFrom');
    const dateTo = document.getElementById('dateTo');
    const searchInput = document.getElementById('searchInput');
    const statusFilter = document.getElementById('statusFilter');

    if (resetBtn) {
        resetBtn.addEventListener('click', resetFilters);
    }

    // Real-time filtering
    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }

    if (dateFrom) {
        dateFrom.addEventListener('change', applyFilters);
    }

    if (dateTo) {
        dateTo.addEventListener('change', applyFilters);
    }

    if (statusFilter) {
        statusFilter.addEventListener('change', applyFilters);
    }
}

// Set default date range (last 30 days)
function setDefaultDates() {
    const dateTo = document.getElementById('dateTo');
    const dateFrom = document.getElementById('dateFrom');

    if (dateTo && dateFrom) {
        const today = new Date();
        const thirtyDaysAgo = new Date(today);
        thirtyDaysAgo.setDate(today.getDate() - 30);

        dateTo.value = formatDateInput(today);
        dateFrom.value = formatDateInput(thirtyDaysAgo);
    }
}

function formatDateInput(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Reset all filters
function resetFilters() {
    document.getElementById('dateFrom').value = '';
    document.getElementById('dateTo').value = '';
    document.getElementById('searchInput').value = '';
    document.getElementById('statusFilter').value = '';
    
    setDefaultDates();
    applyFilters();
    showToast('Filters reset', 'info');
}

// Apply filters to table
function applyFilters() {
    const dateFrom = document.getElementById('dateFrom').value;
    const dateTo = document.getElementById('dateTo').value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const status = document.getElementById('statusFilter').value;

    const rows = document.querySelectorAll('#salesTableBody tr');
    let visibleCount = 0;

    rows.forEach(row => {
        const rowDate = row.dataset.date;
        const rowId = row.cells[0].textContent.toLowerCase();
        const rowCustomer = row.cells[2].textContent.toLowerCase();
        const rowStatus = row.dataset.status;

        let show = true;

        // Date filter
        if (dateFrom && rowDate < dateFrom) show = false;
        if (dateTo && rowDate > dateTo) show = false;

        // Search filter
        if (searchTerm && !rowId.includes(searchTerm) && !rowCustomer.includes(searchTerm)) {
            show = false;
        }

        // Status filter
        if (status && rowStatus !== status) show = false;

        row.style.display = show ? '' : 'none';
        if (show) visibleCount++;
    });

    // Update visible count
    console.log(`Showing ${visibleCount} transactions`);
}

// ==================== SORTING ====================
function initializeSort() {
    const sortSelect = document.getElementById('sortBy');
    
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortTable(this.value);
        });
    }
}

function sortTable(sortBy) {
    const tbody = document.getElementById('salesTableBody');
    const rows = Array.from(tbody.querySelectorAll('tr'));

    rows.sort((a, b) => {
        switch(sortBy) {
            case 'date-desc':
                return b.dataset.date.localeCompare(a.dataset.date);
            case 'date-asc':
                return a.dataset.date.localeCompare(b.dataset.date);
            case 'amount-desc':
                return parseFloat(b.dataset.amount) - parseFloat(a.dataset.amount);
            case 'amount-asc':
                return parseFloat(a.dataset.amount) - parseFloat(b.dataset.amount);
            default:
                return 0;
        }
    });

    // Re-append sorted rows
    rows.forEach(row => tbody.appendChild(row));
    
    showToast('Table sorted', 'success');
}

// ==================== EXPORT ====================
function initializeExport() {
    const exportBtn = document.getElementById('exportBtn');
    
    if (exportBtn) {
        exportBtn.addEventListener('click', exportToCSV);
    }
}

function exportToCSV() {
    const rows = document.querySelectorAll('#salesTableBody tr');
    const visibleRows = Array.from(rows).filter(row => row.style.display !== 'none');

    if (visibleRows.length === 0) {
        showToast('No data to export', 'warning');
        return;
    }

    let csv = 'Transaction ID,Date,Time,Customer,Items,Amount,Status\n';

    visibleRows.forEach(row => {
        const cells = row.querySelectorAll('td');
        const id = cells[0].textContent.trim();
        const dateText = cells[1].querySelector('div').textContent.trim();
        const timeText = cells[1].querySelector('small').textContent.trim();
        const customer = cells[2].textContent.trim();
        const items = cells[3].textContent.trim();
        const amount = cells[4].textContent.trim();
        const status = cells[5].textContent.trim();

        csv += `"${id}","${dateText}","${timeText}","${customer}","${items}","${amount}","${status}"\n`;
    });

    // Create download
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sales_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    showToast('Export successful!', 'success');
}

// ==================== ACTION BUTTONS ====================
function viewReceipt(id) {
    // Redirect to receipt page
    window.location.href = `/sales/${id}/receipt/`;
}

function printReceipt(id) {
    // Open print dialog for receipt
    window.open(`/sales/${id}/receipt/?print=true`, '_blank');
}

function refundSale(id) {
    if (confirm('Are you sure you want to refund this sale?')) {
        // Send refund request
        console.log(`Refunding sale ${id}`);
        showToast('Refund processed', 'success');
        
        // Update status badge
        const row = document.querySelector(`tr[data-id="${id}"]`);
        if (row) {
            row.dataset.status = 'refunded';
            const badge = row.querySelector('.status-badge');
            badge.className = 'status-badge refunded';
            badge.innerHTML = '<i class="fas fa-undo"></i> Refunded';
        }
    }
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

console.log('Sales List page initialized!');