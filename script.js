document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const prefersDarkMatch = window.matchMedia('(prefers-color-scheme: dark)');

    function applyTheme(theme) {
        if (theme === 'dark') {
            body.classList.add('dark-mode');
            body.classList.remove('light-mode');
            themeToggle.setAttribute('aria-pressed', 'true');
        } else {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            themeToggle.setAttribute('aria-pressed', 'false');
        }
    }

    function saveTheme(theme) {
        localStorage.setItem('theme', theme);
    }

    function getSavedTheme() {
        return localStorage.getItem('theme');
    }

    // Use saved theme if available, otherwise fall back to system preference
    const savedTheme = getSavedTheme();
    const preferredTheme = savedTheme || (prefersDarkMatch.matches ? 'dark' : 'light');
    applyTheme(preferredTheme);

    // If no saved preference, update automatically when system theme changes
    if (!savedTheme && prefersDarkMatch.addEventListener) {
        prefersDarkMatch.addEventListener('change', (event) => {
            applyTheme(event.matches ? 'dark' : 'light');
        });
    } else if (!savedTheme && prefersDarkMatch.addListener) {
        prefersDarkMatch.addListener((event) => {
            applyTheme(event.matches ? 'dark' : 'light');
        });
    }

    themeToggle.addEventListener('click', () => {
        const nextTheme = body.classList.contains('dark-mode') ? 'light' : 'dark';
        applyTheme(nextTheme);
        saveTheme(nextTheme);
    });
});
