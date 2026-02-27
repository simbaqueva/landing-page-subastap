# SubasTap — Landing Page

> **Plataforma de Subastas Online** | [subastap.com](https://subastap.com)

Landing page oficial de SubasTap — *Proyecto en Construcción*.

---

## 📁 Estructura del Proyecto

```
public_html/                    ← Carpeta raíz para subir a Hostinger
│
├── index.html                  ← Página principal
├── favicon.ico                 ← Favicon clásico (fallback IE/legacy)
├── manifest.json               ← Web App Manifest (PWA)
├── robots.txt                  ← Directivas para motores de búsqueda
├── sitemap.xml                 ← Mapa del sitio para SEO
├── .htaccess                   ← Configuración Apache (Hostinger)
│
└── assets/
    ├── css/
    │   └── styles.css          ← Estilos principales
    ├── js/
    │   └── script.js           ← Lógica y animaciones
    ├── img/
    │   ├── hero-subasta.jpg    ← Imagen fondo hero
    │   ├── logo-subastap.png   ← Logo principal (morado)
    │   ├── logo-claro.png      ← Logo positivo claro
    │   ├── logo-oscuro.png     ← Logo positivo oscuro
    │   └── icono-blanco.png    ← Icono blanco (badge)
    └── icons/
        ├── favicon-16x16.png
        ├── favicon-32x32.png
        ├── favicon-48x48.png
        ├── favicon-64x64.png
        ├── favicon-96x96.png
        ├── favicon-192x192.png
        ├── favicon-512x512.png
        ├── apple-touch-icon.png
        └── icono-morado.png
```

---

## 🚀 Deploy en Hostinger

### Opción 1 — File Manager (Manual)
1. Inicia sesión en [hpanel.hostinger.com](https://hpanel.hostinger.com)
2. Ve a **Hosting → Administrar → Archivos → Administrador de Archivos**
3. Navega a la carpeta `public_html/`
4. Elimina el contenido existente (si lo hay) o haz backup
5. Sube **todos** los archivos y carpetas de esta carpeta `public_html/`
6. ✅ Listo, visita [subastap.com](https://subastap.com)

### Opción 2 — FTP/SFTP
```
Host:     srv871-files.hstgr.io
Usuario:  (tu usuario FTP de Hostinger)
Puerto:   21 (FTP) / 22 (SFTP)
Ruta:     /public_html/
```
Sube el contenido de esta carpeta directamente a `/public_html/`.

### Opción 3 — Git Deploy (hPanel → Git)
```bash
git add .
git commit -m "feat: landing page subastap v1.0"
git push origin main
```

---

## 🛠 Stack Tecnológico

| Tecnología | Uso |
|---|---|
| HTML5 semántico | Estructura accesible |
| CSS3 Vanilla | Estilos, animaciones, responsive |
| JavaScript ES6+ | Interactividad, partículas, observers |
| Montserrat (Google Fonts) | Tipografía oficial del manual de identidad |
| Apache .htaccess | HTTPS, compresión, caché, seguridad |

---

## 🎨 Paleta de Colores

| Color | Hex | Uso |
|---|---|---|
| Púrpura | `#6E2367` | Color principal |
| Púrpura oscuro | `#4A1645` | Fondo, sombras |
| Dorado | `#F9BC30` | Acentos, CTAs |
| Crema | `#F3F0DE` | Fondos claros |

---

## ✅ Checklist antes del Deploy

- [x] Rutas de assets todas relativas (`assets/css/`, `assets/js/`, `assets/img/`)
- [x] Favicon configurado en múltiples tamaños
- [x] HTTPS forzado en `.htaccess`
- [x] Compresión GZIP activada
- [x] Headers de seguridad configurados
- [x] Caché del navegador optimizada
- [x] `robots.txt` con referencia al `sitemap.xml`
- [x] Open Graph y Twitter Card configurados
- [x] `manifest.json` para PWA
- [x] Imágenes con atributos `width`, `height` y `loading` correctos
- [x] `fetchpriority="high"` en imagen hero (LCP)
- [x] Scripts cargados con `defer`

---

## 📞 Soporte

Proyecto: SubasTap  
Dominio: subastap.com  
Hosting: Hostinger
