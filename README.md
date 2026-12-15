# COLTECH Hub

Website for Colombians at Georgia Tech. Free to run, no servers to maintain.

| Page | What it does |
|---|---|
| `index.html` | Public bilingual site (ES/EN): mission, events, board, newcomer guide, join form |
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
1. Create a GitHub repo (e.g. `coltech-site`) and upload the contents of the `site/` folder to it.
2. Go to **Settings → Pages → Source: Deploy from a branch → main / (root)**.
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
- **Backend code changes:** after editing `Code.gs`, go to **Deploy → Manage deployments → Edit → Version: New version**. This keeps the same URL.

## Security notes
- Only aggregate numbers leave the Sheet through the website. Names and emails are visible only to people the Sheet is shared with.
- Event codes are random, and check-in only works during the event window. That stops most fake check-ins, but anyone holding the QR link during the event could still check in with any @gatech.edu address.
- The officer key is a shared password. Rotate it when the board changes.
- Text that looks like a spreadsheet formula is neutralized before it's saved.
- Member logins are not built yet (planned for a later version).
