import React from 'react';
import { ArrowIcon } from './Navbar';

const FAQS = [
  {
    q: '¿Procesa kárdex escaneados o fotografías?',
    a: 'No. La lectura se realiza con PDF.js sobre el texto nativo del PDF exportado desde Banner y no incluye OCR para documentos escaneados.'
  },
  {
    q: '¿El dictamen autoriza automáticamente la estadía o titulación?',
    a: 'No. SACVE calcula avance curricular, adeudos y materias omitidas; la autorización institucional de estadía, grado o titulación requiere revisión académica.'
  },
  {
    q: '¿Los expedientes de alumnos se envían al modelo Gemini?',
    a: 'No. Las consultas de alumnos, carreras y ciclos se resuelven en el servidor contra Neon PostgreSQL; Gemini se usa solo para orientación conceptual.'
  },
  {
    q: '¿Cuánto tiempo se conservan los expedientes recientes?',
    a: 'La barra lateral sincroniza hasta cinco expedientes recientes por usuario en Neon PostgreSQL y los purga automáticamente al superar tres días.'
  },
  {
    q: '¿Quién puede iniciar sesión en SACVE?',
    a: 'Personal con cuenta institucional @unid.mx mediante Microsoft Entra ID, además de sesiones temporales de plenaria de dos horas con rol COORDINADOR.'
  }
];

export default function FaqSection() {
  return (
    <section className="section" id="preguntas" aria-labelledby="preguntas-h">
      <div className="wrap">
        <div className="grid">
          <div className="span-5 stack-4">
            <h2 id="preguntas-h">Preguntas frecuentes</h2>
            <p className="muted">
              Alcance técnico, retención de datos y requisitos de operación de SACVE para
              Coordinación Académica UNID.
            </p>
            <p>
              <a
                className="link"
                href="https://github.com/INTERTEXAS/SACVE-UNID"
                target="_blank"
                rel="noreferrer"
              >
                Abrir documentación en GitHub <ArrowIcon />
              </a>
            </p>
          </div>
          <div className="faq span-6 start-7">
            {FAQS.map((item) => (
              <div className="faq__item" key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

