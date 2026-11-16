  const btnMenu = document.getElementById('btn-menu');
  const menuNav = document.getElementById('menu-nav');

  btnMenu.addEventListener('click', () => {
    menuNav.classList.toggle('activo');
  });

  // Cierra el menú automáticamente al hacer clic en cualquier enlace
  document.querySelectorAll('.navegacion a').forEach(enlace => {
    enlace.addEventListener('click', () => {
      menuNav.classList.remove('activo');
    });
  });