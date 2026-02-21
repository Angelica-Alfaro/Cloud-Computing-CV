/**
 * navigation.js - Gestión de navegación del sitio
 * 
 * Implementa funcionalidad de:
 * - Smooth scroll a secciones
 * - Highlight de enlace activo según scroll
 * - Menú hamburguesa para mobile
 */

/**
 * Inicializa toda la funcionalidad de navegación
 */
function initNavigation() {
  initSmoothScroll();
  initActiveNavHighlight();
  initMobileMenu();
}

/**
 * Implementa smooth scroll al hacer clic en enlaces de navegación
 */
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Obtener el ID de la sección objetivo
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      
      if (targetSection) {
        // Calcular posición con offset para header fijo
        const offset = CONFIG.navigation.offset;
        const targetPosition = targetSection.offsetTop - offset;
        
        // Scroll suave a la sección
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        // Cerrar menú mobile si está abierto
        const navList = document.querySelector('.nav-list');
        const navToggle = document.querySelector('.nav-toggle');
        if (navList && navList.classList.contains('active')) {
          navList.classList.remove('active');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.querySelector('.nav-toggle-icon').textContent = '☰';
        }
      }
    });
  });
}

/**
 * Actualiza el highlight del enlace activo según la posición del scroll
 */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Función para actualizar el enlace activo
  function updateActiveLink() {
    let currentSection = '';
    const scrollPosition = window.scrollY + CONFIG.navigation.offset + 100;
    
    // Encontrar la sección actual
    sections.forEach(function(section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });
    
    // Actualizar clases de enlaces
    navLinks.forEach(function(link) {
      link.classList.remove('active');
      
      const linkHref = link.getAttribute('href').substring(1);
      if (linkHref === currentSection) {
        link.classList.add('active');
      }
    });
  }
  
  // Actualizar al hacer scroll
  window.addEventListener('scroll', updateActiveLink);
  
  // Actualizar al cargar la página
  updateActiveLink();
}

/**
 * Implementa funcionalidad del menú hamburguesa para mobile
 */
function initMobileMenu() {
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  
  if (!navToggle || !navList) {
    return;
  }
  
  // Toggle del menú al hacer clic en el botón
  navToggle.addEventListener('click', function() {
    const isOpen = navList.classList.contains('active');
    
    if (isOpen) {
      // Cerrar menú
      navList.classList.remove('active');
      this.setAttribute('aria-expanded', 'false');
      this.querySelector('.nav-toggle-icon').textContent = '☰';
    } else {
      // Abrir menú
      navList.classList.add('active');
      this.setAttribute('aria-expanded', 'true');
      this.querySelector('.nav-toggle-icon').textContent = '✕';
    }
  });
  
  // Cerrar menú al hacer clic fuera de él
  document.addEventListener('click', function(e) {
    const isClickInsideNav = navToggle.contains(e.target) || navList.contains(e.target);
    
    if (!isClickInsideNav && navList.classList.contains('active')) {
      navList.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.querySelector('.nav-toggle-icon').textContent = '☰';
    }
  });
  
  // Cerrar menú al presionar Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && navList.classList.contains('active')) {
      navList.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.querySelector('.nav-toggle-icon').textContent = '☰';
      navToggle.focus(); // Devolver foco al botón
    }
  });
}
