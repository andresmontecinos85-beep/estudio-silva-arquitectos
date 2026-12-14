# Control Externo de Pausa / Mantenimiento (Cloudflare Worker + KV)

Este servicio vive **fuera del servidor donde está alojada la web**. Por eso, si mañana mudas la página de GitHub Pages a Hostinger, Vercel, Netlify, cPanel o cualquier otro servidor, el botón de **Pausar / Reactivar** sigue funcionando igual mientras el sitio mantenga la conexión a esta URL y tú conserves el acceso a Cloudflare y la contraseña.

## Qué incluye
- **`GET /status`**: endpoint público (JSON + CORS abierto + `no-store`) que la web consulta al cargar.
- **`GET /` o `/panel`**: panel web privado protegido con contraseña para **Pausar**, **Reactivar** y editar el título/mensaje de mantenimiento.
- **Seguridad**:
  - La contraseña (`ADMIN_PASSWORD`) **nunca** está en el repositorio ni en el código de la web; solo existe como secreto cifrado en Cloudflare.
  - Sesión mediante cookie firmada `HttpOnly`, `SameSite=Strict`, `Secure`.
  - Límite de intentos fallidos de inicio de sesión (10 intentos por IP cada 15 minutos).
  - La web aplica política **fail-open**: si el servicio externo tarda >3,5 s o falla por red, la web sigue mostrándose normalmente.

---

## Puesta en marcha (Opción A: desde el navegador en Cloudflare, sin terminal)

1. Entra a tu cuenta en [dash.cloudflare.com](https://dash.cloudflare.com) (el plan gratuito sirve de sobra).
2. En el menú izquierdo ve a **Storage & Databases → KV** y crea un namespace llamado `SITE_STATUS`.
3. Ve a **Compute (Workers) → Workers & Pages → Create → Create Worker**:
   - Nombre sugerido: `esa-site-control`
   - Pulsa **Deploy** y luego **Edit code**.
   - Reemplaza todo el código por el contenido de `control-worker/src/index.js` y pulsa **Deploy**.
4. En la configuración del Worker (**Settings → Bindings**):
   - Agrega un **KV Namespace**:
     - Variable name: `SITE_STATUS`
     - KV namespace: selecciona el `SITE_STATUS` que creaste.
5. En **Settings → Variables and Secrets**:
   - Agrega un **Secret** (tipo *Secret*, no texto plano):
     - Name: `ADMIN_PASSWORD`
     - Value: la contraseña fuerte que elijas para entrar al panel.
   - *(Opcional)* Agrega una variable de texto `SITE_URL` con `https://estudiosilvarq.cl`.
6. Copia la URL de tu Worker (algo como `https://esa-site-control.<tu-subdominio>.workers.dev`):
   - **Panel privado:** `https://esa-site-control.<tu-subdominio>.workers.dev/panel` (guárdalo en tus favoritos).
   - **Endpoint que usa la web:** `https://esa-site-control.<tu-subdominio>.workers.dev/status`.

---

## Puesta en marcha (Opción B: desde terminal con Wrangler)

```bash
cd control-worker
npm install
npx wrangler login
npx wrangler kv namespace create SITE_STATUS
# Pega el "id" devuelto dentro de control-worker/wrangler.toml
npx wrangler secret put ADMIN_PASSWORD
npm run deploy
```

---

## Conectar la web con tu Worker (para que funcione en cualquier servidor)

Tienes dos formas (puedes usar ambas):

1. **En GitHub Actions (para GitHub Pages):**
   - En el repositorio de GitHub ve a **Settings → Secrets and variables → Actions → Variables → New repository variable**.
   - Nombre: `VITE_SITE_CONTROL_URL`
   - Valor: `https://esa-site-control.<tu-subdominio>.workers.dev` (sin `/` al final).
   - Lanza de nuevo el workflow **Deploy to GitHub Pages** (o haz push a `main`).

2. **En cualquier otro servidor o compilación local:**
   - Crea un archivo `.env.local` (ignorado por Git) con:
     ```env
     VITE_SITE_CONTROL_URL=https://esa-site-control.<tu-subdominio>.workers.dev
     ```
   - O pega esa URL pública en `FALLBACK_CONTROL_URL` dentro de `src/config/siteControl.ts` (esa URL es pública; la contraseña nunca va en el código).
   - Ejecuta `npm run build` y sube la carpeta `dist/` al servidor que elijas.

---

## Cómo probar la pantalla de mantenimiento en local ahora mismo

Sin desplegar nada todavía, puedes iniciar `npm run dev` y abrir:
`http://localhost:5173/?preview=mantenimiento`

*(El parámetro `?preview=mantenimiento` solo funciona en modo desarrollo local; en producción está completamente desactivado.)*
