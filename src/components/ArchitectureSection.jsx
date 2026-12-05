import React from 'react';
import { ArrowIcon } from './Navbar';

const DIAGRAM_SPEC = JSON.stringify({
  layout: 'bowtie',
  alt: 'Flujo de arquitectura de SACVE: Banner PDF, catálogo de 18 planes y Microsoft Entra alimentan al motor de auditoría, que entrega datos a Neon PostgreSQL, reportes jsPDF, sábana grupal y Asistente UNID.',
  sources: [
    { label: 'Kárdex PDF', icon: 'pdf', sub: 'PDF.js local' },
    { label: '18 planes', icon: 'ui:layers', sub: 'Lic. y Maestría' },
    { label: 'Entra ID', icon: 'ui:shield', sub: 'MSAL @unid.mx' }
  ],
  core: {
    label: 'SACVE',
    icon: 'ui:cpu'
  },
  targets: [
    { label: 'Neon', icon: 'logos:postgresql', sub: 'Auditorías' },
    { label: 'Dictamen', icon: 'pdf', sub: 'A4 y A3 jsPDF' },
    { label: 'Asistente', icon: 'ui:bot', sub: 'Neon + Gemini' },
    { label: 'Vercel', icon: 'vercel', sub: 'SPA + /api/' }
  ]
});

export default function ArchitectureSection() {
  return (
    <section
      className="section ground-inverse"
      id="arquitectura"
      aria-labelledby="arquitectura-h"
    >
      <div className="wrap">
        <div className="grid">
          <div className="span-5 stack-5">
            <h2 id="arquitectura-h">Extracción local y persistencia en Neon</h2>
            <p className="t-lead muted">
              PDF.js lee el texto del kárdex de Banner en el navegador sin dependencias externas de
              CDN. El servidor valida sesión y permisos antes de escribir en Neon PostgreSQL.
            </p>
            <ul className="rows">
              <li>
                <span className="rows__name">Interfaz</span>
                <span className="rows__value">React 19 · Vite 8 · Tailwind</span>
              </li>
              <li>
                <span className="rows__name">Seguridad</span>
                <span className="rows__value">MSAL · Entra ID · control IP</span>
              </li>
              <li>
                <span className="rows__name">Calidad</span>
                <span className="rows__value">Oxlint · Playwright · pruebas PDF</span>
              </li>
            </ul>
            <p>
              <a
                className="link"
                href="https://github.com/INTERTEXAS/SACVE-UNID"
                target="_blank"
                rel="noreferrer"
              >
                Ver código en GitHub <ArrowIcon />
              </a>
            </p>
          </div>

          <div className="frame frame--split span-6 start-7">
            <div
              className="dg"
              data-diagram=""
              dangerouslySetInnerHTML={{
                __html: `<script type="application/json">${DIAGRAM_SPEC}</script>`
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

