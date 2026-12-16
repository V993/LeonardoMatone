import { useState } from 'react';
import content, { image, fill } from '../content';
import { useTheme } from '../useTheme';
import Icon from './Icons';

const { profile, contact, site } = content;

function FlipPhoto() {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      className={`photo${flipped ? ' is-flipped' : ''}`}
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={profile.photoAlt}
    >
      <span className="photo-inner">
        <img className="photo-front" src={image(profile.photo)} alt="" />
        <span className="photo-back">
          <span className="photo-fact">{profile.funFact}</span>
          <span className="photo-hint">{profile.flipHint}</span>
        </span>
      </span>
    </button>
  );
}

// Labelled icon buttons. Email copies the address instead of opening a mailto: page;
// the button's own text briefly changes to confirm.
function IconLinks() {
  const [copied, setCopied] = useState(null);
  const [failed, setFailed] = useState('');
  if (!profile.links?.length) return null;

  const copy = async (link) => {
    try {
      await navigator.clipboard.writeText(link.copy);
      setCopied(link.label);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      setFailed(fill(contact.copyFailedLabel, { value: link.copy }));
    }
  };

  return (
    <div className="icon-links">
      <ul>
        {profile.links.map((l) => {
          const inner = (
            <>
              <Icon name={l.icon} />
              <span aria-live={l.copy ? 'polite' : undefined}>{copied === l.label ? contact.copiedLabel : l.text}</span>
            </>
          );
          return (
            <li key={l.label}>
              {l.copy ? (
                <button type="button" className="icon-button" onClick={() => copy(l)} aria-label={l.label} title={l.copy}>
                  {inner}
                </button>
              ) : (
                <a className="icon-button" href={l.href} download={l.download} aria-label={l.label} title={l.download ? l.label : l.href}>
                  {inner}
                </a>
              )}
            </li>
          );
        })}
      </ul>
      {/* Only shown if the browser refuses clipboard access, so the address can be copied by hand. */}
      {failed ? <p className="icon-status">{failed}</p> : null}
      {/* Icons don't print, so list the addresses as text on paper. */}
      <p className="print-only">
        {profile.links.filter((l) => !l.download).map((l) => (l.copy ?? l.href).replace(/^mailto:|^https?:\/\/(www\.)?/g, '')).join(' · ')}
      </p>
    </div>
  );
}

const Value = ({ value }) => (value.href ? <a href={value.href}>{value.text}</a> : <>{value.text}</>);

// A sidebar section: small-caps label, optional short paragraph, then its values,
// each on its own line (or joined with dots when "inline": true).
function SidebarSection({ section }) {
  const values = (section.values ?? []).map((v, i) => <Value key={i} value={v} />);
  const lines = section.inline
    ? values.flatMap((v, i) => (i ? [' · ', v] : [v]))
    : values.flatMap((v, i) => (i ? [<br key={`br${i}`} />, v] : [v]));
  return (
    <section className="side-section">
      <h2 className="side-label">{section.label}</h2>
      {section.text ? <p className="side-text">{section.text}</p> : null}
      {lines.length ? <p className="side-lines">{lines}</p> : null}
    </section>
  );
}

export default function Sidebar() {
  const { theme, toggle } = useTheme();
  return (
    <aside className="sidebar">
      <FlipPhoto />

      <h1 className="name">{profile.name}</h1>
      <div className="title-block">
        {profile.roles?.length ? (
          <p className="roles">
            {profile.roles.map((r) => (
              <span key={r}>{r}</span>
            ))}
          </p>
        ) : null}
        <p className="org">
          {profile.department ? <span>{profile.department}</span> : null}
          {profile.institution ? <span>{profile.institution}</span> : null}
        </p>
        {profile.advisor ? (
          <p className="advisor">
            <span className="advisor-label">{profile.advisor.label}</span>{' '}
            {profile.advisor.href ? <a href={profile.advisor.href}>{profile.advisor.name}</a> : profile.advisor.name}
          </p>
        ) : null}
      </div>

      <IconLinks />

      {/* Sections share the remaining height evenly, so the sidebar has no dead space at the bottom. */}
      {contact.sections?.length ? (
        <div className="side-sections">
          {contact.sections.map((section) => (
            <SidebarSection key={section.label} section={section} />
          ))}
        </div>
      ) : null}

      <div className="sidebar-foot">
        <button type="button" className="text-button" onClick={toggle}>
          {theme === 'dark' ? site.lightModeLabel : site.darkModeLabel}
        </button>
        <span>
          {site.lastUpdatedLabel} {__LAST_UPDATED__}
        </span>
      </div>
    </aside>
  );
}
