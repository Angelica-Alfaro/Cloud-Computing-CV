# Perfil Profesional

Sitio web de perfil profesional implementado como Single-Page Application (SPA) utilizando HTML5, CSS3 y JavaScript puro, sin frameworks. Optimizado para despliegue en Azure App Service ***https://cv-angelica.azurewebsites.net/***

## Características

- ✨ Diseño responsive (mobile-first)
- ♿ Accesible
- 🚀 Optimizado para rendimiento
- 🎨 Interfaz moderna y profesional
- 📱 Compatible con todos los dispositivos
- ☁️ Listo para Azure App Service

## Estructura del Proyecto

```
portafolio-profesional-spa/
├── index.html              # Punto de entrada principal
├── README.md               # Este archivo
├── web.config              # Configuración para Azure App Service
│
├── css/                    # Hojas de estilo
│   ├── main.css           # Estilos principales
│   ├── variables.css      # Variables CSS
│   ├── components/        # Estilos de componentes
│   └── responsive.css     # Media queries
│
├── js/                     # Scripts JavaScript
│   ├── main.js            # Inicialización
│   ├── navigation.js      # Gestión de navegación
│   └── form-validation.js # Validación de formularios
│
└── images/                 # Recursos de imagen
    ├── profile.jpg        # Foto de perfil
    └── projects/          # Imágenes de proyectos
```

## Secciones del Perfil

1. **Información Personal**: Foto, nombre, título y resumen profesional
2. **Formación Académica**: Lista de títulos y certificaciones
3. **Habilidades Técnicas**: Competencias organizadas por categorías
4. **Proyectos**: Portafolio de trabajos con descripciones y enlaces
5. **Contacto**: Información de contacto y formulario

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos, Flexbox, Grid, animaciones
- **JavaScript (ES6+)**: Interactividad y validación
- **Azure App Service**: Plataforma de hosting

## Instalación y Uso Local

### Requisitos Previos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional, para desarrollo)

### Opción 1: Abrir directamente

Simplemente abre el archivo `index.html` en tu navegador.

### Opción 2: Servidor local

Usando Python:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Usando Node.js (con http-server):
```bash
npx http-server -p 8000
```

Luego abre `http://localhost:8000` en tu navegador.


