// SALES RECEIPT JS
// Handles: Auto-print, keyboard shortcuts

document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

// INITIALIZATION
function initializePage() {
    checkAutoPrint();
    initializeKeyboardShortcuts();
}

// AUTO-PRINT
function checkAutoPrint() {
    // Check if URL has print parameter
    const urlParams = new URLSearchParams(window.location.search);

    if (urlParams.get('print') === 'true') {
        // Auto-print after page loads
        setTimeout(() => {
            window.print();
        }, 500);
    }
}

// KEYBOARD SHORTCUTS
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + P: Print
        if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
            e.preventDefault();
            window.print();
        }

        // Escape: Close window
        if (e.key === 'Escape') {
            window.close();
        }
    });
}

// PRINT EVENT
window.addEventListener('beforeprint', function() {
    console.log('Printing receipt...');
});

window.addEventListener('afterprint', function() {
    // Change 'Complete' to 'Dialog Closed' to avoid confusion
    console.warn('Receipt Print Dialog Interaction Ended.');

    setTimeout(() => {
        // Only ask to close if the window is a popup
        if (window.opener || window.history.length === 1) {
            if (confirm('Transaction processing finished. Close this tab?')) {
                window.close();
            }
        }
    }, 500);
});

console.log('Receipt page initialized!');