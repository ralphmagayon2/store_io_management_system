// ==================== DAILY REPORT PAGE ====================
// Handles: Chart rendering, date selection, export

document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

// ==================== INITIALIZATION ====================
function initializePage() {
    setTodayDate();
    initializeCharts();
    initializeButtons();
}

// ==================== DATE HANDLING ====================
function setTodayDate() {
    const dateInput = document.getElementById('reportDate');
    if (dateInput) {
        const today = new Date();
        dateInput.value = formatDateInput(today);
        
        dateInput.addEventListener('change', function() {
            loadReportData(this.value);
        });
    }
}

function formatDateInput(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function loadReportData(date) {
    console.log('Loading report for:', date);
    // In real app: fetch data from backend
    // fetch(`/api/reports/daily/?date=${date}`)
    showToast('Report updated for ' + date, 'success');
}

// ==================== CHARTS ====================
let hourlyChart, paymentChart;

function initializeCharts() {
    createHourlyChart();
    createPaymentChart();
}

// Hourly Sales Chart
function createHourlyChart() {
    const ctx = document.getElementById('hourlyChart');
    if (!ctx) return;

    hourlyChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM'],
            datasets: [{
                label: 'Sales (₱)',
                data: [450, 890, 1250, 2100, 1800, 1450, 1650, 2200, 1850],
                borderColor: '#7c3aed',
                backgroundColor: 'rgba(124, 58, 237, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointRadius: 5,
                pointBackgroundColor: '#7c3aed',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    cornerRadius: 8,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return '₱' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₱' + value.toLocaleString();
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Payment Methods Chart
function createPaymentChart() {
    const ctx = document.getElementById('paymentChart');
    if (!ctx) return;

    paymentChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Cash', 'Card', 'GCash'],
            datasets: [{
                data: [60, 25, 15],
                backgroundColor: [
                    '#10b981',
                    '#7c3aed',
                    '#f59e0b'
                ],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: {
                            size: 13,
                            weight: '600'
                        },
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            return label + ': ' + value + '%';
                        }
                    }
                }
            }
        }
    });
}

// ==================== BUTTONS ====================
function initializeButtons() {
    const printBtn = document.getElementById('printBtn');
    const exportBtn = document.getElementById('exportBtn');

    if (printBtn) {
        printBtn.addEventListener('click', printReport);
    }

    if (exportBtn) {
        exportBtn.addEventListener('click', exportPDF);
    }
}

function printReport() {
    window.print();
}

function exportPDF() {
    showToast('Exporting PDF...', 'info');
    
    // In real app: generate PDF on backend
    setTimeout(() => {
        showToast('PDF exported successfully!', 'success');
        // Simulate download
        // window.location.href = '/api/reports/daily/pdf/?date=' + document.getElementById('reportDate').value;
    }, 1500);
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

console.log('Daily Report page initialized!');