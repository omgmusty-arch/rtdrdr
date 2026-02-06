# ProFolio — Portfolio/Business Template

Modern, responsive multi-page website with picture galleries, animations, mobile menu, and client-side image upload slots.

## Pages
- `index.html` — Landing (hero, features, services, featured work)
- `work.html` — Projects gallery with **filters** and **lightbox**
- `upload.html` — **Image upload slots** saved to localStorage (browser)
- `about.html` — About section
- `contact.html` — Contact form (demo)

## How to use
1. Open `index.html` to preview locally.
2. Replace images in `assets/images/` with your own (keep filenames) or use `upload.html` for temporary browser-based previews.
3. Customize colors in `css/styles.css` by editing CSS variables under `:root`.

## Notes
- Uploads on `upload.html` are stored in **localStorage** and are not uploaded to a server. Storage is limited by the browser; for many large images, consider a backend.
- Lightbox: click any image on `work.html` to open; use arrow keys to navigate.
- Filters: use the chips above the gallery to show specific categories.
