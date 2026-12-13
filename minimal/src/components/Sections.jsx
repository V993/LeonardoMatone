import { useState } from 'react';
import content, { image, fill } from '../content';

const { about, research, experience, education } = content;

function Logo({ src }) {
  const url = image(src);
  return url ? <img className="logo" src={url} alt="" /> : <span className="logo" aria-hidden="true" />;
}

export function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      {title ? <h2>{title}</h2> : null}
      {children}
    </section>
  );
}

const Chips = ({ items, className = 'chip' }) =>
  items?.length ? (
    <p className="chips">
      {items.map((i) => (
        <span key={i} className={className}>
          {i}
        </span>
      ))}
    </p>
  ) : null;

const Bullets = ({ items }) =>
  items?.length ? (
    <ul>
      {items.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
  ) : null;

export function About() {
  return (
    <Section id="about">
      <div className="about-grid">
        <div className="bio">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>
        {about.timeline?.length ? (
          <ul className="timeline">
            {about.timeline.map((item) => (
              <li key={item.date + item.text.slice(0, 16)}>
                <span className="date">{item.date}</span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Section>
  );
}

function Publication({ pub }) {
  const [open, setOpen] = useState(false);
  return (
    <li>
      {pub.authors.replace(/\.$/, '')}. <span className="pub-title">{pub.title}</span>. <em>{pub.venue}</em>
      {pub.year && !pub.venue?.includes(pub.year) ? `, ${pub.year}` : ''}.{' '}
      {pub.links?.filter((l) => l.href).map((l) => (
        <a key={l.href} href={l.href} className="bracket">
          [{l.label}]
        </a>
      ))}
      {pub.bibtex ? (
        <button type="button" className="text-button bracket" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          [{research.bibLabel}]
        </button>
      ) : null}
      {open ? <pre className="bibtex">{pub.bibtex}</pre> : null}
    </li>
  );
}

export function Research() {
  return (
    <Section id="research" title={research.title}>
      <p>{research.summary}</p>
      <Chips items={research.interests} />
      {research.publications?.length ? (
        <>
          <h3>{research.publicationsTitle}</h3>
          <ol className="pubs">
            {research.publications.map((pub) => (
              <Publication key={pub.title} pub={pub} />
            ))}
          </ol>
        </>
      ) : null}
      {research.current?.length ? (
        <>
          <h3>{research.currentTitle}</h3>
          <ol className="pubs">
            {research.current.map((item) => (
              <CurrentProject key={item.title} item={item} />
            ))}
          </ol>
        </>
      ) : null}
    </Section>
  );
}

// Unpublished / ongoing work, written like a publication entry:
// Since <date>. Title. Field. Status. Summary. Methods.
function CurrentProject({ item }) {
  const when = item.started ? fill(research.startedLabel, { date: item.started }) : null;
  const strip = (t) => t.replace(/\.$/, '');
  return (
    <li>
      {when ? `${strip(when)}. ` : null}
      <span className="pub-title">{strip(item.title)}</span>.{' '}
      {item.field ? (
        <>
          <em>{item.field}</em>.{' '}
        </>
      ) : null}
      {item.status ? `${strip(item.status)}. ` : null}
      {item.summary ? `${strip(item.summary)}. ` : null}
      {item.methods?.length ? <span className="muted">{item.methods.join(', ')}.</span> : null}{' '}
      {item.links?.filter((l) => l.href).map((l) => (
        <a key={l.href} href={l.href} className="bracket">
          [{l.label}]
        </a>
      ))}
    </li>
  );
}

function Entry({ logo, title, subtitle, dates, children }) {
  return (
    <article className="entry">
      <Logo src={logo} />
      <div className="entry-body">
        <header className="entry-head">
          <span>
            <strong>{title}</strong>
            {subtitle ? <>, {subtitle}</> : null}
          </span>
          {dates ? <span className="date">{dates}</span> : null}
        </header>
        {children}
      </div>
    </article>
  );
}

function Position({ role }) {
  return (
    <Entry logo={role.logo} title={role.title} subtitle={role.organization} dates={role.dates}>
      {role.summary ? <p>{role.summary}</p> : null}
      <Bullets items={role.bullets} />
      <Chips items={role.skills} />
    </Entry>
  );
}

export function Experience() {
  const [showEarlier, setShowEarlier] = useState(false);
  const earlier = experience.earlier ?? [];
  return (
    <Section id="experience" title={experience.title}>
      {experience.positions.map((role) => (
        <Position key={role.title + role.organization} role={role} />
      ))}
      {earlier.length ? (
        <>
          {/* Rendered even when collapsed so the print view includes every role. */}
          <div id="earlier-positions" className={`earlier${showEarlier ? '' : ' is-collapsed'}`}>
            {earlier.map((role) => (
              <Position key={role.title + role.organization} role={role} />
            ))}
          </div>
          <button
            type="button"
            className="text-button load-more"
            onClick={() => setShowEarlier((v) => !v)}
            aria-expanded={showEarlier}
            aria-controls="earlier-positions"
          >
            {showEarlier ? experience.showFewerLabel : fill(experience.loadMoreLabel, { count: earlier.length })}
          </button>
        </>
      ) : null}
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title={education.title}>
      {education.schools.map((school) => (
        <Entry
          key={school.institution}
          logo={school.logo}
          title={school.institution}
          subtitle={school.location}
          dates={school.dates}
        >
          {school.degrees.map((d) => (
            <div key={d.title}>
              <p className="degree">{d.title}</p>
              <Bullets items={d.highlights} />
            </div>
          ))}
          {school.details ? <p>{school.details}</p> : null}
        </Entry>
      ))}
    </Section>
  );
}
