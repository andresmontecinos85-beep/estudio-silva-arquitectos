# Estudio Silva Arquitectos

Sitio en React, TypeScript y Vite. Para trabajar con la misma versión de Node.js que usa GitHub Pages, utiliza Node.js 22 y npm.

## Revisión local

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Abre la ruta `/proyectos` en la dirección que indique Vite. El control de mantenimiento se configura con `VITE_SITE_CONTROL_URL`. Consulta `.env.example` para los ajustes locales.

Para verificar la compilación ejecuta `npm run build`. La salida queda en `dist/`. El flujo de GitHub Pages publica al subir cambios a `main`.

## Portafolio

- `src/data/projects.ts` define las fichas, filtros, destacados e índice histórico. La cifra de cada filtro cuenta las fichas con galería. Las obras en preparación fotográfica aparecen al final de la categoría.
- `src/data/mediaManifest.json` registra las dimensiones y el orden de las imágenes en `public/media/projects/<slug>/`.
- **Las fotos de la web tienen prioridad sobre el currículum.** Conserva las galerías, portadas y el orden de las obras existentes. Usa el material del currículum para las obras nuevas. El comando `npm run import-media` reconstruye el catálogo desde una carpeta de oficina y puede sobrescribir imágenes y referencias existentes.

## Revisión del 15 de diciembre de 2026

La propuesta reúne 43 fichas y 8 menciones históricas. Incluye las categorías Casas, Tiendas y Retail e Industria y Logística. Las 30 intervenciones de Sodimac se agrupan en una ficha. Las fotografías y renders nuevos proceden de la presentación que acompaña al portafolio de junio de 2025. Los estados de obra de ese año corresponden a esa edición.

Las 11 fichas nuevas usan 28 imágenes revisadas y exportadas a WebP sin recortar. La segunda toma de Casa Angulo I usa la versión 3 sin piscina. Las primeras tomas de Casa Riñimapu y Edificio Arboleda usan la versión 2 nocturna. Las otras 25 conservan la primera mejora. Las 32 galerías previas se mantienen intactas.

Antes de publicar, revisar los textos y estados de obra, confirmar la identificación de BSS Primaria en las imágenes con el rótulo M&S y aclarar si Boulevard San Fernando es una obra diferente de Centro Comercial San Fernando. Parque Norte y Calafquén siguen a la espera de fotos.
