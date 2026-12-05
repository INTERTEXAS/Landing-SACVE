import React from 'react';

/* Listo para recibir fotos en public/media/creadores/ y correos reales de cada creador */
const CREATORS = [
  {
    id: 'scott',
    initials: 'SC',
    name: 'Scott',
    role: 'Frontend Developer - Chatbot Developer',
    photo: '/media/creadores/scott.jpg',
    pos: 'center 20%',
    email: ''
  },
  {
    id: 'malz',
    initials: 'MD',
    name: 'MALZ.DEV',
    role: 'Frontend Developer - Backend Developer',
    photo: '/media/creadores/malz.jpg',
    pos: 'center 12%',
    email: ''
  },
  {
    id: 'bary',
    initials: 'BA',
    name: 'BARY',
    role: 'Ingeniero de QA - Editor',
    photo: '/media/creadores/bary.jpg',
    pos: 'center 24%',
    email: ''
  }
];

export default function CreatorsSection() {
  return (
    <section className="section ground-surface" id="creadores" aria-labelledby="creadores-h">
      <div className="wrap">
        <div className="grid">
          <h2 className="span-5" id="creadores-h">
            Creadores
          </h2>
          <div className="span-6 start-7 stack-4">
            <p className="t-lead muted">
              Equipo responsable del diseño, motor de auditoría y plataforma web de SACVE para
              Coordinación Académica UNID.
            </p>
          </div>
        </div>

        <div className="grid creators-grid">
          {CREATORS.map((person) => (
            <article className="creator-card span-4" key={person.id}>
              <div className="creator-card__media">
                {person.photo ? (
                  <img
                    className="creator-card__img"
                    src={person.photo}
                    alt={`Fotografía de ${person.name}`}
                    style={person.pos ? { objectPosition: person.pos } : undefined}
                    loading="lazy"
                  />
                ) : (
                  <div className="creator-card__placeholder" aria-hidden="true">
                    <span>{person.initials}</span>
                  </div>
                )}
              </div>
              <div className="creator-card__body">
                <h3>{person.name}</h3>
                <p className="muted">{person.role}</p>
                {person.email && (
                  <p className="creator-card__mail">
                    <a className="link" href={`mailto:${person.email}`}>
                      {person.email}
                    </a>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

