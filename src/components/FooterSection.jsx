import React from 'react';
import { ArrowIcon, SacveMark } from './Navbar';

export default function FooterSection() {
  return (
    <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--word">
          <div className="section-head--split">
            <div>
              <h2 id="close-h">Inicia tu auditoría curricular</h2>
              <p className="t-lead">
                Acceso institucional @unid.mx en Vercel y repositorio en GitHub.
              </p>
            </div>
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
          <p className="close__word" aria-hidden="true">SACVE</p>
        </div>

        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="#top">
                <SacveMark dark />
                SACVE
              </a>
              <p className="footer__lede">
                Auditoría curricular, extracción de kárdex y Estadía Empresarial para UNID.
              </p>
            </div>
            <div className="span-2 footer__col">
              <h3>Producto</h3>
              <ul>
                <li><a href="#producto">Vista completa</a></li>
                <li><a href="#alcance">Alcance</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Módulos</h3>
              <ul>
                <li><a href="#vistas">Mapa y dictamen</a></li>
                <li><a href="#vistas">Asistente UNID</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Arquitectura</h3>
              <ul>
                <li><a href="#arquitectura">PDF.js y Neon</a></li>
                <li><a href="#beneficiarios">Beneficiarios</a></li>
                <li><a href="#preguntas">Preguntas</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Proyecto</h3>
              <ul>
                <li><a href="#creadores">Creadores</a></li>
                <li>
                  <a href="https://cordinacion-unid.vercel.app/plenaria" target="_blank" rel="noreferrer">
                    Aplicación web
                  </a>
                </li>
                <li>
                  <a href="https://github.com/INTERTEXAS/SACVE-UNID" target="_blank" rel="noreferrer">
                    Repositorio GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__legal">
            <span>&copy; 2026 INTERTEXAS · SACVE UNID · Scott, MALZ.DEV y BARY</span>
            <div className="socials"></div>
            <span className="credits">
              Los nombres y logotipos de terceros son marcas de sus titulares.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

