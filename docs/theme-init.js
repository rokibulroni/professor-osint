try {
    if (localStorage.getItem('theme') === 'light' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: light)').matches)) {
        document.documentElement.classList.add('light-mode');
    }
} catch (e) { /* storage blocked */ }
