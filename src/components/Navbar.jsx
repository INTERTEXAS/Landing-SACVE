import React from 'react';

export function SacveMark({ dark = false }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'block' }}
    >
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="7.5"
        fill="#0f172a"
        stroke={dark ? '#334155' : 'none'}
      />
      <rect x="6" y="6" width="8.5" height="8.5" rx="2.2" fill="#f8fafc" />
      <rect x="17.5" y="6" width="8.5" height="8.5" rx="2.2" fill="#94a3b8" />
      <rect x="6" y="17.5" width="8.5" height="8.5" rx="2.2" fill="#cbd5e1" />
      <rect x="16.5" y="16.5" width="10" height="10" rx="2.6" fill="#f5c400" />
      <path
        d="M19.1 21.6l1.7 1.7 3.3-3.5"
        stroke="#0f172a"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

export default function Navbar() {
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Ir al contenido</a>
        <a className="nav__logo" href="#top">
          <SacveMark />
          SACVE
        </a>
        <nav className="nav__links" aria-label="Principal">
          <div className="nav__item">
            <a className="nav__link" href="#producto">
              Producto{' '}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M3 4.5l3 3 3-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">Auditoría</p>
                  <a href="#producto">
                    Mapa de auditoría
                    <span>Trayectoria y códigos por cuatrimestre</span>
                  </a>
                  <a href="#vistas">
                    Dictamen y adeudos
                    <span>Incidencias y elegibilidad de estadía</span>
                  </a>
                  <a href="#vistas">
                    Periodos y CRN
                    <span>Acomodo editable con borrador local</span>
                  </a>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Operación</p>
                  <a href="#vistas">
                    Auditoría de grupo
                    <span>Directorio consolidado y sábana PDF</span>
                  </a>
                  <a href="#vistas">
                    Asistente UNID
                    <span>Consultas contra Neon PostgreSQL</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#vistas">Módulos</a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#arquitectura">Arquitectura</a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#beneficiarios">Beneficiarios</a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#preguntas">Preguntas</a>
          </div>
        </nav>
        <div className="nav__actions">
          <a
            className="nav__link"
            href="https://github.com/INTERTEXAS/SACVE-UNID"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="btn btn--primary"
            href="https://cordinacion-unid.vercel.app/plenaria"
            target="_blank"
            rel="noreferrer"
          >
            Abrir SACVE
            <ArrowIcon />
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}

