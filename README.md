# AdMotion AI Video Studio

A bilingual English/Amharic Next.js web app that turns one uploaded image into a cinematic advertising video using fal.ai's Wan 2.6 Image-to-Video API.

## Features

- English / Amharic UI
- One-photo image upload
- Product/service description
- Cinematic, Luxury, Corporate, Real Estate and Product styles
- 5 / 10 / 15 second video generation
- 9:16, 16:9 and 1:1 image preparation
- 1080p Wan 2.6 generation
- Video preview and download
- API key stays on the server
- Image validation and server-side crop/resize

## Requirements

- Node.js 20+
- npm
- A fal.ai account and API key

## Setup

```bash
npm install
cp .env.example .env.local
```

Open `.env.local` and set:

```env
FAL_KEY=your_real_fal_api_key
```

Start development:

```bash
npm run dev
```

Open:

http://localhost:3000

## Production

```bash
npm run build
npm start
```

## Important

The app uses the fal.ai Wan 2.6 Image-to-Video endpoint. The current API supports 720p/1080p and 5/10/15 second generation. The app prepares the uploaded image to the requested aspect ratio before sending it to the model.

Generation costs are charged by the model provider. Add authentication, rate limiting, user credits and payment handling before opening the app to the public.

Never expose `FAL_KEY` in browser code, GitHub, or client-side environment variables.

## Suggested production upgrades

1. User authentication
2. Credit system
3. Generation history
4. Database for projects
5. Cloud storage for finished videos
6. Queue/status tracking
7. Admin dashboard
8. AI voice-over
9. Captions/subtitles
10. Facebook/Instagram/TikTok publishing integrations
11. Abuse protection and rate limiting
12. Privacy/retention controls
