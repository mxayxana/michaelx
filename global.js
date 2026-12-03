// global.js - Runs on EVERY page
document.addEventListener('DOMContentLoaded', function() {
    // 🎯 1. Stop transitions from firing on page load (The Preload Trick)
    document.body.classList.add('preload');
    setTimeout(() => {
        document.body.classList.remove('preload');
    }, 100);

    // 2. Load the saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode-active');
    }
});