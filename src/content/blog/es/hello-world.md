---
title: "¡Hola, mundo!"
description: "Primera entrada en el nuevo bincat.me: un inicio clásico más un recorrido breve por la arquitectura en Astro, el despliegue en Cloudflare y la configuración del repo."
pubDate: 2026-12-29
tags: ["meta", "astro", "cloudflare"]
---

Todo proyecto nuevo merece una primera salida como se debe.

```sh
./bin/cat --saludar
# ¡Hola, mundo!
```

Durante años, `bincat.me` fue una sola página HTML estática con un par de enlaces y un gato en ASCII escondido en el código fuente. Ese gato sigue aquí, pero ahora con un espacio propio para escribir y compartir lo que voy construyendo.

Por aquí iré publicando notas sobre:

- **Ingeniería de software** en aplicaciones web y móviles.
- **Proyectos de software libre** que construyo y uso a diario, como [Salem](/es/projects#salem) y [Capere](/es/projects#capere).
- **Homelabs y self-hosting**: mantener tus propios servicios en hardware modesto sin entregarle todo a una cuenta en la nube.
- **IA y LLMs**: su uso ético, realista y responsable, incluso para personas no técnicas.

Sin CMS, sin rastreadores y sin un modal de newsletter asaltándote a media lectura. Solo archivos Markdown en un [repositorio público de Git](https://github.com/adrhem/bincat), compilados a HTML estático.

## Cómo está hecho este sitio

Ya que el repositorio es público, aquí va el resumen corto de cómo funciona y por qué elegí cada pieza.

### Por qué Astro

Quería un blog administrado directo desde Git sin cargar un framework en el cliente solo para mostrar texto. **Astro** compila todo a HTML y CSS estáticos en `dist/` sin mandar JavaScript de framework al navegador: el único script de la página son unas pocas líneas inline para el tema claro/oscuro automático.

Algunas decisiones para no sobre-mantener el sitio:

- **Content Collections tipadas:** las entradas viven como archivos Markdown en `src/content/blog/en/` y `src/content/blog/es/`, validados contra un esquema al compilar.
- **Tailwind CSS v4 + Typography:** CSS mínimo, con `@tailwindcss/typography` formateando el Markdown y Shiki encargándose del resaltado de código en modo claro y oscuro.
- **Tipografía auto-hospedada y cero rastreo externo:** Open Sans viene empaquetada con `@fontsource-variable/open-sans`, junto con feeds RSS (`/rss.xml`, `/es/rss.xml`) y sitemap bilingüe generados en el build.

### Despliegue y vistas previas en PR

El sitio corre en **Cloudflare Workers Static Assets**: solo sirve `dist/` configurado en `wrangler.jsonc`, sin ningún script de Worker que mantener y con costo de `$0` en el plan gratuito.

- **Pull requests (`.github/workflows/preview.yml`):** cada PR del repositorio compila `dist/`, sube una versión temporal con `wrangler versions upload --preview-alias "pr-<número>"` y comenta una URL de vista previa en `workers.dev` sin tocar `bincat.me`. En PRs desde forks ese paso se omite para no exponer secretos.
- **Producción (`.github/workflows/deploy.yml`):** al hacer merge a `main` corren las validaciones y se publica automáticamente en `bincat.me`.

### Protecciones y setup en GitHub

Antes de hacer público el repositorio revisé y refirmé el historial de Git con mi llave SSH y configuré un *ruleset* (`Protect main`) en GitHub:

- **Nada de push directo a `main`:** todo entra por pull request con **squash and merge** únicamente, están bloqueados el borrado y el force-push y las ramas se eliminan solas al cerrarse.
- **Check obligatorio (`.github/workflows/ci.yml`):** ejecuta `astro sync && tsc --noEmit`, `astro build` y una batería post-build con `node --test` que valida rutas generadas, atributos de idioma, íconos del manifest y enlaces internos rotos. No usa secretos, así que corre también en PRs de forks externos.
- **Actions pineadas por SHA:** todas las GitHub Actions están fijadas a un commit SHA completo y con permisos mínimos.

Bienvenido y pásele a lo barrido.
