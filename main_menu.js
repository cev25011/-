document.addEventListener('DOMContentLoaded', () => {
    const currentUser = localStorage.getItem('currentUser');

    if (!currentUser) {
        // If not logged in, redirect to login page
        window.location.href = 'index.html';
        return;
    }

    const welcomeMessage = document.getElementById('welcomeMessage');
    welcomeMessage.textContent = `Welcome, ${currentUser}`;

    // Load user stats (mock data for now, eventually from localStorage)
    const statsDisplay = document.getElementById('statsDisplay');
    // In a real app, we'd fetch these from the repository
    statsDisplay.textContent = `Gold: 100 | Level: 1`;

    // Handle Admin Button Visibility
    const btnAdmin = document.getElementById('btnAdmin');
    if (currentUser === 'admin') {
        btnAdmin.classList.remove('hidden');
    }

    // Button Event Listeners
    document.getElementById('btnGameStart').addEventListener('click', () => {
        window.location.href = 'game.html';
    });

    document.getElementById('btnShop').addEventListener('click', () => {
        window.location.href = 'shop.html';
    });

    document.getElementById('btnAdmin').addEventListener('click', () => {
        alert('Admin Panel is under construction.');
    });

    document.getElementById('btnLogout').addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    });
});
