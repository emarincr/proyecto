// Mobile nav toggle
document.getElementById('navToggle')?.addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});

// Auto-dismiss alerts after 4 seconds
document.querySelectorAll('.alert[data-auto-dismiss]').forEach(alert => {
  setTimeout(() => {
    alert.style.transition = 'opacity .5s';
    alert.style.opacity = '0';
    setTimeout(() => alert.remove(), 500);
  }, 4000);
});

// Confirm delete dialogs
document.querySelectorAll('.form-delete').forEach(form => {
  form.addEventListener('submit', e => {
    const nombre = form.dataset.nombre || 'este registro';
    if (!confirm(`¿Está seguro que desea eliminar ${nombre}? Esta acción no se puede deshacer.`)) {
      e.preventDefault();
    }
  });
});
