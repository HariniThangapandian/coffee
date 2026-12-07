document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('adminMenuToggle');
    const sidebar = document.getElementById('adminSidebar');

    // Toggle Sidebar
    toggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    });

    // Simple Logout Alert
    document.querySelector('.admin-logout').addEventListener('click', () => {
        alert("Admin Session Ended.");
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // Sidebar Logic
    const toggle = document.getElementById('adminMenuToggle');
    const sidebar = document.getElementById('adminSidebar');
    
    toggle?.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    // Interaction for Heatmap
    const bars = document.querySelectorAll('.hour-bar');
    bars.forEach(bar => {
        bar.addEventListener('mouseover', () => {
            bar.style.filter = 'brightness(1.2)';
        });
        bar.addEventListener('mouseout', () => {
            bar.style.filter = 'brightness(1)';
        });
    });

    // Animation Refresh on Mobile
    // If the user resizes the window, we ensure the grid resets properly
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            sidebar.classList.remove('active');
        }
    });
});