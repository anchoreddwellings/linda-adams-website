# Anchored Dwellings — Furniture Website

Portfolio site for Anchored Dwellings, the furniture business of Linda Adams (furniture specialist). Visitors browse pieces and send inquiries; there is no online checkout.

The person asking for changes is likely Linda, who is not technical. Keep explanations plain, confirm what changed, and avoid touching layout or styling unless she asks for it.

## Current state: coming-soon page
- `index.html` (the live homepage at anchoreddwellings.com) is a simple "website coming soon" page built from Linda's business card: logo, name, title, phone, email, tagline.
- `assets/` holds the logo (transparent PNG cropped from the business card), favicon, and social preview image.
- The full portfolio site is parked, unlinked, at `/preview-ad7k2/` (`preview-ad7k2/index.html`). It is blocked from search engines (meta noindex + `_headers`). When it's ready to launch, move it back to `index.html` and remove the noindex.

## Brand (from the business card)
- Navy `#0B2A47`, taupe `#A9927C`, cream background `#FEFDF7`; EB Garamond (serif, italics in taupe) + Inter for small uppercase labels.
- Name: Linda Gailius Adams, Interior Design Specialist. Phone (207) 650-1549. Email Linda@anchoreddwellings.com.
- Tagline: "Saving your time, grounding your budget, elevating your space".

## Full site structure (preview-ad7k2/index.html)
- Everything lives in one file (styles, content, and a small hash router).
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
Live site: https://anchoreddwellings.com (Netlify project: linda-adams-prototype)
