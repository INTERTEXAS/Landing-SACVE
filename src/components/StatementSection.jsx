import React from 'react';

export default function StatementSection() {
  return (
    <section className="section bg-band" id="alcance" aria-labelledby="alcance-h">
      <div className="wrap">
        <div data-moment="liquid-type" className="section-head" style={{ maxWidth: 'none' }}>
          <h2 id="alcance-h" className="mo-lt__type">
            Acreditar el mapa no autoriza la titulación
          </h2>
          <p className="measure">
            SACVE separa el avance curricular de la elegibilidad para Estadía Empresarial y de los
            requisitos administrativos pendientes. El dictamen respalda a Coordinación Académica; la
            autorización de grado o estadía permanece bajo revisión institucional.
          </p>
        </div>

        <div className="grid alcance-facts">
          <div className="span-4">
            <p className="t-stat">9 códigos</p>
            <p className="t-small muted">
              ORD, REC, RE, CURSANDO, RECURSANDO, ADEUDO, OMITIDA, PENDIENTE y OU
            </p>
          </div>
          <div className="span-4">
            <p className="t-stat">2 hojas A4</p>
            <p className="t-small muted">
              Dictamen oficial horizontal con mapa de ejecución y cédula de auditoría
            </p>
          </div>
          <div className="span-4">
            <p className="t-stat">5 recientes</p>
            <p className="t-small muted">
              Sincronizados por usuario en Neon PostgreSQL con purga automática a los 3 días
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

