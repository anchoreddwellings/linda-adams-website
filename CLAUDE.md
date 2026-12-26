# Anchored Dwellings — Website

Website for Anchored Dwellings, the interior design business of Linda Gailius Adams (Interior Design Specialist). Live at https://anchoreddwellings.com.

## Who you're working with
The person asking for changes is usually Linda, who is not technical.
- Use plain language. No jargon, no code in your replies unless she asks.
- Before changing anything, say in one or two sentences what you're about to change. After, confirm what changed and where she can see it.
- Only change what she asked for. Don't touch layout, colors, or fonts unless she specifically asks.
- If a request is unclear or would be a big redesign, ask her first and suggest she check with the person who set up the site.
- Never ask her for passwords, and never put personal information other than her public business contact details on the site.
- `README.md` is her cheat sheet. If you change how publishing works, update it too.

## How publishing works
- Netlify publishes the `site/` folder (see `netlify.toml`). Everything outside `site/` (this file, `README.md`) is never public.
- The Netlify project is linked to this GitHub repo: **whatever is on the `main` branch is live.** Do not run `netlify deploy`.
- Make changes on a branch and open a pull request. Netlify posts a **Deploy Preview** link on the pull request. Give Linda that link so she can check the change on her phone and computer.
- Only merge to `main` when Linda says it looks good. It goes live about a minute after merging.
- To undo: revert the change with a new pull request, or have her use Netlify → Deploys → pick an earlier deploy → "Publish deploy".
- If the repo isn't linked to Netlify yet (no Deploy Preview appears), tell her to ask the person who set up the site instead of trying to publish another way.

## Current state: coming-soon page
- `site/index.html` is the live homepage: a "website coming soon" page built from Linda's business card (logo, name, title, phone, email, tagline).
- Site menu: a three-line icon in the top right of every public page. Its items are listed at the top of `site/assets/menu.js` (styles in `site/assets/menu.css`). To add a page to the menu, add it there.
  - **Current Projects** (opens a sub-list) → Cousins Island Waterfront Property: `site/projects/cousins-island/index.html` (photos `site/assets/cousins-island-*.jpg`, each with a caption).
  - **About**: `site/about/index.html`, with her portrait `site/assets/linda-gailius-adams.jpg` (also used on the full-site preview About page). The bio is still a placeholder ("Bio coming soon."); replace it when Linda sends hers.
  - Inner pages share `site/assets/page.css`. The homepage keeps its own styles and should look the same as before, apart from the menu icon.
  - New project: copy `site/projects/cousins-island/`, change the title, photos and captions, then add it under Current Projects in `menu.js`.
- `site/assets/` holds the logo (transparent PNG cropped from her business card), favicon, and social preview image.
- The full portfolio site is parked, unlinked, at `/preview-ad7k2/` (`site/preview-ad7k2/index.html`). It's hidden from search engines (meta `noindex` and `site/_headers`). To launch it: move it to `site/index.html` (keep the coming-soon page's favicon and social-preview tags), remove the `noindex`, and delete the `_headers` rule.

## Brand (from her business card)
- Navy `#0B2A47`, taupe `#A9927C`, cream background `#FEFDF7`.
- EB Garamond (serif; italics in taupe) plus Inter for small uppercase labels.
- Linda Gailius Adams, Interior Design Specialist. Phone (207) 650-1549. Email Linda@anchoreddwellings.com.
- Tagline: "Saving your time, grounding your budget, elevating your space".
- The full site's styling still uses the earlier beige palette and placeholder photos. Bring it in line with the brand above before launch.

## Full site structure (`site/preview-ad7k2/index.html`)
- One file: styles, content, and a small hash router.
- Content is plain data near the top of the `<script>`:
  - `PIECES`: furniture pieces. Fields: `id` (lowercase-with-dashes, unique), `name`, `cat` (category), `kind` (placeholder drawing), `materials`, `dims`, `origin`, `status` (`"Available"`, `"Sold"`, or `"On hold"`).
  - `PROJECTS`: Selected Work entries.
  - `QUOTES`: testimonials as `[quote, name]`.
- Page text (home intro, About bio, Contact details) is inside the `views` functions and the footer.
- Photos she sends go in `site/assets/` with simple lowercase-dash names (e.g. `walnut-sideboard-1.jpg`). Resize large photos to about 2000px on the long side.

## Common requests
- Change contact info or tagline → edit `site/index.html` (and the full site's footer/contact page if it applies).
- "Add a piece" → add an entry to `PIECES`. "Mark X as sold" → change its `status`. "Remove a piece" → delete its entry.
