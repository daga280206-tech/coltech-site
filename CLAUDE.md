# COLTECH Hub: notes for Claude Code

Website for COLTECH (Colombians at Georgia Tech), a student org founded by Daniel Gomez. See README.md for setup.

## Architecture
- `site/`: a static site hosted on GitHub Pages. No build step and no framework: plain HTML, CSS and JS.
  - `config.js`: the **only** file officers edit (texts, events, board, links). Keep it that way. Content belongs here, not in the HTML.
  - `index.html` is the public page, `guide.html?t=<id>` is one page per newcomer-guide topic (built from `guide` in config.js), `checkin.html` is the QR check-in page, `officers.html` holds event creation and the dashboard.
- `apps-script/Code.gs`: the backend, a Google Apps Script bound to COLTECH's Google Sheet (tabs Members, Events, Attendance). The site POSTs JSON as `text/plain` to avoid CORS preflight.

## Rules
- Bilingual: every user-facing string exists in Spanish (`es`) and English (`en`). Spanish is the default.
- Privacy: names and emails never leave the Sheet through the site. `stats()` returns aggregates only.
- Officers who maintain this after Daniel may not code. Prefer simple over clever and avoid new dependencies.
- Escape any value that came from the Sheet or from users before inserting it into HTML.
- In Apps Script, neutralize leading `= + - @` before writing user text to the Sheet (`clean()`).
- Member logins are **not** built yet. They're planned later (likely Supabase Auth), so don't add auth ad hoc.

## Testing
- Serve the site locally with `python3 -m http.server -d site 8000`.
- The backend only runs inside Google. Use a test copy of the Sheet with its own deployment URL when changing Code.gs.
