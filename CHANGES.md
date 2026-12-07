# Acacia Mail changes (7 Dec 2026)

- New Dashboard, first item in the sidebar and the page you land on after login. Same format as the Acacia Inventory / CRM dashboard: greeting, 7D / 30D / 90D / 12M / Custom range, Export (CSV) and Compose buttons, lime Unread card, Received, Sent and Starred cards, Mail activity chart (this period vs previous), dark Mail by folder panel with read rate, Unread messages, Recent activity, Top senders, Mailbox overview and Quick actions. Light and dark mode both work.
- Files changed: acacia-dashboard.js (new), script.js (Dashboard folder, lands on it after login, search from the dashboard jumps to All Mail), index.html (loads acacia-dashboard.js).
- The inbox, reader, composer, right panel and all other folders are untouched.
