let count = 0;
const btn = document.getElementById('actionBtn');
const status = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');

btn.addEventListener('click', () => {
    count++;

    // Remove class if present to restart animation
    btn.classList.remove('click-feedback');
    
    // Force reflow to ensure animation restarts
    void btn.offsetWidth; 

    // Add class to trigger yellow flash
    btn.classList.add('click-feedback');

    // Update status
    status.textContent = `✅ Processed ${count} time${count !== 1 ? 's' : ''}`;

    // Limit reached
    if (count >= 3) {
        btn.disabled = true;
        btn.classList.add('constrained', 'disabled-signifier');
        status.textContent = '⛔ Limit reached (3 clicks max)';
        status.style.borderColor = '#dc3545';
    }
});

resetBtn.addEventListener('click', () => {
    count = 0;
    btn.disabled = false;
    btn.classList.remove('constrained', 'disabled-signifier', 'click-feedback');
    status.textContent = 'Status will appear here';
    status.style.borderColor = '#28a745';
});