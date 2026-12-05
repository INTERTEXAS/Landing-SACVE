import React from 'react';

export default function BeneficiariesSection() {
  return (
    <section className="section bg-mist" id="beneficiarios" aria-labelledby="beneficiarios-h">
      <div className="wrap">
        <div className="grid">
          <h2 className="span-5" id="beneficiarios-h">
            Beneficiarios
          </h2>
          <div className="span-6 start-7 stack-4">
            <p className="t-lead muted">
              Coordinación Académica, Control Escolar y estudiantes de UNID en proceso de Estadía
              Empresarial cuentan con dictámenes claros y trazables en minutos.
            </p>
          </div>
        </div>

        <div className="video-slot">
          <iframe
            className="video-slot__media"
            src="https://www.youtube.com/embed/7e8OX3BHSk8"
            title="Video de testimonios de beneficiarios de SACVE UNID"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            aria-label="Video de testimonios de beneficiarios de SACVE UNID"
          />
        </div>
      </div>
    </section>
  );
}

