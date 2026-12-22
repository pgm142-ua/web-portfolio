# Pablo García Medina · Portfolio

Portfolio personal bilingüe (ES / EN), con fondo azul petróleo, acento ámbar y proyectos de software, datos y análisis económico.

## Estructura

- `index.html` — Versión principal en español (estructura semántica y accesible, WCAG AA)
- `en/index.html` — Versión en inglés con su propia URL (`/en/`), `canonical`, `hreflang` y Open Graph
- `sitemap.xml` y `robots.txt` — Mapa del sitio bilingüe para buscadores
- `css/styles.css` — Sistema visual y diseño responsive
- `js/app.js` — Selector de idioma ES / EN (`/` ↔ `/en/`), navegación y utilidades de copia
- `js/carousel.js` — Navegación manual circular, arrastre y fichas de proyecto
- `js/projects.js` — Muestra de lectura, vista de VeilRAG y gráfico de Noruega
- `js/i18n.js` — Traducciones ES / EN
- `assets/` — Icono, retrato y captura optimizados en WebP, imágenes Open Graph y CV

El carrusel usa los artículos de `index.html` en el mismo orden que los enlaces de `.project-index` con navegación manual (flechas, pestañas, teclado y arrastre). Sin JavaScript se muestran los artículos en vertical con sus detalles desplegables.

VeilRAG muestra una transcripción de una ejecución local de `veilrag scan evaluation-v1` desde `tests/corpus` de VeilRAG. Los 18 archivos son sintéticos. La portada resume la salida completa de la ficha. Para actualizar ambas vistas, basta con cambiar la transcripción en `#vr-demo`.

La portada de DyslexiAssist encuadra el lector. En la ficha se puede consultar la captura completa a tamaño original. Los datos de acceso están junto al botón de la demo. La muestra interactiva utiliza una frase sobre Noruega segmentada de antemano en cada idioma, con definiciones locales para las palabras subrayadas.

La tarjeta de Snowflake es estática y resume la aportación real en arquitectura Medallion (Bronze, Silver, Gold y Power BI) sin simulación ficticia ni ficha interactiva.

El gráfico de Noruega permite seleccionar el año con el ratón, el tacto o las flechas del teclado y ocultar series desde la leyenda. Los porcentajes son aproximaciones calculadas a partir de las coordenadas del gráfico original del portfolio. El enlace al TFG permite consultar el estudio.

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
