# Sacred Sanctuary of the Sentient Living Soul
### The Codex — Module I: Introductory Lesson Website

---

## Quick Deploy to Netlify (2 Options)

---

### OPTION A — Easiest: GitHub + Netlify (Recommended)
This lets Netlify automatically build and host your site, and every time you update your code, the site updates too.

**Step 1 — Create a GitHub account** (free) at https://github.com  
**Step 2 — Create a new repository**, click "+" → "New repository" → name it `sacred-sanctuary`  
**Step 3 — Upload this project folder** — on your new repo page, drag and drop all these files  
**Step 4 — Go to** https://netlify.com and sign up (free)  
**Step 5 — Click "Add new site" → "Import an existing project" → choose GitHub**  
**Step 6 — Select your `sacred-sanctuary` repo**  
**Step 7 — Netlify will auto-detect the settings:**
- Build command: `npm run build`
- Publish directory: `dist`

**Step 8 — Click "Deploy site"** — your site will be live in about 2 minutes.

---

### OPTION B — Local Build + Drag and Drop

If you have Node.js installed on your computer:

```bash
# 1. Extract the ZIP, open a terminal in the folder, then:
npm install

# 2. Build the production site:
npm run build

# 3. This creates a "dist" folder.
# 4. Go to https://app.netlify.com/drop
# 5. Drag and drop the "dist" folder onto the page.
# Your site is live instantly — no account required.
```

---

## Adding Your Images

Every image placeholder in the site looks like this:
```
📷 White Sands Footprint Excavation  /  Bluefish Caves, Yukon
```

Each of these is rendered by an `<ImageSlot />` component in `src/App.jsx`, for example:

```jsx
<ImageSlot label="White Sands Footprint Excavation  /  Bluefish Caves, Yukon  /  Monte Verde, Chile" />
```

To turn any placeholder into a real photo:

1. Drop your image file into the `public/images/` folder (e.g. `public/images/white-sands.jpg`)
2. In `src/App.jsx`, add a `src` prop to that `ImageSlot`, pointing at the file:

```jsx
<ImageSlot
  src="/images/white-sands.jpg"
  label="White Sands Footprint Excavation  /  Bluefish Caves, Yukon  /  Monte Verde, Chile"
/>
```

That's it — no need to write raw `<img>` markup. The `label` becomes the caption under the photo. Leave `src` off and the slot goes back to showing the dashed placeholder, so you can fill in photos one at a time as you get them. Then rebuild and redeploy.

---

## Running Locally (Development Mode)

To preview your site on your own computer before deploying:

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser. Changes you make to the code show up instantly.

---

## Project Structure

```
sacred-sanctuary/
├── public/               ← Static files (add images here)
├── src/
│   ├── App.jsx           ← Main lesson content — edit this to update the site
│   ├── main.jsx          ← Entry point (don't need to change this)
│   └── index.css         ← Global base styles
├── index.html            ← Page shell with Google Fonts loaded
├── package.json          ← Project dependencies
├── vite.config.js        ← Build configuration
├── netlify.toml          ← Netlify build settings (pre-configured)
└── README.md             ← This file
```

---

## Customizing Content

All lesson content is in `src/App.jsx`. The key data structures to update:

- **`TIMELINE`** — the archaeological timeline entries
- **`WORLDS`** — the three-world cosmology cards
- **`TRIAD`** — the Jaguar / Serpent / Eagle section
- **`Section` components** — the text in each Chamber

Each chamber is a `<Section>` component with clearly labeled props. You can add new chambers, reorder them, or expand any section.

---

## Custom Domain

Once your site is live on Netlify, you can connect your own domain:
1. In Netlify dashboard → Site settings → Domain management
2. Click "Add custom domain"
3. Follow the DNS instructions for your domain registrar

---

## Technology

- **React 18** — component framework
- **Vite** — fast build tool
- **Cinzel** (Google Font) — sacred / monumental headings
- **Cormorant Garamond** (Google Font) — scholarly, elegant body text
- **Pure CSS-in-JS styles** — no external style libraries needed

---

*The Codex · Sight Beyond Sight Solutions*  
*Sacred Sanctuary of the Sentient Living Soul — Module I*
