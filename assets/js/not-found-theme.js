try {
  const theme = localStorage.getItem('portfolio-theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  document.body.classList.toggle('light-theme', theme === 'light');
} catch {
  // Falls back to the dark theme.
}
