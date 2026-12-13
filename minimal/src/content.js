// All site text lives in /content/content.json and all images in /content/images.
// Components read from here; nothing user-facing is hard-coded in them.
//
// Two "comment out" conventions are applied before anything renders:
//   - keys starting with "//" are ignored (JSON has no comments)
//   - list items with "hidden": true are dropped
import raw from '../content/content.json';

const clean = (value) => {
  if (Array.isArray(value)) {
    return value.filter((item) => !(item && typeof item === 'object' && item.hidden === true)).map(clean);
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([key]) => !key.startsWith('//'))
        .map(([key, v]) => [key, clean(v)])
    );
  }
  return value;
};

const content = clean(raw);

const imageModules = import.meta.glob('../content/images/*', { eager: true, query: '?url', import: 'default' });
const images = Object.fromEntries(
  Object.entries(imageModules).map(([path, url]) => [path.split('/').pop(), url])
);

// Resolve an image filename from content.json (e.g. "tulane.png") to a URL.
export const image = (name) => (name ? images[name] ?? null : null);

// Fill "{key}" placeholders in a label, e.g. "Load more ({count})".
export const fill = (label, values) => label.replace(/\{(\w+)\}/g, (_, k) => values[k] ?? '');

// Apply site.font: "family" is any CSS font-family; "stylesheet" optionally loads a
// web font (e.g. a Google Fonts URL). Roboto and Source Serif 4 are bundled locally.
export function applyFont() {
  const font = content.site.font;
  if (!font) return;
  if (font.stylesheet) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = font.stylesheet;
    document.head.appendChild(link);
  }
  if (font.family) document.documentElement.style.setProperty('--font-body', font.family);
}

export default content;
