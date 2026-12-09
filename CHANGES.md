# Acacia Mail changes (7 Dec 2026)

- New Dashboard, first item in the sidebar and the page you land on after login. Same format as the Acacia Inventory / CRM dashboard: greeting, 7D / 30D / 90D / 12M / Custom range, Export (CSV) and Compose buttons, lime Unread card, Received, Sent and Starred cards, Mail activity chart (this period vs previous), dark Mail by folder panel with read rate, Unread messages, Recent activity, Top senders, Mailbox overview and Quick actions. Light and dark mode both work.
- Files changed: acacia-dashboard.js (new), script.js (Dashboard folder, lands on it after login, search from the dashboard jumps to All Mail), index.html (loads acacia-dashboard.js).
- The inbox, reader, composer, right panel and all other folders are untouched.

# Dashboard Inbox + Outbox, installable app (9 Dec 2026)

- Dashboard now has an **Inbox** panel (latest 6 messages, unread bold with a New tag) and an **Outbox** panel (messages waiting to send, with a red "Not sent" tag and the reason when sending failed). Outbox is also in Mail by folder, in Mailbox overview and in the Sent card footer. Layout is two rows of three cards.
- Acacia Mail is now installable (PWA): manifest.json, icon-192.png, icon-512.png, icon-maskable-512.png, theme-color and Apple meta tags in index.html. An Install app button shows on the home page and on the dashboard when the browser allows it (iPhone shows the Add to Home Screen steps). Home-screen shortcuts open Inbox and Outbox.
- No new JS file: acacia-mail-bridge.js also acts as the service worker (network-first cache, so new versions always win and the app opens offline). acacia-dashboard.js got the panels, install button and shortcut handling.
- Needs https (or localhost) to install.

# Settings is now a sub-module (9 Dec 2026)

- The Settings gear is removed from the top bar. Settings is now an item in the left sidebar after All Mail and opens as a full page in the main area, like Dashboard and the other sub-modules (no pop-up). The Close and Done buttons are gone; click any folder to leave it. Export settings and Reset defaults stay at the bottom.
- Files changed: index.html (top bar button removed, settings window became the #settingsPane page), script.js (Settings added to the folder list, settingsSync() shows the page), style.css (page styles).

# Inbox and Outbox cards on the dashboard top row (9 Dec 2026)

- The top row now has Unread, Inbox, Outbox, Received, Sent and Starred cards (three per row). Inbox shows the total and unread count; Outbox shows how many are waiting and how many were not sent. Both open their folder. File changed: acacia-dashboard.js.

# Folders for mail from certain people (9 Dec 2026)

- The sidebar section "Labels" is now **Folders**, with a **+** button. Create a folder, type the senders (full email, a domain like @company.com, or a name) and their emails show in that folder while **staying in the Inbox**. Existing mail is sorted when you save, and new mail is sorted as it arrives.
- Click the pencil next to a folder you made to rename it, change the senders or delete it (deleting never removes emails). The built-in labels (Finance, Clients, Urgent, Internal) work as before and you can still add any folder to a message from the reader.
- Folders sync with your mailbox across devices. Files changed: index.html, script.js, style.css (no new JS file).

# Phone install: real app instead of a shortcut (9 Dec 2026)

- manifest.json now uses start_url "./", scope "./" and id "./" (no index.html redirect problem), and the service worker registers immediately.
- The Install app button now always shows (home page and dashboard) when the app is not installed. If the phone has not offered a real install, tapping it checks the website and says exactly what is missing (https, manifest.json, icons, service worker) instead of silently making a shortcut.
- Upload ALL of these next to index.html: manifest.json, icon-192.png, icon-512.png, icon-maskable-512.png, acacia-mail-bridge.js. Open the site in Chrome, remove the old shortcut first, then use Install app.
