# RMZ Softwares — web

Web de [RMZ Softwares](https://rmzsoftwares.com): página de una sola pantalla con la presentación, los proyectos (como [Evazomb](https://evazomb.com)) y el contacto. Está en español e inglés.

Hecha con **React 19**, **TypeScript** y **Vite**. Las traducciones usan **i18next**.

## Requisitos

- Node.js
- [pnpm](https://pnpm.io)

## Puesta en marcha

```bash
pnpm install
pnpm dev
```

Abre la dirección que muestra Vite (normalmente http://localhost:5173).

## Comandos

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Servidor de desarrollo con recarga en caliente |
| `pnpm build` | Comprueba los tipos y compila la web en `dist/` |
| `pnpm preview` | Sirve en local el `dist/` compilado |
| `pnpm lint` | Pasa ESLint |
| `pnpm run publish` | Compila y sube la web al servidor (ver [Publicar](#publicar)) |

## Estructura

```
src/
├── App.tsx                 # Monta las secciones de la página
├── main.tsx                # Punto de entrada
├── components/             # Una carpeta por sección, con su .tsx y su .css
│   ├── Navbar/             # Menú y selector de idioma
│   ├── Hero/               # Cabecera principal
│   ├── About/              # Quién soy
│   ├── Projects/           # Proyectos (Evazomb, próximos…)
│   ├── Contact/            # Contacto
│   ├── MailContactModal/   # Ventana para escribir un correo
│   └── Footer/
├── locales/
│   ├── es.json             # Textos en español
│   └── en.json             # Textos en inglés
├── services/
│   └── LanguageService.ts  # Elige y guarda el idioma
└── assets/                 # Logos
public/                     # Favicon e iconos, se copian tal cual
```

## Idiomas

Todos los textos están en `src/locales/es.json` y `src/locales/en.json`, con las mismas claves en los dos. Para añadir o cambiar un texto, edita los dos archivos.

Algunos textos llevan etiquetas como `<br/>` o `<highlight>`. Los componentes las convierten en HTML con `<Trans>` de react-i18next.

El idioma se elige así:

1. El que el usuario escogió antes, guardado en `localStorage`.
2. Si no hay ninguno, el del navegador.
3. Si no es español ni inglés, español.

## Publicar

```bash
pnpm run publish
```

Esto ejecuta [`publish.sh`](publish.sh), que:

1. Compila la web (`pnpm build`).
2. Sube `dist/` por `rsync` a `/var/www/rmzsoftwares` en el VPS y borra los archivos de builds anteriores.
3. Comprueba que https://rmzsoftwares.com sirve la versión recién subida.

Si ya has compilado y solo quieres subir: `./publish.sh --sin-build`.

> **Ojo:** `pnpm publish` (sin `run`) es el comando de pnpm para publicar paquetes en npm, no este script.

**Necesitas:**

- Acceso SSH al VPS.
- La carpeta `/var/www/rmzsoftwares` creada en el servidor, con permiso de escritura para tu usuario. Si falta, el script te dice el comando para crearla.
- nginx sirviendo esa carpeta (`root /var/www/rmzsoftwares;`).
