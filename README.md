# Pablo García Medina · Portfolio

Portfolio personal bilingüe (ES / EN) diseñado con enfoque **Product Studio** y modo **Lectura fácil** integrado (inspirado en el TFG *DyslexiAssist*).

## Estructura

- `index.html` — Estructura semántica y accesible (WCAG AA)
- `css/styles.css` — Sistema visual + tema `data-reading="easy"`
- `js/app.js` — Modo lectura fácil, regla de lectura, laboratorio interactivo de DyslexiAssist y tabla Medallion
- `js/i18n.js` — Traducciones ES / EN
- `assets/` — Icono y retrato (`assets/portrait.jpg` opcional)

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
