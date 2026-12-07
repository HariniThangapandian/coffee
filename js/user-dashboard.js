document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');

    // Toggle Sidebar on Mobile
    menuToggle.addEventListener('click', (e) => {
        sidebar.classList.toggle('active');
        e.stopPropagation();
    });

    // Close sidebar when clicking on the main content area (Mobile only)
    document.addEventListener('click', (e) => {
        if (!sidebar.contains(e.target) && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
        }
    });

    // Logout logic
    const logoutBtn = document.querySelector('.logout-btn');
    logoutBtn.addEventListener('click', () => {
        if(confirm("Are you sure you want to logout?")) {
            alert("Logging out...");
            // window.location.href = 'login.html';
        }
    });
});

// Sidebar toggle logic remains the same
document.getElementById('menuToggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('active');
});

// Optional: Add a 'Copy' function for the referral code
const referralInput = document.querySelector('.referral-input');
if(referralInput) {
    referralInput.addEventListener('click', () => {
        referralInput.select();
        document.execCommand('copy');
        alert("Referral code copied to clipboard!");
    });
}