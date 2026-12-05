import React from 'react';

/* Client video slot: place the final MP4 at public/media/beneficiarios.mp4
   and an optional poster frame at public/media/beneficiarios-poster.jpg */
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

        {/* Client slot: public/media/beneficiarios.mp4 */}
        <div className="video-slot">
          <video
            className="video-slot__media"
            controls
            playsInline
            preload="metadata"
            poster="/share.jpg"
            aria-label="Video de testimonios de beneficiarios de SACVE UNID"
          >
            <source src="/media/beneficiarios.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}

