# Sprouts and Lands — Official Promotional Website

A cozy, whimsical, frontend-only promotional website for the fictional indie pixel-art adventure **Sprouts and Lands** by **Mosslight Studio**.

- **Hosted Website Link**: `<Add your deployed URL here after hosting (e.g., Vercel / Netlify / GitHub Pages)>`
- **Release Date & Time**: 24 February 2027 at 3:30 PM IST
- **Platforms**: Steam and Epic Games Store
- **Price**: Free (Single Player)

---

## Tech Stack

- **Framework**: React 18 + Vite 6
- **Styling**: Custom CSS3 with CSS Design Tokens (palette sampled from official `COLOR_PALETTE.png`, typography using provided `Minecraft.ttf` & `DMSerifText` font files)
- **Icons**: `lucide-react`
- **Persistence**: Browser `localStorage` (100% frontend-only simulated pre-booking & booking ID lookup)
- **Asset Optimization**: WebP promotional, environment, and gameplay artwork + cropped pixel-aligned character pose sprites

---

## Key Features Implemented

1. **Landing / Hero Section**: Official game logo, tagline, introduction, animated fireflies, interactive promotional scene switcher, and primary CTAs.
2. **About the Game**: Premise, cozy single-player gameplay overview, official game fact sheet, and interactive Meadow Postcard viewer for all 4 promo frames.
3. **Interactive Character Showcase**:
   - All 5 companions (**Lily** [Pink], **Bob** [Light Blue], **Bat** [Black], **Honey** [Yellow], **Twinkle** [Rainbow]).
   - Interactive **Pose Switcher** (Front View, Side View, Walking View).
   - **Animated Walk Cycle** across the meadow stage, **Click-to-Cheer Hop** with heart particles, and **Crew Parade** mode.
4. **Game Features**: All 4 official features (*Whimsical Pixel World*, *Charming Companion Cast*, *Grow & Nurture*, *Relaxed Exploration*) plus an interactive seedling nurture preview.
5. **Environments Showcase**: Interactive Biome Explorer for all 4 provided environments with ambiance tags, highlights, and palette swatches.
6. **Gameplay Gallery**: Spotlight carousel + 4-card grid + full-screen keyboard-accessible Lightbox for all 4 mobile gameplay screenshots.
7. **Simulated Pre-booking System (`localStorage`)**:
   - Required field validation (Full Name, Email Address format, Steam or Epic Games Store, confirmation checkbox).
   - Generates unique Booking IDs (`SAL-2027-XXXXXX`) and persists records in `localStorage`.
   - Dedicated Confirmation Screen with Copy ID button and a **Retrieve Booking** lookup tab.
8. **Release Information & Live Countdown**: Official date, time, platforms, free price, live countdown timer to `2027-02-24T15:30:00+05:30`, and CTAs.
9. **Footer**: Game branding, copyright, navigation links, community placeholder links, and release summary.

---

## Running Locally

### Prerequisites
- Node.js 18+ and npm

### Steps
```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production (outputs static files to dist/)
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## Deployment Notes (Frontend-Only)

This project builds to a purely static `dist/` folder (`base: './'` in `vite.config.js`), so it can be deployed directly on **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages** with zero backend configuration.

