# COLTECH Hub

Website for Colombians at Georgia Tech. Free to run, no servers to maintain.

| Page | What it does |
|---|---|
| `index.html` | Public bilingual site (ES/EN): mission, events, board, newcomer guide, join form |
| `guide.html` | One page per newcomer-guide topic, e.g. `guide.html?t=vivienda`. Built from `config.js` |
| `checkin.html` | Opened by scanning an event QR. Members check in with their GT email |
| `officers.html` | Officer key required. Create an event and get its QR, see the dashboard |
| `config.js` | **The only file officers normally edit:** texts, events, board, links |
| `apps-script/Code.gs` | Backend that lives inside COLTECH's Google Sheet |

All data (members, events, attendance) lives in **one Google Sheet owned by COLTECH**. Officers can open it directly. The website only sends rows to it, and the dashboard only receives totals.

## Setup (about 20 minutes, once)

### 1. Create the Sheet
Use a COLTECH Google account, not a personal one, so the next board inherits it. Create a blank Google Sheet named **COLTECH Data**.

### 2. Add the backend
1. In the Sheet: **Extensions → Apps Script**. Delete what's there and paste all of `apps-script/Code.gs`. Save.
2. Choose the `setup` function in the toolbar and click **Run**. Approve the permissions; it only touches this Sheet.
3. Open **Execution log**. Copy the line `Officer key: …`. This is the password for `officers.html`; share it only with the board.
4. Click **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone** (needed so the forms work without logging in)
5. Copy the **Web app URL** (ends in `/exec`).

### 3. Connect the site
Open `site/config.js` and paste the URL into `scriptUrl: ""`. Fill in links, mission, events and board while you're there. Anything starting with `TODO` shows as a highlighted placeholder until you replace it.

### 4. Publish the site (GitHub Pages, free)
The live repo is https://github.com/daga280206-tech/coltech-site and the site is at https://daga280206-tech.github.io/coltech-site/.

1. Push this whole folder to a GitHub repo (e.g. `coltech-site`).
2. Go to **Settings → Pages → Source: GitHub Actions**. The workflow in `.github/workflows/pages.yml` publishes the `site/` folder on every push to `main`, so there's nothing else to do.
3. Your site will be at `https://<user>.github.io/coltech-site/`. You can add a custom domain later.

### 5. Test it
1. Open `officers.html` and unlock it with the officer key.
2. Create a test event dated today.
3. Scan the QR with your phone and check in.
4. Check that a row appears in the Sheet's **Attendance** tab and the dashboard updates. Delete the test rows afterwards.

## At each event
Open `officers.html`, create the event, and print or display the QR. Members scan it and check in. They don't need an account, and their phone remembers their info for next time. Check-in opens 6 hours before the event date and closes at the end of the next day.

## Changing things
- **New event on the public site:** add it to `events` in `config.js`. Events with past dates hide themselves.
- **New board:** edit `board` in `config.js`, then run `rotateAdminKey` in Apps Script and share the new key.
- **Board photos:** put a square photo (about 480×480, `.webp`, `.jpg` or `.png`) in `site/board/` and add `photo: "board/name.webp"` to that person in `config.js`. Without a photo, the card shows their initials.
- **Events from GT Engage:** public, approved events COLTECH publishes on Engage appear on the homepage by themselves (upcoming ones in the list, the last three as photo cards). The backend reads them from Engage every 30 minutes (`engageEvents()` in `apps-script/Code.gs`; COLTECH's Engage id is `ENGAGE_ORG_ID`). Only add an event to `events` in `config.js` if it is not on Engage. This uses the search Engage's own website uses, not an official API: if Engage changes it, the site just shows the `config.js` events.
- **Newcomer guide:** each topic in `guide` gets its own page at `guide.html?t=<id>` (for example `…/coltech-site/guide.html?t=vivienda`). The homepage card shows the short summary (`es`/`en`). On the topic page, `more` is the text (a line starting with `## ` is a heading, lines starting with `- ` become a bulleted list), `places` are cards with hours and a directions link, and `links` are the official sources shown on the side. To add a topic, copy one block in `config.js` and give it a new `id`; don't change an `id` once you've shared its link.
- **Keeping the guide accurate:** hours, prices and rules change. Each topic has `checked: "YYYY-MM"`, shown on the page as the date the facts were last checked. Re-check a topic's sources at least once a semester (especially visa and work rules on the OIE pages, and restaurant hours) and update the date. For anything about visas or work permission, point people to the Office of International Education (OIE).
- **Backend code changes:** after editing `Code.gs`, go to **Deploy → Manage deployments → Edit → Version: New version**. This keeps the same URL. Or use clasp (below).

## Backend changes with clasp (optional, for whoever codes)
The Sheet and script belong to the COLTECH Google account. `.clasp.json` links `apps-script/` to that script, so you can edit `Code.gs` here and push it from a terminal instead of pasting into the editor.

One-time setup on a new computer:
1. Install Node.js, then run `npm install -g @google/clasp`.
2. While signed in to the COLTECH account, turn on **Google Apps Script API** at https://script.google.com/home/usersettings.
3. Run `clasp login` and sign in as the COLTECH account.

Each change, from this folder:
1. Test first on a copy of the Sheet (see CLAUDE.md).
2. `clasp push` uploads `Code.gs` and `appsscript.json`. The live site doesn't use the new code yet.
3. `clasp update-deployment AKfycbwzUarlqHi0UClJt4zYzFK1OOmCZniuURW-9h-NC80UR0epWn8o0tsBJ2LuVZreVNvISw -d "what changed"` makes the live site use it. The URL stays the same.

Use `clasp list-deployments` if you ever need the ID again (it's the one that isn't `@HEAD`).

## Security notes
- Only aggregate numbers leave the Sheet through the website. Names and emails are visible only to people the Sheet is shared with.
- Event codes are random, and check-in only works during the event window. That stops most fake check-ins, but anyone holding the QR link during the event could still check in with any @gatech.edu address.
- The officer key is a shared password. Rotate it when the board changes.
- Text that looks like a spreadsheet formula is neutralized before it's saved.
- Member logins are not built yet (planned for a later version).
