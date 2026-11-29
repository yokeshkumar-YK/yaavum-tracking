YAAVUM Project Tracking Panel

FILES
- index.html       Main dashboard page
- style.css        Responsive glassmorphism styling
- script.js        Search, category filter, theme toggle, and placeholder-link guard
- yaavum-logo.jpeg Your supplied YAAVUM logo

HOW TO CONNECT YOUR SPREADSHEETS
1. Open index.html in a code editor.
2. Search for each placeholder href and replace it with the actual share URL:
   YOUR_BUSINESS_IDEAS_SPREADSHEET_LINK
   YOUR_BUSINESS_RD_SPREADSHEET_LINK
   YOUR_APP_MODULE_COMPLETION_LINK
   YOUR_APP_PROMOTERS_LIST_LINK
3. Use the share link for the spreadsheet and ensure the intended viewers have permission.
4. Save and open index.html in a browser.

To add another tracker, duplicate one <a class="resource-card ...">...</a> block in index.html,
change its title, description, data-category/data-search values, and href. Add "future" as the
data-category if you want it to appear under Future additions (also add that option to the filter).
