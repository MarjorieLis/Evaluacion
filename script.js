// --- 1. Debounce utilitario ---
function debounce(func, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

// --- 2. Cargar widget cuando entra en vista ---
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.dataset.id;
      loadWidget(id);
      observer.unobserve(entry.target); // cargar solo na vez
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.widget').forEach(el => observer.observe(el));

// --- 3. Simular carga de widget ---
function loadWidget(widgetId) {
  const widget = document.querySelector(`[data-id="${widgetId}"]`);
  if (!widget) return;

  const content = widget.querySelector('.widget-content');
  content.innerHTML = `<strong>✅ Datos de ${widgetId} cargados.</strong><br>Actualizado hace 5 min.`;

  // Animación sutil (solo si no está en modo reducido)
  widget.style.transform = 'scale(1.02)';
  setTimeout(() => {
    widget.style.transform = 'scale(1)';
  }, 200);
}

// --- 4. Manejo de filtros ---
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Remover clase 'active' de todos
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    
    // Añadir clase 'active' al botón clickeado
    btn.classList.add('active');

    // Estado de carga
    btn.classList.add('loading');
    btn.disabled = true;

    // Simular acción (ej. cargar datos)
    setTimeout(() => {
      btn.classList.remove('loading');
      btn.disabled = false;
      showToast("Filtro aplicado correctamente");
    }, 300);
  });
});

// --- 5. Mostrar notificación toast ---
function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);

  // Mostrar
  setTimeout(() => toast.classList.add('show'), 10);

  // Quitar después de 3 segundos
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => container.removeChild(toast), 300);
  }, 3000);
}