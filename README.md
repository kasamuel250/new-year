# Christmas 2026 & New Year 2027

A private, cinematic surprise for K. Teta Ornella. Built with React, Vite, Three.js, GSAP, Framer Motion and Lucide icons. No emojis are used anywhere in the experience.

## Run it

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default `http://localhost:5173`).

Production build:

```bash
npm run build
npm run preview
```

The `dist` folder produced by `npm run build` can be deployed to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages).

## What is included

- A sealed intro screen with a live Three.js gift and an opening burst.
- A personal letter presented as a wax-sealed envelope.
- A memory gallery with placeholder artwork and an accessible lightbox.
- A secret gift box with a second message.
- Three interactive keepsakes: a random message, a 2027 wish, and a flip greeting card.
- A Three.js Christmas tree with snow, ornaments and fairy lights.
- A live countdown to January 1, 2027 with fireworks and confetti.
- A closing finale with a drawn heart and fireworks.
- A procedural music-box melody (no autoplay) with play, pause, volume and mute.

## Personalise

### The recipient and signature

Edit `src/data/content.js`:

```js
export const recipient = {
  fullName: 'K. Teta Ornella',
  firstName: 'Ornella',
  signature: 'Your Special Person',
  signatureLabel: 'with all my love',
}
```

`signature` appears in the letter, the greeting card and the finale. Replace it with your name if you prefer.

### The letter

All letter paragraphs, affirmations and the holiday message live in the `letter` object in `src/data/content.js`. Keep the strings as they are if you want the original wording, or rewrite them freely.

### Personal photographs

Each item in the `memories` array supports a `src` field. Add images to `public/memories/` and reference them with an absolute path:

```js
{
  id: 'first-smile',
  title: 'The First Smile',
  caption: 'The kind of smile that quietly changes the colour of a day.',
  note: 'Our first photo',
  palette: ['#350C20', '#6D1428', '#D8B66A'],
  icon: 'sparkles',
  src: '/memories/first-smile.jpg',
}
```

When `src` is set, the generated placeholder art is replaced by the photo. Keep the `palette` field so the rest of the card still matches the design. If an image fails to load, the card simply hides the broken image.

Supported icons: `sparkles`, `sun`, `heart`, `moon`, `snowflake`, `gift`.

### Music

The site uses an original procedural melody generated with the Web Audio API. Nothing plays until the visitor presses a play control.

To use a recorded track instead, place the file at `public/audio/christmas.mp3` and replace the procedural scheduling in `src/context/MusicContext.jsx` with an `HTMLAudioElement` loop. Keep the same `playing`, `toggle`, `setVolume` and `setMuted` interface so the existing buttons continue to work.

Music intentionally pauses when the tab is hidden.

### Countdown

The target date is defined in `src/components/NewYear.jsx`:

```js
const TARGET = new Date(2027, 0, 1, 0, 0, 0).getTime()
```

### Colours and fonts

Design tokens are at the top of `src/styles/base.css`. Fonts are loaded in `index.html` (Playfair Display, Poppins, Great Vibes).

Styles are split by area in `src/styles/` and imported through `src/styles/index.css`.

## Accessibility and motion

- Semantic sections, landmarks, labels and a skip link.
- Keyboard support in the memory lightbox (Escape, arrow keys) and visible focus states.
- Decorative canvases are hidden from assistive technology.
- `prefers-reduced-motion` disables animation loops, parallax and reveal transitions.
- Custom cursor is only enabled for fine pointers and is disabled with reduced motion.

## Notes

- The intro locks scrolling until the gift is opened.
- Personal photos are deliberately not fabricated; the gallery ships with labelled placeholder art.
- No analytics, trackers or external requests beyond Google Fonts.
