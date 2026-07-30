# Preview (Next.js + @remotion/player)

Esta carpeta contiene una app de Next.js (App Router) que permite previsualizar
en el navegador la composición principal de Remotion (`MainVideo`, definida en
`../src/MainVideo.tsx`) usando `@remotion/player`, sin necesidad de levantar
Remotion Studio.

## Configuración en Vercel

Al importar este repositorio en Vercel:

- **Root Directory**: `preview`
- **Framework Preset**: Next.js (se detecta automáticamente al usar `preview`
  como Root Directory, gracias al `package.json`/`next.config.ts` presentes
  aquí)
- **Build Command**: `next build` (por defecto, no requiere override)
- **Output Directory**: `.next` (por defecto, no requiere override)
- **Install Command**: `npm install` (por defecto)

No se requieren variables de entorno para que el preview funcione: la
composición usa props por defecto (`mainVideoDefaultProps`, definidos en
`../src/MainVideo.tsx`) para que no haga falta configuración adicional.

## Desarrollo local

```bash
cd preview
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) para ver el player.

## Scripts

- `npm run dev`: levanta el servidor de desarrollo de Next.js
- `npm run build`: genera el build de producción
- `npm run start`: sirve el build de producción generado por `npm run build`

## Cómo funciona

- `app/page.tsx` es un Server Component que renderiza `PreviewPlayer`.
- `app/PreviewPlayer.tsx` carga dinámicamente (`next/dynamic`, `ssr: false`)
  a `app/PreviewPlayerInner.tsx`, que es el Client Component que realmente
  renderiza `<Player>` de `@remotion/player`. Esto es necesario porque
  `@remotion/player` depende de hooks de Remotion (`useCurrentFrame`, etc.)
  que solo funcionan en el navegador, no durante el prerender/SSR de Next.js.
- `PreviewPlayerInner.tsx` importa `MainVideo` y sus props por defecto
  directamente desde el proyecto de Remotion en la raíz del repo
  (`../../src/MainVideo`), y las pasa al `<Player>` junto con el mismo
  `width`, `height`, `fps` y `durationInFrames` configurados en
  `../src/Root.tsx`, para que el preview coincida con la composición real.

Si cambias las dimensiones, duración, fps o props por defecto de `MainVideo`
en `../src/Root.tsx` / `../src/MainVideo.tsx`, actualiza esos mismos valores
en `app/PreviewPlayerInner.tsx`.
