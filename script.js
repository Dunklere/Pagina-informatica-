document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('theme-toggle'); // o el id que uses
  const icon = document.getElementById('theme-icon');
  const body = document.body;

  if (!toggle) {
    console.warn('No se encontró #theme-toggle en el DOM.');
    return;
  }

  toggle.addEventListener('click', () => {
    // Añade rotación al icono
    if (icon) {
      icon.classList.add('rotate');
      setTimeout(() => icon.classList.remove('rotate'), 500);
    }

    // Alterna tema
    body.classList.toggle('light-theme');

    // Cambia el icono
    if (icon) icon.textContent = body.classList.contains('light-theme') ? '☀️' : '🌙';
  });
});