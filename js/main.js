/**
 * main.js - Punto de entrada principal del sitio
 * 
 * Este archivo inicializa todas las funcionalidades del sitio cuando
 * el DOM está completamente cargado.
 */

// Configuración global del sitio
const CONFIG = {
  breakpoints: {
    mobile: 768,
    tablet: 1024
  },
  navigation: {
    offset: 80 // Altura del header fijo en píxeles
  },
  form: {
    emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    minMessageLength: 10
  }
};

/**
 * Inicialización del sitio
 * Se ejecuta cuando el DOM está completamente cargado
 */
document.addEventListener('DOMContentLoaded', function() {
  // Inicializar navegación
  if (typeof initNavigation === 'function') {
    initNavigation();
  }
  
  // Inicializar validación de formulario
  if (typeof initFormValidation === 'function') {
    initFormValidation();
  }
  
  // Implementar manejo de errores para imágenes
  initImageErrorHandling();
  
  // Implementar respeto a preferencias de reduced motion
  initReducedMotionSupport();
  
  console.log('Sitio inicializado correctamente');
});

/**
 * Manejo de errores para imágenes no disponibles
 * Aplica fallback a placeholder para todas las imágenes del sitio
 */
function initImageErrorHandling() {
  const images = document.querySelectorAll('img');
  
  images.forEach(function(img) {
    // Si la imagen ya tiene un manejador onerror en el HTML, no lo sobrescribimos
    if (!img.hasAttribute('onerror')) {
      img.addEventListener('error', function() {
        // Evitar bucle infinito si el placeholder también falla
        if (this.src.indexOf('placeholder.jpg') === -1) {
          this.src = 'images/placeholder.jpg';
          this.alt = 'Imagen no disponible';
        }
      });
    }
  });
}

/**
 * Respeto a preferencias de usuario para reduced motion
 * Desactiva animaciones si el usuario prefiere movimiento reducido
 */
function initReducedMotionSupport() {
  // Verificar si el usuario prefiere movimiento reducido
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  
  function handleReducedMotion(mediaQuery) {
    if (mediaQuery.matches) {
      // Usuario prefiere movimiento reducido
      document.documentElement.style.setProperty('--animation-duration', '0.01ms');
      document.documentElement.style.setProperty('--transition-duration', '0.01ms');
      
      // Desactivar smooth scroll
      document.documentElement.style.scrollBehavior = 'auto';
    } else {
      // Usuario no tiene preferencia o prefiere animaciones
      document.documentElement.style.removeProperty('--animation-duration');
      document.documentElement.style.removeProperty('--transition-duration');
      document.documentElement.style.scrollBehavior = 'smooth';
    }
  }
  
  // Aplicar preferencia inicial
  handleReducedMotion(prefersReducedMotion);
  
  // Escuchar cambios en la preferencia
  prefersReducedMotion.addEventListener('change', handleReducedMotion);
}
