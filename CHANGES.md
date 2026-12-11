# Acacia Mail changes (7 Dec 2026)

- New Dashboard, first item in the sidebar and the page you land on after login. Same format as the Acacia Inventory / CRM dashboard: greeting, 7D / 30D / 90D / 12M / Custom range, Export (CSV) and Compose buttons, lime Unread card, Received, Sent and Starred cards, Mail activity chart (this period vs previous), dark Mail by folder panel with read rate, Unread messages, Recent activity, Top senders, Mailbox overview and Quick actions. Light and dark mode both work.
- Files changed: acacia-dashboard.js (new), script.js (Dashboard folder, lands on it after login, search from the dashboard jumps to All Mail), index.html (loads acacia-dashboard.js).
- The inbox, reader, composer, right panel and all other folders are untouched.

## Dashboard period filter
- The period pills on the dashboard are now a dropdown: This financial year, Last financial year, Year to date, This month, Last month, This quarter, Last quarter, Last 30 days, Last 90 days, Last 12 months, This week, Today, All time, Custom range. From/To dates beside it show the selected range; editing them switches to Custom range.
- Financial year starts in October (set window.ACX_FISCAL_START_MONTH to 1-12 to change it); quarters follow the financial year. The default view is unchanged.
- File changed: acacia-dashboard.js.

## Settings is now a sidebar module
- The header gear and a new "Settings" entry in the sidebar (under All Mail) open Settings as its own page in the main area, like Dashboard, instead of a popup. Appearance, Preferences, Composing and Calendar cards are unchanged and still save automatically.
- "Done" returns to the folder you came from; typing in search leaves Settings and searches All Mail.
- Files changed: index.html, script.js, style.css.

## Install button
- Floating Install button beside Support. Hidden once the app runs installed.
- Files: acacia-install.js, sw.js, manifest.webmanifest, icon-192.png, icon-512.png (new), index.html.

## My folders
- New "My folders" section in the sidebar. Add email addresses or @domains to a folder; their mail and mail sent to them shows there and stays in Inbox / Sent. Inbox and Sent rows show a folder tag. An open message has "Add person to folder".
- Files: acacia-folders.js (new), script.js, index.html.

## Scrolling
- Top bar and both sidebars stay fixed on every module; only the middle area scrolls. File: style.css.

## Dashboard
- New Outbox card, and Outbox listed under Mail by folder. File: acacia-dashboard.js.

## Right panel
- Add contact / task / note use a form inside the panel instead of browser prompts.
- Fixed a load error (event window wired before it existed) that stopped event Save, reminders and scheduled sending.
- File: script.js.
