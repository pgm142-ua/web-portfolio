# Pablo García Medina · Portfolio

Portfolio personal bilingüe (ES / EN), con fondo azul petróleo, acento ámbar y proyectos de software, datos y análisis económico.

## Estructura

- `index.html` — Estructura semántica y accesible (WCAG AA)
- `css/styles.css` — Sistema visual y diseño responsive
- `js/app.js` — Selector de idioma ES / EN, tabla interactiva Medallion y utilidades de UI
- `js/i18n.js` — Traducciones ES / EN
- `assets/` — Icono, retrato (`assets/portrait.jpg`) y captura de DyslexiAssist (`assets/dyslexiassist-preview.png`)

La captura de DyslexiAssist se muestra completa, conserva sus colores originales y se puede abrir a tamaño original. Los datos de acceso a la demo están en un desplegable bajo el proyecto.

## Desarrollo local

```bash
python -m http.server 8000
```

Abrir `http://127.0.0.1:8000`.

## Despliegue en Vercel

Sitio 100 % estático sin paso de build:
1. Subir el repositorio a GitHub.
2. En Vercel, elegir **Add New → Project** e importar el repositorio.
3. Dejar *Framework Preset* en **Other** y *Output Directory* vacío (raíz) → **Deploy**.
