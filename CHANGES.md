# Acacia Mail changes (7 Dec 2026)

- New Dashboard, first item in the sidebar and the page you land on after login. Same format as the Acacia Inventory / CRM dashboard: greeting, 7D / 30D / 90D / 12M / Custom range, Export (CSV) and Compose buttons, lime Unread card, Received, Sent and Starred cards, Mail activity chart (this period vs previous), dark Mail by folder panel with read rate, Unread messages, Recent activity, Top senders, Mailbox overview and Quick actions. Light and dark mode both work.
- Files changed: acacia-dashboard.js (new), script.js (Dashboard folder, lands on it after login, search from the dashboard jumps to All Mail), index.html (loads acacia-dashboard.js).
- The inbox, reader, composer, right panel and all other folders are untouched.

## Dashboard period filter
- The period pills on the dashboard are now a dropdown: This financial year, Last financial year, Year to date, This month, Last month, This quarter, Last quarter, Last 30 days, Last 90 days, Last 12 months, This week, Today, All time, Custom range. From/To dates beside it show the selected range; editing them switches to Custom range.
- Financial year starts in October (set window.ACX_FISCAL_START_MONTH to 1-12 to change it); quarters follow the financial year. The default view is unchanged.
- File changed: acacia-dashboard.js.
