// Minimal script: set year and handle mobile nav toggle
document.addEventListener('DOMContentLoaded', function(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  const nav = document.getElementById('site-nav');
  const btn = document.querySelector('.nav-toggle');
  if(btn && nav){
    btn.addEventListener('click', function(){
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('show');
    });
  }

  // Theme toggle with default dark mode
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');

  function applyTheme(theme){
    root.setAttribute('data-theme', theme);
    if(toggle){
      const isDark = theme === 'dark';
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';

      let icon = toggle.querySelector('img');
      if(!icon){
        icon = document.createElement('img');
        icon.setAttribute('alt','');
        icon.setAttribute('aria-hidden','true');
        toggle.textContent = '';
        toggle.appendChild(icon);
      }
      icon.src = isDark ? 'assets/theme-dark.svg' : 'assets/theme-light.svg';
    }
  }

  // Load saved preference; default is dark as set in HTML
  const saved = localStorage.getItem('theme');
  if(saved === 'light' || saved === 'dark'){
    applyTheme(saved);
  } else {
    // Ensure UI reflects current attribute (now defaults to light)
    applyTheme(root.getAttribute('data-theme') || 'light');
  }

  if(toggle){
    toggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('theme', next);
    });
  }
});
