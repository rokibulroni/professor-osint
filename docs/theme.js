document.getElementById('themeToggleBtn').addEventListener('click', () => {
    const light = document.documentElement.classList.toggle('light-mode');
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) { /* storage blocked */ }
});
