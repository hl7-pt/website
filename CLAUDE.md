# HL7 Portugal website

Jekyll site for the HL7 Portugal association. Deployed by GitHub Actions (`.github/workflows/jekyll.yml`) with `bundle exec jekyll build`, so custom plugins in `_plugins/` run in production.

**Pending work before going live is in [TODO.md](TODO.md).** Read it at the start of a session, tick items off as they are done, and add any new loose end there instead of leaving it only in chat.

## Commands

- Build: `bundle exec jekyll build -q`
- Serve: `bundle exec jekyll serve --port 4000`. Restart it after adding or changing anything in `_plugins/`, because plugins only load at startup.
- Tests: `node tests/carousel.test.cjs` (3 must pass).
- A task is done only after build, tests, and a look at the affected pages at 1440px and 390px with no horizontal scroll (`scrollWidth <= innerWidth`).
- Delete temporary screenshot or inspector output (`.playwright-mcp/`, `.taste-skill/`) when finished. Never commit unless asked.

## Site copy (Portuguese from Portugal)

All visible text is PT-PT, never Brazilian Portuguese. Use these terms everywhere:

| Use | Not |
|---|---|
| **o** HL7 Portugal (do, no, ao) | a HL7 Portugal |
| sócio(s) | associado, membro (paying members) |
| standards (HL7, FHIR) | padrões, normas; keep "norma" only for normative documents such as ISO 9834 |
| Quotas | Anuidades (the URL stays `/pages/anuidades/`) |
| formal address: "preencha", "consulte" | "preenche", "envia" |
| `80 €` (space before €) | `80€`, `80 EUR` |
| dates `dd.mm.aaaa` | `dd-mm-aaaa`, `aaaa-mm-dd` |
| sentence case in titles; lowercase months and languages ("abril", "inglês") | Title Case |

- Link text says where it goes. Never "clique aqui".
- Do not put internal notes (paths, "substituir por…") on public pages. Put them in TODO.md.
- Leave `pages/regulamento-interno.md` and `pages/privacy-notice.md` untouched: they are legal texts with their own wording.
- Never invent benefits, numbers or claims about the association. Ask, or add a **[dados]** item to TODO.md.

## Posts (`_posts/`)

- Posts are LinkedIn posts. Keep their text as written: do not translate (for example the IHTC post stays in English) and do not edit emoji in the body. The news lists strip emoji from excerpts with the `strip_emoji` filter (`_plugins/strip_emoji.rb`).
- `image:` paths in front matter must start with `/`, or og:image breaks.
- Do not set an image default in `_config.yml`. The og fallback lives in `_layouts/default.html`, because `post.image` also drives the post hero image and the news thumbnails.
- Keep `date` as the original date; use `last_modified_at` and `revisions` for edits.

## Design

- One typeface: Source Sans 3, self-hosted in `assets/fonts/`. Red `#c8102e` is for actions and the HL7 hub only.
- Logo: `assets/images/logo-hl7pt.png` (tightly cropped). `affiliate.png` stays only for JSON-LD and `_config.yml` `logo`.
- No hairline dividers, gradients, or shadows on things at rest. Separate with space or a tone step; cards are flat `#f5f6f8`. Shadows and borders are allowed only on overlays (dropdown, open mobile menu), marked `taste-skill-ignore`. Tables may keep their lines.
- Homepage styles are scoped under `.home`, `.home-*` and `.interop-*`. The news list (`.news-list`, `.news-item`) is shared with `pages/noticias.md`.
- Homepage animation (`assets/js/interop.js`): six systems exchange data through the HL7 hub. It pauses when off-screen, when the tab is hidden, and with reduced motion; clicking it toggles pause. No separate pause button.
- The owner rejected code-like panels (v2/FHIR message mock-ups) as dated. Prefer illustrations of the subject over code.
- The owner chose not to add stock photos, a larger hero headline, or scroll entrance animations (taste-skill "option A").

## Data (`_data/`)

- Edited by hand. The data-refresh workflow only writes `_data/data_status.yml`.
- `direcao.yml`: board members, photos and LinkedIn URLs. `anuidades.yml`: quota table. `documentos_publicos.yml`: public documents. `index_ctas.yml`: homepage calls to action (the one with `destaque: true` is the membership form). `ferramentas.yml`: the Ferramentas link directory (sections, link, one-line description); check that every URL opens before adding it.

## Ask first

- Deleting files, including the unused carousel code (`assets/js/main.js` carousel part, `tests/carousel.test.cjs`, `_data/carousel.yml`).
- Changing permalinks, the domain (`url` in `_config.yml`), or anything about deployment.
