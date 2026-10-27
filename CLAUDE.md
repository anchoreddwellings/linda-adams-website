# Anchored Dwellings — Furniture Website

Portfolio site for Anchored Dwellings, the furniture business of Linda Adams (furniture specialist). Visitors browse pieces and send inquiries; there is no online checkout.

The person asking for changes is likely Linda, who is not technical. Keep explanations plain, confirm what changed, and avoid touching layout or styling unless she asks for it.

## Structure
- Everything lives in `index.html` (styles, content, and a small hash router).
- Content is plain data near the top of the `<script>`:
  - `PIECES` — furniture pieces. Fields: `id` (lowercase-with-dashes, unique), `name`, `cat` (category), `kind` (placeholder drawing), `materials`, `dims`, `origin`, `status` (`"Available"`, `"Sold"`, or `"On hold"`).
  - `PROJECTS` — Selected Work entries.
  - `QUOTES` — testimonials as `[quote, name]`.
- Page text (home intro, About bio, Contact details) is inside the `views` functions and the footer.

## Common requests
- "Add a piece" → add an entry to `PIECES`.
- "Mark X as sold" → change that entry's `status`.
- "Remove a piece" → delete its entry.

## Publishing
Deploy with: `npx netlify-cli deploy --prod --dir .`
Live site: https://linda-adams-prototype.netlify.app
