# Portafolio profesional

El portafolio personal se sirve en [about.nxdlabs.dev](https://about.nxdlabs.dev/).

## Desarrollo y validación

Usa Node 22 y ejecuta `npm ci`. Inicia el servidor de desarrollo con `npm run dev`, o ejecuta `npm run lint`, `npm run build` y `npm run preview` para comprobar la compilación. El visor del currículum se abre en `/#/resume`.

## Despliegue

GitHub Pages publica desde la raíz de la rama `gh-pages`, con `about.nxdlabs.dev` como dominio personalizado y HTTPS obligatorio. Cloudflare resuelve `about` mediante un CNAME hacia `thepowerty.github.io` en modo Solo DNS. GitHub Actions valida y compila el código de `main`.

Desde el commit de `main` que quieras publicar, ejecuta `npm run deploy` con una cuenta de GitHub que tenga permisos de escritura. El script compila y publica `dist`, incluido el `CNAME` copiado desde `public/CNAME`. GitHub Pages despliega al detectar la actualización de `gh-pages`. Para revertir, vuelve a publicar desde el último commit de código que funcionaba con este dominio.

El formulario envía los campos de contacto a Web3Forms cuando el build recibe `VITE_WEB3FORMS_ACCESS_KEY`, la clave de acceso pública del formulario. Configúrala en el entorno de compilación o en `.env.local` según `.env.example`.

Cuando esté publicada la web corporativa en `https://www.nxdlabs.dev/`, configura `VITE_SHOW_NXD_LABS_LINK=true` al compilar para mostrar su enlace en el pie de página.
