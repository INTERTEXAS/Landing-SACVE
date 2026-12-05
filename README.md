# Landing Page · SACVE UNID

Landing page institucional en **React 19 + Vite 6** para presentar **SACVE** (*Sistema de Auditoría Curricular y Validación de Estadía* de Coordinación Académica UNID).

- **Aplicación en plenaria:** https://cordinacion-unid.vercel.app/plenaria
- **Repositorio del sistema:** https://github.com/INTERTEXAS/SACVE-UNID

## Secciones incluidas

- **Hero (`HeroSection.jsx`):** presentación del sistema con vista animada del *Validador de Kárdex y Auditoría de Generación* en tema claro UNID.
- **Vista interactiva (`AppFrameSection.jsx`):** réplica interactiva con datos sintéticos anonimizados y recorrido automático por **Mapa de auditoría**, **Dictamen**, **Auditoría de Grupo** y **Periodos**.
- **Alcance institucional (`StatementSection.jsx`):** diferenciación entre avance curricular y autorización institucional, con los indicadores clave del motor.
- **Módulos (`FeaturesSection.jsx`):** trayectoria por cuatrimestre, Asistente UNID contra Neon PostgreSQL, controles de lectura/sesión y emisión de PDFs.
- **Arquitectura (`ArchitectureSection.jsx`):** diagrama animado del flujo `PDF.js` → motor `SACVE` → `Neon PostgreSQL`, `jsPDF`, `Asistente UNID` y `Vercel`.
- **Beneficiarios (`BeneficiariesSection.jsx`):** reproductor 16:9 preparado para el video de beneficiarios.
- **Preguntas frecuentes (`FaqSection.jsx`):** alcance técnico, privacidad y requisitos operativos.
- **Creadores (`CreatorsSection.jsx`):** equipo responsable del proyecto.

## Agregar video de Beneficiarios

Coloca el video final en:

```text
public/media/beneficiarios.mp4
```

Opcionalmente puedes agregar una portada en `public/media/beneficiarios-poster.jpg` y actualizar el atributo `poster` en `src/components/BeneficiariesSection.jsx`.

## Desarrollo local

Requisitos: **Node.js 22+**.

```bash
npm install
npm run dev
```

Abre `http://localhost:5173/`.

## Compilación y despliegue

```bash
npm run build
npm run preview
```

`npm run build` compila la aplicación con Vite en `dist/` y ejecuta `scripts/prerender.mjs` para inyectar el HTML prerenderizado en `dist/index.html`. El proyecto está listo para desplegarse en **Vercel** con comando de build `npm run build` y directorio de salida `dist`.

## Creadores

- **Scott** — Frontend Developer - Chatbot Developer
- **MALZ.DEV** — Frontend Developer - Backend Developer
- **BARY** — Ingeniero de QA - Editor
