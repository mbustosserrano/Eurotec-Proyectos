# EUROTEC PROYECTOS S.A.C.

Sitio web corporativo de EUROTEC PROYECTOS, empresa peruana especializada en acabados arquitectónicos y soluciones para edificaciones.

## Desarrollo local

Requisitos: Node.js 22 o posterior y pnpm.

```bash
pnpm install
pnpm dev
```

La web estará disponible en `http://localhost:3000`.

## Verificación

```bash
pnpm build
pnpm start
```

## Actualizar contenido

- Textos, servicios, proyectos y contactos: `app/page.tsx`.
- Colores, espacios y comportamiento responsive: `app/globals.css`.
- Metadatos SEO y Open Graph: `app/layout.tsx`.
- Fotografías y logo: `public/images/`.

## Publicación en Vercel

1. Importar este repositorio desde GitHub en Vercel.
2. Mantener la configuración detectada de Next.js.
3. Configurar el dominio definitivo.
4. Conectar un servicio de formularios antes de activar el envío real.

No se requieren credenciales dentro del repositorio.
