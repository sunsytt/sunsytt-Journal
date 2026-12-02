# Sunsytt Journal

Blog personal donde documento lo que aprendo mientras construyo proyectos.

**Sitio publicado:** <https://sunsytt.github.io>

## Páginas

| Ruta | Descripción |
| --- | --- |
| `/` | Inicio: presentación, artículo destacado, últimos artículos y carrusel «Seguir leyendo» |
| `/blog` | Listado de todos los artículos |
| `/blog/[slug]` | Artículo con portada, índice lateral fijo, etiquetas, botones para compartir, navegación anterior/siguiente y artículos recientes |
| `/proyectos` | Tarjetas que giran al hacer clic para mostrar de qué trata cada proyecto |
| `/sobre-mi` | Presentación, habilidades y línea de tiempo de experiencia |
| `/contacto` | Tarjetas de contacto y formulario |

## Tecnologías

- [Astro](https://astro.build/) 4 con colecciones de contenido validadas con Zod
- [Tailwind CSS](https://tailwindcss.com/) 3 y `@tailwindcss/typography`
- TypeScript
- `@astrojs/sitemap` y etiquetas SEO propias (Open Graph, canonical)
- Despliegue con GitHub Pages

## Estructura

```
.
├── public/
│   ├── images/            # imágenes de artículos, proyectos y banners
│   │   └── banners/       # imagen de fondo de cada banner de sección
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/        # Navbar, Footer, Hero, PageBanner, ArticleCard, ProjectFlip, Cover, SEO…
│   ├── content/
│   │   ├── blog/          # artículos en Markdown
│   │   └── config.ts      # esquema de los artículos
│   ├── layouts/           # BaseLayout y BlogLayout
│   ├── lib/utils.ts       # tiempo de lectura, fechas y patrones
│   ├── pages/             # rutas del sitio
│   └── styles/global.css
├── astro.config.mjs
└── tailwind.config.mjs    # paleta de colores y tipografías
```

## Cómo ejecutarlo

Requiere Node.js 18.17 o superior.

```bash
npm install        # instala dependencias
npm run dev        # servidor de desarrollo en http://localhost:4321
npm run build      # revisa tipos y genera el sitio en dist/
npm run preview    # previsualiza la versión compilada
```



