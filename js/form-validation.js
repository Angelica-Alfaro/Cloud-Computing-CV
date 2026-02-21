/**
 * form-validation.js - Validación de formulario de contacto
 * 
 * Implementa validación de:
 * - Campos requeridos
 * - Formato de email
 * - Longitud mínima de mensaje
 * - Mensajes de error descriptivos
 */

/**
 * Inicializa la validación del formulario de contacto
 */
function initFormValidation() {
  const form = document.querySelector('.contact-form');
  
  if (!form) {
    return;
  }
  
  // Obtener campos del formulario
  const nameInput = form.querySelector('#name');
  const emailInput = form.querySelector('#email');
  const messageInput = form.querySelector('#message');
  
  // Validación en tiempo real al perder foco
  if (nameInput) {
    nameInput.addEventListener('blur', function() {
      validateName(this);
    });
    
    // Limpiar error al escribir
    nameInput.addEventListener('input', function() {
      if (this.value.trim() !== '') {
        clearError(this);
      }
    });
  }
  
  if (emailInput) {
    emailInput.addEventListener('blur', function() {
      validateEmail(this);
    });
    
    // Limpiar error al escribir
    emailInput.addEventListener('input', function() {
      if (this.value.trim() !== '') {
        clearError(this);
      }
    });
  }
  
  if (messageInput) {
    messageInput.addEventListener('blur', function() {
      validateMessage(this);
    });
    
    // Limpiar error al escribir
    messageInput.addEventListener('input', function() {
      if (this.value.trim() !== '') {
        clearError(this);
      }
    });
  }
  
  // Validación al enviar el formulario
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validar todos los campos
    const isNameValid = validateName(nameInput);
    const isEmailValid = validateEmail(emailInput);
    const isMessageValid = validateMessage(messageInput);
    
    // Si todos los campos son válidos, procesar el formulario
    if (isNameValid && isEmailValid && isMessageValid) {
      handleFormSubmit(form);
    } else {
      // Enfocar el primer campo con error
      const firstError = form.querySelector('input[aria-invalid="true"], textarea[aria-invalid="true"]');
      if (firstError) {
        firstError.focus();
      }
    }
  });
}

/**
 * Valida el campo de nombre
 * @param {HTMLInputElement} input - Campo de entrada a validar
 * @returns {boolean} - true si es válido, false si no
 */
function validateName(input) {
  const value = input.value.trim();
  const errorElement = document.getElementById('name-error');
  const formGroup = input.closest('.form-group');
  
  if (value === '') {
    showError(input, errorElement, formGroup, 'El nombre es obligatorio');
    return false;
  }
  
  clearError(input, errorElement, formGroup);
  return true;
}

/**
 * Valida el campo de email
 * @param {HTMLInputElement} input - Campo de entrada a validar
 * @returns {boolean} - true si es válido, false si no
 */
function validateEmail(input) {
  const value = input.value.trim();
  const errorElement = document.getElementById('email-error');
  const formGroup = input.closest('.form-group');
  
  if (value === '') {
    showError(input, errorElement, formGroup, 'El email es obligatorio');
    return false;
  }
  
  // Validar formato de email
  if (!CONFIG.form.emailPattern.test(value)) {
    showError(input, errorElement, formGroup, 'Por favor ingresa un email válido (ejemplo: usuario@dominio.com)');
    return false;
  }
  
  clearError(input, errorElement, formGroup);
  return true;
}

/**
 * Valida el campo de mensaje
 * @param {HTMLTextAreaElement} input - Campo de entrada a validar
 * @returns {boolean} - true si es válido, false si no
 */
function validateMessage(input) {
  const value = input.value.trim();
  const errorElement = document.getElementById('message-error');
  const formGroup = input.closest('.form-group');
  
  if (value === '') {
    showError(input, errorElement, formGroup, 'El mensaje es obligatorio');
    return false;
  }
  
  // Validar longitud mínima
  if (value.length < CONFIG.form.minMessageLength) {
    showError(
      input, 
      errorElement, 
      formGroup, 
      'El mensaje debe tener al menos ' + CONFIG.form.minMessageLength + ' caracteres'
    );
    return false;
  }
  
  clearError(input, errorElement, formGroup);
  return true;
}

/**
 * Muestra un mensaje de error para un campo
 * @param {HTMLElement} input - Campo de entrada
 * @param {HTMLElement} errorElement - Elemento donde mostrar el error
 * @param {HTMLElement} formGroup - Contenedor del grupo de formulario
 * @param {string} message - Mensaje de error a mostrar
 */
function showError(input, errorElement, formGroup, message) {
  if (errorElement) {
    errorElement.textContent = message;
  }
  
  input.setAttribute('aria-invalid', 'true');
  
  // Agregar clase de error al input para styling
  input.style.borderColor = 'var(--color-error)';
}

/**
 * Limpia el mensaje de error de un campo
 * @param {HTMLElement} input - Campo de entrada
 * @param {HTMLElement} errorElement - Elemento de error (opcional)
 * @param {HTMLElement} formGroup - Contenedor del grupo de formulario (opcional)
 */
function clearError(input, errorElement, formGroup) {
  // Si no se pasan los elementos, buscarlos
  if (!errorElement) {
    const errorId = input.getAttribute('aria-describedby');
    errorElement = errorId ? document.getElementById(errorId) : null;
  }
  
  if (errorElement) {
    errorElement.textContent = '';
  }
  
  input.setAttribute('aria-invalid', 'false');
  
  // Remover estilo de error del input
  input.style.borderColor = '';
}

/**
 * Maneja el envío del formulario cuando todos los campos son válidos
 * @param {HTMLFormElement} form - Formulario a procesar
 */
function handleFormSubmit(form) {
  const feedbackElement = document.querySelector('.form-feedback');
  
  // Mostrar mensaje de éxito
  if (feedbackElement) {
    feedbackElement.textContent = '¡Gracias por tu mensaje! Te contactaremos pronto.';
    feedbackElement.className = 'form-feedback success';
    feedbackElement.style.display = 'block';
  }
  
  // Limpiar el formulario
  form.reset();
  
  // Ocultar mensaje después de 5 segundos
  setTimeout(function() {
    if (feedbackElement) {
      feedbackElement.style.display = 'none';
    }
  }, 5000);
  
  // Nota: En un entorno de producción, aquí se enviarían los datos
  // a un servidor mediante fetch() o XMLHttpRequest
  console.log('Formulario enviado correctamente');
}
