# SenseBridge

AAC and sensory support application for children with ASD. Built with React, TypeScript, Tailwind CSS, and Vite PWA.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in a browser.

## Project Structure

```
sensebridge/
├── public/
│   ├── icons/          # PWA icons (192x192, 512x512)
│   └── manifest.json   # Web app manifest for installability
├── src/
│   ├── components/     # UI components
│   ├── context/        # Accessibility provider
│   ├── data/           # Default categories, cards, schedules
│   ├── hooks/          # Custom hooks for speech and schedules
│   ├── pages/          # App pages and screens
│   ├── services/       # LocalStorage, speech, sounds, backup
│   ├── styles/         # Tailwind and global CSS
│   ├── types/          # TypeScript interfaces
│   ├── App.tsx         # App shell and navigation
│   ├── main.tsx        # React entry point
│   └── index.css       # Global styles
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── tailwind.config.js
└── vite.config.ts
```

## Deploy to Vercel (Free)

1. Push to GitHub:

```bash
git init
git add .
git commit -m "SenseBridge MVP"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/sensebridge.git
git push -u origin main
```

2. Connect Vercel:

- Go to vercel.com and sign in with GitHub
- Click **Add New Project**
- Select your `sensebridge` repository
- Framework Preset: **Vite**
- Build Command: `npm run build`
- Output Directory: `dist`

## Capacitor App Wrapping

```bash
npm install @capacitor/core @capacitor/cli
npx cap init SenseBridge com.yourdomain.sensebridge --web-dir dist
npm install @capacitor/ios
npx cap add ios
npm install @capacitor/android
npx cap add android
npm run build
npx cap sync
npx cap open ios
npx cap open android
```

## Notes

- This app is designed to keep all data on-device.
- Use the settings page to export/import backups.
- Ensure you add proper PNG icons under `public/icons/` for installability.
