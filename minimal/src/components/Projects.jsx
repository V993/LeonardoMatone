import { useEffect, useState } from 'react';
import { Marked } from 'marked';
import DOMPurify from 'dompurify';
import content, { image } from '../content';
import { Section } from './Sections';

const { projects } = content;
const { labels } = projects;
const USER = projects.githubUser;
const API = 'https://api.github.com';
const JSON_HEADERS = { headers: { Accept: 'application/vnd.github+json' } };
const LANG_COLORS = {
  Python: '#3572A5',
  HTML: '#e34c26',
  JavaScript: '#f1e05a',
  'C++': '#f34b7d',
  'Jupyter Notebook': '#DA5B0B',
};

const isRelative = (url) => url && !/^(?:[a-z]+:|#|\/\/)/i.test(url);

// Render a README with relative links and images resolved against the repo.
function renderReadme(markdown, repo) {
  const marked = new Marked({
    walkTokens(token) {
      if (token.type === 'image' && isRelative(token.href)) {
        token.href = `https://raw.githubusercontent.com/${USER}/${repo}/HEAD/${token.href.replace(/^\.?\//, '')}`;
      } else if (token.type === 'link' && isRelative(token.href)) {
        token.href = `https://github.com/${USER}/${repo}/blob/HEAD/${token.href.replace(/^\.?\//, '')}`;
      }
    },
  });
  return DOMPurify.sanitize(marked.parse(markdown));
}

function useGithub() {
  const [state, setState] = useState({ status: 'loading', profile: null, repos: [] });
  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetch(`${API}/users/${USER}`, JSON_HEADERS),
      fetch(`${API}/users/${USER}/repos?per_page=100&sort=updated`, JSON_HEADERS),
    ])
      .then(async ([p, r]) => {
        if (!p.ok || !r.ok) throw new Error('GitHub request failed');
        const [profile, repos] = await Promise.all([p.json(), r.json()]);
        if (!cancelled) setState({ status: 'ready', profile, repos });
      })
      .catch(() => !cancelled && setState({ status: 'error', profile: null, repos: [] }));
    return () => {
      cancelled = true;
    };
  }, []);
  return state;
}

function Stats({ profile, repos }) {
  const sum = (key) => repos.reduce((acc, r) => acc + (r[key] ?? 0), 0);
  const parts = [
    [profile.public_repos, labels.stats.repos],
    [sum('stargazers_count'), labels.stats.stars],
    [profile.followers, labels.stats.followers],
    [sum('forks_count'), labels.stats.forks],
    [sum('watchers_count'), labels.stats.watchers],
  ];
  return (
    <p className="muted">
      {parts.map(([n, label]) => `${n} ${label}`).join(' · ')} ·{' '}
      <a href={`https://github.com/${USER}`}>github.com/{USER}</a>
    </p>
  );
}

function Readme({ repo }) {
  const [state, setState] = useState({ status: 'loading', html: '' });
  useEffect(() => {
    let cancelled = false;
    fetch(`${API}/repos/${USER}/${repo}/readme`, { headers: { Accept: 'application/vnd.github.raw' } })
      .then((r) => {
        if (r.status === 404) return '';
        if (!r.ok) throw new Error('README request failed');
        return r.text();
      })
      .then((md) => !cancelled && setState({ status: md ? 'ready' : 'empty', html: md ? renderReadme(md, repo) : '' }))
      .catch(() => !cancelled && setState({ status: 'error', html: '' }));
    return () => {
      cancelled = true;
    };
  }, [repo]);

  if (state.status === 'loading') return <p className="muted readme">{labels.readmeLoading}</p>;
  if (state.status === 'error') return <p className="muted readme">{labels.readmeError}</p>;
  if (state.status === 'empty') return <p className="muted readme">{labels.readmeEmpty}</p>;
  return <div className="readme" dangerouslySetInnerHTML={{ __html: state.html }} />;
}

// "demo" in content.json may be true (use the repo's GitHub Pages site), a URL, or false.
const demoUrlFor = (item, name) =>
  typeof item.demo === 'string' ? item.demo : item.demo ? `https://${USER.toLowerCase()}.github.io/${name}` : null;

function ProjectCard({ item, repo }) {
  const [open, setOpen] = useState(false);
  const name = repo?.name ?? item.repo;
  const codeUrl = repo?.html_url ?? `https://github.com/${USER}/${item.repo}`;
  const demoUrl = demoUrlFor(item, name);
  const created = repo?.created_at
    ? new Date(repo.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    : null;
  const img = image(item.image);
  const language = repo?.language;

  return (
    <li className={`project${open ? ' is-open' : ''}`}>
      {/* The title link stretches over this whole block, so the card is one click target. */}
      <div className="card-main">
        {img ? (
          <div className="project-image">
            <img src={img} alt="" loading="lazy" style={{ objectPosition: item.imageFocus || 'center' }} />
          </div>
        ) : null}
        <div className="project-body">
          <div className="entry-head">
            <span>
              <a className="card-link" href={demoUrl ?? codeUrl}>
                {name.replace(/[-_]/g, ' ')}
              </a>
              {language ? (
                <span className="muted">
                  {' · '}
                  <span className="lang-dot" style={{ background: LANG_COLORS[language] ?? 'var(--muted)' }} />
                  {language}
                </span>
              ) : null}
              {repo ? <span className="muted">{` · ★ ${repo.stargazers_count}`}</span> : null}
            </span>
            {created ? <span className="date">{created}</span> : null}
          </div>
          <p className="project-desc">{repo?.description || labels.descriptionFallback}</p>
          <p className="project-links">
            <a href={codeUrl} className="bracket">
              [{labels.code}]
            </a>
            {demoUrl ? (
              <a href={demoUrl} className="bracket">
                [{labels.demo}]
              </a>
            ) : null}
            <button
              type="button"
              className="text-button bracket"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
            >
              [{open ? labels.hideReadme : labels.readme}]
            </button>
          </p>
        </div>
      </div>
      {open ? <Readme repo={name} /> : null}
    </li>
  );
}

export default function Projects() {
  const { status, profile, repos } = useGithub();
  const byName = Object.fromEntries(repos.map((r) => [r.name.toLowerCase(), r]));

  return (
    <Section id="projects" title={projects.title}>
      <p>{projects.description}</p>
      {status === 'loading' ? <p className="muted">{labels.syncing}</p> : null}
      {status === 'error' ? <p className="muted">{labels.error}</p> : null}
      {status === 'ready' ? <Stats profile={profile} repos={repos} /> : null}
      <ul className="projects">
        {projects.repos.map((item) => (
          <ProjectCard key={item.repo} item={item} repo={byName[item.repo.toLowerCase()]} />
        ))}
      </ul>
    </Section>
  );
}
