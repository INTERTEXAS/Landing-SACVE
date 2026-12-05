import React from 'react';

const STILL_PARAMS = '{"drift":0}';
const UNID_PANEL_PALETTE = '{"bg":"#e6dfd0","surface":"#f2ede2","ink":"#0f172a","accent":"#c79b00"}';

export default function FeaturesSection() {
  return (
    <section
      className="section g2"
      id="vistas"
      style={{ '--hm': 2 }}
      aria-labelledby="vistas-h"
    >
      <div className="wrap">
        <div className="group">
          <div className="section-head">
            <h2 id="vistas-h">
              Cuatro módulos para coordinación.{' '}
              <span className="muted">Del kárdex en PDF a la sábana ejecutiva.</span>
            </h2>
          </div>

          <div className="grid">
            <article className="card card--row card--open m-nolift span-6">
              <h3>Audita trayectorias por cuatrimestre</h3>
              <p>
                Revisa intentos ordinarios, recursamientos, adeudos, materias omitidas, inglés y
                requisitos de egreso en una sola matriz.
              </p>
              <div
                className="panel"
                data-fx="gradient-mesh"
                data-fx-seed="21"
                data-fx-palette={UNID_PANEL_PALETTE}
                data-fx-params={STILL_PARAMS}
              >
                <div className="stage">
                  <div className="vistas-center" data-ui-loop="">
                    <div className="ui ui-panel ui-checks" data-ui="checklist">
                      <div className="ui-checks__head">
                        <div className="ui-title">Requisitos de Estadía · ISW</div>
                        <span className="ui-spacer"></span>
                        <div className="ui-meta" data-checks-count="">3 de 5</div>
                      </div>
                      <div className="ui-checks__bar">
                        <i data-checks-bar="" style={{ '--k': 0.6 }}></i>
                      </div>
                      <ul className="ui-checks__list">
                        <li className="ui-check is-done">
                          <span className="ui-check__box">
                            <svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg>
                          </span>
                          <span className="ui-check__label">Mapa curricular al 93% (40 ORD · 2 REC)</span>
                        </li>
                        <li className="ui-check is-done">
                          <span className="ui-check__box">
                            <svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg>
                          </span>
                          <span className="ui-check__label">Acreditación de inglés nivel B1</span>
                        </li>
                        <li className="ui-check is-done">
                          <span className="ui-check__box">
                            <svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg>
                          </span>
                          <span className="ui-check__label">Sin bajas sin clasificar (OU revisada)</span>
                        </li>
                        <li className="ui-check">
                          <span className="ui-check__box">
                            <svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg>
                          </span>
                          <span className="ui-check__label">Solventar ADEUDO: Base de Datos II</span>
                        </li>
                        <li className="ui-check">
                          <span className="ui-check__box">
                            <svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg>
                          </span>
                          <span className="ui-check__label">Registrar Seminario de Estadía</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="card card--row card--open m-nolift span-6">
              <h3>Resuelve consultas en Asistente UNID</h3>
              <p>
                Busca alumnos, carreras y ciclos en Neon PostgreSQL. Gemini atiende orientación
                conceptual sin recibir expedientes personales.
              </p>
              <div
                className="panel"
                data-fx="gradient-mesh"
                data-fx-seed="34"
                data-fx-palette={UNID_PANEL_PALETTE}
                data-fx-params={STILL_PARAMS}
              >
                <div className="stage">
                  <div className="vistas-center">
                    <div className="ui ui-panel ui-chat" data-ui="chat">
                      <div className="ui-head">
                        <span className="ui-agent" aria-hidden="true"></span>
                        <div className="ui-title">Asistente UNID</div>
                        <span className="ui-chat__online">Neon</span>
                        <span className="ui-spacer"></span>
                      </div>
                      <div className="ui-chat__body">
                        <div className="ui-chat__day">Ciclo 2026-1</div>
                        <div className="ui-msg ui-msg--me" data-chat-q="">
                          <span className="ui-msg__text">
                            ¿Qué alumnos de Derecho tienen adeudos este ciclo?
                          </span>
                        </div>
                        <div className="ui-msg ui-msg--bot" data-chat-a="">
                          <span className="ui-agent ui-msg__av" aria-hidden="true"></span>
                          <span className="ui-msg__col">
                            <span className="ui-chat__answer">
                              Se encontraron <b>3 expedientes con ADEUDO</b> en Lic. en Derecho.
                              Puedes abrir el directorio grupal desde aquí.
                            </span>
                            <span className="ui-chat__srcs">
                              <span className="ui-chat__src">
                                <svg className="ui-icon" viewBox="0 0 16 16">
                                  <path d="M4 2.5h5l3 3v8H4z" />
                                  <path d="M9 2.5v3h3" />
                                </svg>
                                Neon PostgreSQL · Solo servidor
                              </span>
                            </span>
                          </span>
                        </div>
                      </div>
                      <div className="ui-chat__input">
                        <span className="ui-chat__ph">Consultar alumno o programa</span>
                        <span className="ui-chat__send" aria-hidden="true">
                          <svg viewBox="0 0 16 16" width="14" height="14">
                            <path
                              d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        <div className="grid">
          <article className="card card--row card--open m-nolift span-6">
            <h3>Controla lectura y límites de sesión</h3>
            <p>
              Alterna entre lectura compacta y cómoda en pantalla sin alterar los PDF. Microsoft
              Entra valida cuentas @unid.mx con cierre por inactividad.
            </p>
            <div
              className="panel"
              data-fx="gradient-mesh"
              data-fx-seed="47"
              data-fx-palette={UNID_PANEL_PALETTE}
              data-fx-params={STILL_PARAMS}
            >
              <div className="stage">
                <div className="vistas-center">
                  <div className="ui ui-panel ui-toggles" data-ui="toggles">
                    <div className="ui-head">
                      <svg className="ui-icon ui-toggles__ico" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M8 1.8 13 4v3.6c0 3-2.1 5.4-5 6.6-2.9-1.2-5-3.6-5-6.6V4z" />
                        <path d="m5.8 8 1.6 1.6 3-3.2" />
                      </svg>
                      <div className="ui-title">Sesión y lectura</div>
                      <span className="ui-spacer"></span>
                      <div className="ui-meta" data-tg-count="">4 de 5 activas</div>
                    </div>
                    <ul className="ui-toggles__list">
                      <li className="ui-tg">
                        <span className="ui-tg__text">
                          <span className="ui-tg__label">Validación Microsoft Entra @unid.mx</span>
                          <span className="ui-tg__sub">Cierre automático tras 5 min inactivo</span>
                        </span>
                        <button
                          className="ui-switch is-on"
                          type="button"
                          role="switch"
                          aria-checked="true"
                          aria-label="Validación Microsoft Entra"
                        >
                          <i></i>
                        </button>
                      </li>
                      <li className="ui-tg">
                        <span className="ui-tg__text">
                          <span className="ui-tg__label">Lectura cómoda en mapa curricular</span>
                          <span className="ui-tg__sub">Solo pantalla; no afecta exportación PDF</span>
                        </span>
                        <button
                          className="ui-switch is-on"
                          type="button"
                          role="switch"
                          aria-checked="true"
                          aria-label="Lectura cómoda"
                        >
                          <i></i>
                        </button>
                      </li>
                      <li className="ui-tg">
                        <span className="ui-tg__text">
                          <span className="ui-tg__label">Acceso temporal de plenaria (2 h)</span>
                          <span className="ui-tg__sub">Rol COORDINADOR sin panel de seguridad</span>
                        </span>
                        <button
                          className="ui-switch is-on"
                          type="button"
                          role="switch"
                          aria-checked="true"
                          aria-label="Acceso temporal de plenaria"
                        >
                          <i></i>
                        </button>
                      </li>
                      <li className="ui-tg">
                        <span className="ui-tg__text">
                          <span className="ui-tg__label">Confirmar cambios críticos de CRN</span>
                          <span className="ui-tg__sub">Conserva borrador en memoria por alumno</span>
                        </span>
                        <button
                          className="ui-switch is-on"
                          type="button"
                          role="switch"
                          aria-checked="true"
                          aria-label="Confirmar cambios críticos de CRN"
                        >
                          <i></i>
                        </button>
                      </li>
                      <li className="ui-tg">
                        <span className="ui-tg__text">
                          <span className="ui-tg__label">Enviar expedientes a Gemini</span>
                          <span className="ui-tg__sub">Bloqueado por arquitectura de servidor</span>
                        </span>
                        <button
                          className="ui-switch"
                          type="button"
                          role="switch"
                          aria-checked="false"
                          aria-label="Enviar expedientes a Gemini"
                        >
                          <i></i>
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className="card card--row card--open m-nolift span-6">
            <h3>Emite dictámenes y sábanas en PDF</h3>
            <p>
              Genera el dictamen oficial en dos hojas A4 horizontales, PDF detallado paginado,
              sábana de grupo y acomodo A3 vertical.
            </p>
            <div
              className="panel"
              data-fx="gradient-mesh"
              data-fx-seed="62"
              data-fx-palette={UNID_PANEL_PALETTE}
              data-fx-params={STILL_PARAMS}
            >
              <div className="stage">
                <div className="vistas-center">
                  <div className="ui ui-notify" data-ui="notify">
                    <ul className="ui-notify__list" data-notify-list="">
                      <li className="ui-note">
                        <span className="ui-agent ui-note__av" aria-hidden="true"></span>
                        <span className="ui-note__text">
                          <span className="ui-note__title">
                            Dictamen oficial A4 listo<time>ahora</time>
                          </span>
                          <span className="ui-note__body">
                            2 hojas horizontales · mapa y cédula
                          </span>
                        </span>
                        <span className="ui-btn ui-btn--sm ui-note__btn">PDF</span>
                      </li>
                      <li className="ui-note">
                        <span className="ui-avatar ui-note__av" data-tone="3">SG</span>
                        <span className="ui-note__text">
                          <span className="ui-note__title">
                            Sábana ejecutiva grupal<time>3m</time>
                          </span>
                          <span className="ui-note__body">
                            Ciclo 2026-1 · 18 alumnos auditados
                          </span>
                        </span>
                      </li>
                      <li className="ui-note">
                        <span className="ui-note__ico">
                          <svg className="ui-icon" viewBox="0 0 16 16">
                            <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                          </svg>
                        </span>
                        <span className="ui-note__text">
                          <span className="ui-note__title">
                            Hoja de periodos A3<time>8m</time>
                          </span>
                          <span className="ui-note__body">
                            Acomodo vertical con visto bueno académico
                          </span>
                        </span>
                      </li>
                      <li className="ui-note">
                        <span className="ui-avatar ui-note__av" data-tone="4">PD</span>
                        <span className="ui-note__text">
                          <span className="ui-note__title">
                            PDF detallado paginado<time>14m</time>
                          </span>
                          <span className="ui-note__body">
                            Historial completo con cabeceras repetidas
                          </span>
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
