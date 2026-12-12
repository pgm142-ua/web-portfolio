# Pablo García Medina · Portfolio

Portfolio personal bilingüe (ES / EN), con fondo azul petróleo, acento ámbar y proyectos de software, datos y análisis económico.

## Estructura

- `index.html` — Estructura semántica y accesible (WCAG AA)
- `css/styles.css` — Sistema visual y diseño responsive
- `js/app.js` — Selector de idioma ES / EN, navegación y utilidades de copia
- `js/projects.js` — Muestra de lectura, pipeline de ventas y gráfico de Noruega
- `js/i18n.js` — Traducciones ES / EN
- `assets/` — Icono, retrato (`assets/portrait-cutout.png`) y captura de DyslexiAssist (`assets/dyslexiassist-preview.png`)

La captura de DyslexiAssist se muestra completa, conserva sus colores originales y se puede abrir a tamaño original. Los datos de acceso están junto al botón de la demo. La muestra interactiva utiliza una frase sobre Noruega segmentada de antemano en cada idioma, con definiciones locales para las palabras subrayadas.

El ejemplo de Snowflake permite duplicar un pedido ficticio y comparar la suma inicial (420 € con el duplicado) con el total validado (300 €). La simulación se ejecuta en JavaScript sin conexión a Snowflake ni a Power BI. El SQL ilustrativo supone que la tabla Bronze asigna un número de carga único y creciente (`load_seq`) a cada fila. Silver conserva el primer registro con importe de cada pedido.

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
