import React, { useEffect, useState } from 'react';
import { ArrowIcon } from './Navbar';

const HERO_STEPS = [
  {
    status: 'Auditoría académica · Listo para cargar un kárdex',
    title: 'Arrastre su archivo PDF aquí',
    detail: 'Admite Kárdex individual de Banner o reporte consolidado de grupo.',
    cls: ''
  },
  {
    status: 'Leyendo 00415024_Banner_2026.pdf con PDF.js...',
    title: 'Extrayendo 44 asignaturas del mapa oficial',
    detail: 'Cruzando intentos ORD, REC, RE, adeudos y requisitos de Estadía.',
    cls: 'is-active'
  },
  {
    status: 'Dictamen listo · 34/44 acreditadas · Sin adeudos',
    title: 'Elegible para Estadía Empresarial (77% · Prom. 9.62)',
    detail: 'Dictamen oficial en 2 hojas A4 y hoja de periodos A3 disponibles.',
    cls: 'is-done'
  }
];

export default function HeroSection() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) return undefined;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % HERO_STEPS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const current = HERO_STEPS[step];

  return (
    <section className="hero hero--centred" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text">
          <div className="hero__c">
            <a className="pill" href="#producto">
              <span>18 programas UNID</span>
              <span className="muted">14 licenciaturas y 4 maestrías</span>
            </a>
            <h1 id="hero-h" aria-label="Auditoría curricular para UNID">
              <span className="ly-mark" aria-hidden="true"></span> Auditoría curricular para UNID
            </h1>
            <p className="hero__lead">
              Compara kárdex de Banner en PDF contra 18 mapas oficiales de licenciatura y maestría,
              detecta adeudos y genera el dictamen de Estadía Empresarial.
            </p>
            <div className="btn-row">
              <a
                className="btn btn--primary"
                href="https://cordinacion-unid.vercel.app/plenaria"
                target="_blank"
                rel="noreferrer"
              >
                Abrir SACVE
                <ArrowIcon />
              </a>
              <a
                className="btn btn--secondary"
                href="https://github.com/INTERTEXAS/SACVE-UNID"
                target="_blank"
                rel="noreferrer"
              >
                Ver repositorio
              </a>
            </div>
          </div>

          <div
            className="hero__window"
            data-fx="fluted-glass"
            data-fx-seed="7"
            data-fx-palette='{"bg":"#e6dfd0","surface":"#f2ede2","ink":"#0f172a","accent":"#d4a700"}'
            role="img"
            aria-label="Interfaz real de SACVE UNID en tema claro mostrando la validación automática de un kárdex de Banner en PDF"
          >
            <div className="ly-piece sacve-app" aria-hidden="true">
              <aside className="sv-side">
                <div className="sv-brand">
                  <span className="sv-u">U</span>
                  <div className="sv-brand-txt">
                    <strong>CONTROL ACADÉMICO</strong>
                    <span>UNID · Sede CAM</span>
                  </div>
                </div>
                <div className="sv-side-label">Módulos</div>
                <div className="sv-nav">
                  <div className="sv-nav-item is-active">
                    <span>Validador Académico</span>
                  </div>
                  <div className="sv-nav-item">
                    <span>Planes curriculares</span>
                  </div>
                  <div className="sv-nav-item">
                    <span>Auditoría de Grupo</span>
                    <span className="sv-badge-gold">57</span>
                  </div>
                  <div className="sv-nav-item">
                    <span>Seguridad y Accesos</span>
                    <span className="sv-badge-gold">DEV</span>
                  </div>
                </div>
                <div className="sv-db-card">
                  <div className="sv-db-top">
                    <span>Base sincronizada</span>
                    <span className="sv-db-pill">ONLINE</span>
                  </div>
                  <div className="sv-db-sub">
                    <span>Conexión activa</span>
                    <em>Neon DB</em>
                  </div>
                </div>
              </aside>

              <div className="sv-main">
                <div className="sv-topbar">
                  <div className="sv-top-left">
                    <div className="sv-top-title">
                      <strong>UNID</strong>
                      <span>Coordinación Académica</span>
                    </div>
                  </div>
                  <div className="sv-top-status">
                    <span className="sv-dot-gold"></span>
                    {current.status}
                  </div>
                  <div className="sv-top-actions">
                    <span className="sv-btn-gold">Subir Kárdex</span>
                    <span className="sv-btn-ghost sv-btn-ghost--gold">Lectura compacta</span>
                  </div>
                </div>

                <div className="sv-body">
                  <div className="sv-upload-wrap">
                    <div className="sv-upload-card">
                      <div className="sv-upload-head">
                        <div>
                          <small>UNIVERSIDAD INTERAMERICANA PARA EL DESARROLLO</small>
                          <strong>Sistema de Auditoría Académica</strong>
                        </div>
                        <span className="sv-u sv-u--white">U</span>
                      </div>
                      <div className="sv-upload-inner">
                        <div>
                          <strong style={{ fontSize: '12px', display: 'block', color: '#0f172a' }}>
                            Validador de Kárdex y Auditoría de Generación
                          </strong>
                          <span style={{ fontSize: '9.5px', color: '#64748b' }}>
                            LIC-ISW-22 · MAPA DE EJECUCIÓN OFICIAL UNID
                          </span>
                        </div>
                        <div className={`sv-dropzone ${current.cls}`.trim()}>
                          <b>{current.title}</b>
                          <span>{current.detail}</span>
                        </div>
                        <div className="sv-upload-btns">
                          <span className="sv-btn-gold">Subir PDF</span>
                          <span className="sv-btn-ghost">Base de datos</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
