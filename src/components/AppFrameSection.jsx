import React, { useEffect, useState } from 'react';
import { ArrowIcon } from './Navbar';

/* 100% synthetic anonymized academic records — zero real user PII */
const TABS = ['mapa', 'dictamen', 'grupo', 'periodos'];

const CUATRIMESTRES = [
  {
    n: '1.º Cuat.',
    materias: [
      { code: 'ISW-101', name: 'Algoritmos I', cal: '9', st: 'ok' },
      { code: 'ISW-102', name: 'Matemáticas Disc.', cal: '10', st: 'ok' },
      { code: 'HUM-101', name: 'Ser Humano', cal: '10', st: 'ok' }
    ]
  },
  {
    n: '2.º Cuat.',
    materias: [
      { code: 'ISW-201', name: 'Estructura Datos', cal: '10', st: 'ok' },
      { code: 'ISW-202', name: 'Arquitectura PC', cal: '9', st: 'ok' },
      { code: 'HUM-201', name: 'Fe y Mundo', cal: '10', st: 'ok' }
    ]
  },
  {
    n: '3.º Cuat.',
    materias: [
      { code: 'ISW-301', name: 'Prog. Orientada', cal: '9', st: 'ok' },
      { code: 'ISW-302', name: 'Sistemas Operat.', cal: '10', st: 'ok' },
      { code: 'ISW-303', name: 'Redes I', cal: '9', st: 'ok' }
    ]
  },
  {
    n: '4.º Cuat.',
    materias: [
      { code: 'ISW-401', name: 'Base de Datos I', cal: '10', st: 'ok' },
      { code: 'ISW-402', name: 'Ing. Software I', cal: '9', st: 'ok' },
      { code: 'ISW-403', name: 'Desarrollo Web', cal: '10', st: 'ok' }
    ]
  },
  {
    n: '5.º Cuat.',
    materias: [
      { code: 'ISW-501', name: 'Base de Datos II', cal: '5', st: 'err' },
      { code: 'ISW-502', name: 'Ing. Software II', cal: '10', st: 'ok' },
      { code: 'ISW-503', name: 'Seguridad Inf.', cal: '9', st: 'ok' }
    ]
  },
  {
    n: '6.º Cuat.',
    materias: [
      { code: 'EST-601', name: 'Estadía Empr.', cal: '—', st: 'pend' },
      { code: 'ISW-602', name: 'Cómputo Nube', cal: '—', st: 'pend' },
      { code: 'ISW-603', name: 'Gestión Proy.', cal: '—', st: 'pend' }
    ]
  }
];

const GROUP_DEMO = [
  { id: '00412891', name: 'Méndez Torres Sofía (Demo)', st: '1 Adeudo', stType: 'err', pct: 77, frac: '34/44', prom: '8.94', ord: 32, rec: 2 },
  { id: '00415024', name: 'Salgado Ruiz Diego (Demo)', st: 'Apto Estadía', stType: 'ok', pct: 86, frac: '38/44', prom: '9.62', ord: 38, rec: 0 },
  { id: '00398412', name: 'Morales Vega Karla (Demo)', st: 'Apto Estadía', stType: 'ok', pct: 82, frac: '36/44', prom: '9.41', ord: 36, rec: 0 },
  { id: '00418210', name: 'Vargas Luna Raúl (Demo)', st: 'Seguimiento', stType: 'warn', pct: 68, frac: '30/44', prom: '9.08', ord: 29, rec: 1 },
  { id: '00410337', name: 'Cruz Navarro Paola (Demo)', st: '2 Adeudos', stType: 'err', pct: 61, frac: '27/44', prom: '8.12', ord: 25, rec: 2 }
];

const PERIODOS_DEMO = [
  { num: 1, nivel: 'LI', per: '202440', sep: '3', subj: 'ISW', crse: '101', mat: 'ALGORITMOS I', cal: 9 },
  { num: 2, nivel: 'LI', per: '202440', sep: '3', subj: 'ISW', crse: '102', mat: 'MATEMÁTICAS DISCRETAS', cal: 10 },
  { num: 3, nivel: 'LI', per: '202460', sep: '1', subj: 'ISW', crse: '201', mat: 'ESTRUCTURA DE DATOS', cal: 10 },
  { num: 4, nivel: 'LI', per: '202520', sep: '2', subj: 'ISW', crse: '301', mat: 'PROGRAMACIÓN ORIENTADA', cal: 9 },
  { num: 5, nivel: 'LI', per: '202540', sep: '3', subj: 'ISW', crse: '401', mat: 'BASE DE DATOS I', cal: 10 }
];

export default function AppFrameSection() {
  const [activeTab, setActiveTab] = useState('mapa');
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return undefined;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq?.matches) return undefined;
    const id = window.setInterval(() => {
      setActiveTab((prev) => {
        const idx = TABS.indexOf(prev);
        return TABS[(idx + 1) % TABS.length];
      });
    }, 3800);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  const handleSelectTab = (tab) => {
    setActiveTab(tab);
    setAutoPlay(false);
  };

  return (
    <section className="section bg-mist" id="producto" aria-labelledby="producto-h">
      <div className="wrap">
        <div className="grid">
          <h2 className="span-5" id="producto-h">
            Expediente y dictamen en una vista
          </h2>
          <div className="span-6 start-7 stack-4">
            <p className="t-lead muted">
              Recorre automáticamente las vistas reales de SACVE con datos sintéticos: mapa por
              cuatrimestre, cédula oficial de dictamen, auditoría grupal y acomodo de periodos.
            </p>
            <p>
              <a className="link" href="#vistas">
                Explorar módulos <ArrowIcon />
              </a>
            </p>
          </div>
        </div>

        <div className="sacve-app" style={{ marginTop: 'var(--s-7)', minHeight: '510px' }}>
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
              <button
                type="button"
                className={`sv-nav-item ${activeTab !== 'grupo' ? 'is-active' : ''}`}
                onClick={() => handleSelectTab('mapa')}
              >
                <span>Validador Académico</span>
              </button>
              <button
                type="button"
                className={`sv-nav-item ${activeTab === 'grupo' ? 'is-active' : ''}`}
                onClick={() => handleSelectTab('grupo')}
              >
                <span>Auditoría de Grupo</span>
                <span className="sv-badge-gold">57</span>
              </button>
              <div className="sv-nav-item" aria-hidden="true">
                <span>Planes curriculares</span>
              </div>
              <div className="sv-nav-item" aria-hidden="true">
                <span>Seguridad y Accesos</span>
                <span className="sv-badge-gold">DEV</span>
              </div>
            </div>

            <div className="sv-recents">
              <div className="sv-recents-title">Expedientes recientes</div>
              <div className="sv-recents-sub">Se conservan 3 días</div>
              <div className="sv-recent-item">
                <b>Salgado Ruiz Diego (Demo)</b>
                <span>00415024 · LIC-ISW-22</span>
              </div>
              <div className="sv-recent-item">
                <b>Méndez Torres Sofía (Demo)</b>
                <span>00412891 · LIC-ISW-22</span>
              </div>
            </div>

            <div className="sv-db-card">
              <div className="sv-db-top">
                <span>Base institucional</span>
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
                  <span>Coordinación Académica · Datos sintéticos</span>
                </div>
              </div>
              <div className="sv-top-status">
                <span className="sv-dot-gold"></span>
                {activeTab === 'grupo'
                  ? 'Auditoría grupal · 57 expedientes cargados'
                  : 'Expediente 00415024 · Ciclo 2026-1'}
              </div>
              <div className="sv-top-actions">
                <span className={activeTab === 'grupo' ? 'sv-btn-navy' : 'sv-btn-gold'}>
                  {activeTab === 'grupo' ? 'Imprimir Sábana' : 'Exportar Dictamen (PDF)'}
                </span>
                <span className="sv-btn-ghost">PDF detallado</span>
              </div>
            </div>

            <div className="sv-subbar">
              <div className="sv-tabs" role="tablist" aria-label="Vistas de SACVE">
                {[
                  { id: 'mapa', label: 'Mapa de auditoría' },
                  { id: 'dictamen', label: 'Dictamen' },
                  { id: 'grupo', label: 'Auditoría de Grupo' },
                  { id: 'periodos', label: 'Periodos' }
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === t.id}
                    className={`sv-tab ${activeTab === t.id ? 'is-active' : ''}`}
                    onClick={() => handleSelectTab(t.id)}
                  >
                    {t.label}
                    {activeTab === t.id && autoPlay && (
                      <span className="sv-tab__bar" key={`${t.id}-bar`} aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>

              <div className="sv-mode-pills">
                <span className="sv-btn-ghost" aria-hidden="true">Lectura cómoda</span>
                <span className="sv-btn-ghost sv-btn-ghost--gold" aria-hidden="true">
                  Lectura compacta
                </span>
                <button
                  type="button"
                  className="sv-play-btn"
                  aria-label={autoPlay ? 'Pausar recorrido automático' : 'Reanudar recorrido automático'}
                  onClick={() => setAutoPlay((p) => !p)}
                >
                  {autoPlay ? (
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                      <rect x="2" y="1.5" width="3" height="9" rx="0.8" />
                      <rect x="7" y="1.5" width="3" height="9" rx="0.8" />
                    </svg>
                  ) : (
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                      <path d="M3 1.8 10 6l-7 4.2z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="sv-body" key={activeTab}>
              {activeTab === 'mapa' && (
                <>
                  <div className="sv-filter-row">
                    <span className="sv-chip is-dark">Todas 44</span>
                    <span className="sv-chip is-green">1.ª Oportunidad 34</span>
                    <span className="sv-chip">Recursadas 2</span>
                    <span className="sv-chip is-red">Adeudos 1</span>
                    <span className="sv-chip">Omitidas 0</span>
                  </div>
                  <div className="sv-sheet">
                    <div className="sv-sheet-head">
                      <div>
                        <div className="sv-sheet-kicker">
                          UNIVERSIDAD INTERAMERICANA PARA EL DESARROLLO · MAPA DE EJECUCIÓN
                        </div>
                        <div className="sv-sheet-title">
                          INGENIERÍA EN SOFTWARE Y SISTEMAS COMPUTACIONALES · PLAN 2022
                        </div>
                      </div>
                      <span className="sv-u sv-u--navy">U</span>
                    </div>

                    <div className="sv-meta-row">
                      <div className="sv-meta-item">
                        <small>Matrícula</small>
                        <b>00415024</b>
                      </div>
                      <div className="sv-meta-item">
                        <small>Alumno (Demo)</small>
                        <b>Salgado Ruiz Diego</b>
                      </div>
                      <div className="sv-meta-item">
                        <small>Promedio</small>
                        <b>9.62 (34 asig.)</b>
                      </div>
                      <span className="sv-eligible-pill">
                        Elegible para estadía según la auditoría
                      </span>
                    </div>

                    <div className="sv-cuat-grid">
                      {CUATRIMESTRES.map((col) => (
                        <div className="sv-cuat-col" key={col.n}>
                          <div className="sv-cuat-hdr">{col.n}</div>
                          {col.materias.map((m) => (
                            <div
                              className={`sv-subj ${
                                m.st === 'err' ? 'is-adeudo' : m.st === 'pend' ? 'is-pend' : ''
                              }`.trim()}
                              key={m.code}
                            >
                              <span className="sv-subj-code">{m.code}</span>
                              <span className="sv-subj-name">{m.name}</span>
                              <div className="sv-subj-foot">
                                <span>{m.cal}</span>
                                {m.st === 'ok' && <span className="sv-st-ok">Acreditada</span>}
                                {m.st === 'err' && <span className="sv-st-err">Adeudo</span>}
                                {m.st === 'pend' && <span className="sv-st-pend">Por cursar</span>}
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'dictamen' && (
                <div className="sv-sheet">
                  <div className="sv-sheet-head">
                    <div>
                      <div className="sv-sheet-kicker">
                        CÉDULA OFICIAL DE AUDITORÍA ACADÉMICA Y TRAZABILIDAD DE CRÉDITOS
                      </div>
                      <div className="sv-sheet-title">
                        INGENIERÍA EN SOFTWARE Y SISTEMAS COMPUTACIONALES · HOJA 2 DE 2
                      </div>
                    </div>
                    <span className="sv-u sv-u--navy">U</span>
                  </div>

                  <div className="sv-meta-row">
                    <div className="sv-meta-item">
                      <small>Matrícula</small>
                      <b>00415024</b>
                    </div>
                    <div className="sv-meta-item">
                      <small>Estudiante (Demo)</small>
                      <b>Salgado Ruiz Diego</b>
                    </div>
                    <div className="sv-meta-item">
                      <small>Modalidad</small>
                      <b>PLAN EJECUTIVO</b>
                    </div>
                    <div className="sv-meta-item">
                      <small>Promedio</small>
                      <b style={{ color: '#b45309' }}>9.62 (34 asig.)</b>
                    </div>
                  </div>

                  <div className="sv-dict-grid">
                    <div className="sv-dict-box">
                      <div className="sv-sheet-kicker" style={{ color: '#0369a1' }}>
                        DICTAMEN NORMATIVO INSTITUCIONAL
                      </div>
                      <h4>ELEGIBLE PARA ESTADÍA SEGÚN LA AUDITORÍA</h4>
                      <p>
                        34/44 asignaturas acreditadas. No se identifican impedimentos para estadía
                        en los criterios evaluados. Esto no acredita la conclusión del plan ni
                        autoriza la titulación.
                      </p>
                      <div
                        style={{
                          marginTop: 'auto',
                          paddingTop: '8px',
                          borderTop: '1px solid #bae6fd',
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '9.5px',
                          color: '#0369a1'
                        }}
                      >
                        <span>Validación: Coordinación Académica</span>
                        <b>ESTADÍA ELEGIBLE</b>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gap: '8px' }}>
                      <div className="sv-kpi-3">
                        <div className="sv-kpi">
                          <small>Avance plan</small>
                          <strong>
                            34<em>/44</em>
                          </strong>
                        </div>
                        <div className="sv-kpi">
                          <small>Inglés curricular</small>
                          <strong>
                            B1<em> OK</em>
                          </strong>
                        </div>
                        <div className="sv-kpi">
                          <small>Promedio general</small>
                          <strong style={{ color: '#b45309' }}>
                            9.62<em>/10</em>
                          </strong>
                        </div>
                      </div>
                      <div
                        className="sv-kpi"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between'
                        }}
                      >
                        <span style={{ color: '#334155', fontSize: '10.5px' }}>
                          34 Ordinarias · 0 Recursadas
                        </span>
                        <span className="sv-st-ok">Sin Adeudos Activos</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'grupo' && (
                <>
                  <div className="sv-kpi-5">
                    <div className="sv-kpi">
                      <small>Expedientes totales</small>
                      <strong>57</strong>
                    </div>
                    <div className="sv-kpi">
                      <small>Aptos Estadía</small>
                      <strong style={{ color: '#059669' }}>19</strong>
                    </div>
                    <div className="sv-kpi">
                      <small>Adeudos (1.º-6.º)</small>
                      <strong style={{ color: '#dc2626' }}>23</strong>
                    </div>
                    <div className="sv-kpi">
                      <small>Omitidas / Curso</small>
                      <strong>28</strong>
                    </div>
                    <div className="sv-kpi">
                      <small>Promedio gen.</small>
                      <strong>8.89</strong>
                    </div>
                  </div>

                  <div className="sv-sheet" style={{ padding: '6px 10px' }}>
                    <table className="sv-table">
                      <thead>
                        <tr>
                          <th>Matrícula</th>
                          <th>Alumno (Datos demo)</th>
                          <th>Dictamen</th>
                          <th>Avance</th>
                          <th>Promedio</th>
                          <th>Desempeño</th>
                        </tr>
                      </thead>
                      <tbody>
                        {GROUP_DEMO.map((r) => (
                          <tr key={r.id}>
                            <td className="mono">{r.id}</td>
                            <td>{r.name}</td>
                            <td>
                              <span className={`sv-dot-st sv-dot-st--${r.stType}`}>{r.st}</span>
                            </td>
                            <td className="mono">
                              <span className="sv-bar">
                                <i
                                  style={{
                                    width: `${r.pct}%`,
                                    background:
                                      r.stType === 'ok'
                                        ? '#10b981'
                                        : r.stType === 'warn'
                                          ? '#f59e0b'
                                          : '#ef4444'
                                  }}
                                />
                              </span>
                              {r.pct}% ({r.frac})
                            </td>
                            <td className="mono">{r.prom}</td>
                            <td className="mono">
                              {r.ord} ord / {r.rec} rec
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {activeTab === 'periodos' && (
                <div className="sv-sheet">
                  <div className="sv-sheet-head">
                    <div>
                      <div className="sv-sheet-kicker">ACOMODO DE PERIODOS ACADÉMICOS · HOJA A3</div>
                      <div className="sv-sheet-title">
                        Expediente 00415024 · Salgado Ruiz Diego (Demo) · 44 registros
                      </div>
                    </div>
                    <div className="sv-top-actions">
                      <span className="sv-btn-ghost">Guardar cambios</span>
                      <span className="sv-btn-ghost">Descargar Hoja 3</span>
                    </div>
                  </div>

                  <table className="sv-table">
                    <thead>
                      <tr>
                        <th>Num</th>
                        <th>Nivel</th>
                        <th>Periodo</th>
                        <th>SEP</th>
                        <th>Subj</th>
                        <th>Crse</th>
                        <th>Materia</th>
                        <th>Cal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PERIODOS_DEMO.map((p) => (
                        <tr key={p.num}>
                          <td className="mono">{p.num}</td>
                          <td className="mono" style={{ color: '#0284c7' }}>
                            {p.nivel}
                          </td>
                          <td className="mono">{p.per}</td>
                          <td className="mono">{p.sep}</td>
                          <td className="mono">{p.subj}</td>
                          <td className="mono">{p.crse}</td>
                          <td>{p.mat}</td>
                          <td className="mono">{p.cal}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
