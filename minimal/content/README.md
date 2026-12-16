# Site content

Everything the site says lives in `content.json`; every image lives in `images/`.
Edit these and the site updates (`npm run dev` reloads live; `npm run build` for the final site).
No code changes are needed.

- **Images:** drop a file into `images/` and refer to it by filename (e.g. `"logo": "tulane.png"`).
  Use `""` for no image; a plain circle is shown instead.
- **Hide anything without deleting it:** add `"hidden": true` to any list item
  (a contact row, badge, position, publication, repo…). Remove it to bring the item back.
  The phone number is hidden this way.
- **Comments:** JSON has no comments, so any key starting with `//` is ignored.
  `site["//font"]` keeps the previous font (Source Serif 4); swap it with `site.font` to switch back.
- **Font:** `site.font.family` is any CSS font list. Roboto and Source Serif 4 are bundled with the site.
  For any other font, also set `site.font.stylesheet` to its stylesheet URL (e.g. from Google Fonts).
- **Links with an empty `href`** are not shown (e.g. the NeurIPS link until the proceedings page exists).
- **Lists** (paragraphs, bullets, skills, positions, repos…) can have any number of entries,
  in the order you want them shown. Empty lists and empty strings are simply hidden.
- **Project images** are cropped to fill their card. `imageFocus` picks the part that stays visible:
  `"center"`, `"top"`, `"bottom"`, `"left"`, `"right"`, or a point like `"50% 30%"` (horizontal, vertical).
- **`{count}`** in `experience.loadMoreLabel` is replaced with the number of earlier positions.

| Section | What it controls |
|---|---|
| `site` | Browser tab title, search description, font, "last updated" and dark/light toggle labels |
| `profile` | Sidebar: photo, fun fact on its back, name, `roles`, department, institution, advisor, and the button `links` (`icon` is `email`, `linkedin`, `github` or `resume`; `text` is the button label; `copy` copies text instead of opening a link; `download` saves the file under that name instead of opening it, for files in `minimal/public/` such as the resume PDF) |
| `contact` | `sections`: the sidebar blocks under the buttons, in order (Interests, Office, Collaborate…). Each has a `label`, optional `text`, and `values` (lines, each optionally a link); `inline: true` joins lines with dots. Also the "Copied!" message |
| `about` | Opening biography paragraphs and the dated list beside them |
| `research` | Summary, interest tags, `publications` (with optional links and BibTeX), and `current` research: field, title, `started`, status, summary, methods |
| `experience` | `positions` are always shown; `earlier` appear behind the "Load more" button |
| `education` | Schools, degrees, and highlights |
| `projects` | GitHub username, which repos to show and their images. `demo` is `true` (GitHub Pages), a URL, or `false` |
