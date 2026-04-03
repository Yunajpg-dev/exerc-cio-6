const storageKey = 'apresentacao-theme';

function getSystemPreference() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getCurrentTheme() {
  const saved = localStorage.getItem(storageKey);
  return saved === 'light' || saved === 'dark' ? saved : getSystemPreference();
}

function updateThemeButtons(theme) {
  const isLight = theme === 'light';
  const buttons = document.querySelectorAll('#toggleTheme, #theme-toggle');

  buttons.forEach((button) => {
    button.textContent = isLight ? 'Modo escuro' : 'Modo claro';
    button.setAttribute(
      'aria-label',
      isLight ? 'Ativar modo escuro' : 'Ativar modo claro'
    );
    button.setAttribute(
      'title',
      isLight ? 'Ativar modo escuro' : 'Ativar modo claro'
    );
  });
}

function applyTheme(theme) {
  document.body.classList.toggle('dark-theme', theme === 'dark');
  localStorage.setItem(storageKey, theme);
  updateThemeButtons(theme);
}

function toggleTheme() {
  const currentTheme = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
}

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(getCurrentTheme());

  const buttons = document.querySelectorAll('#toggleTheme, #theme-toggle');
  buttons.forEach((button) => {
    button.addEventListener('click', toggleTheme);
  });
});
