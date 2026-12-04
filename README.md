# LuxeNest Interiors

A responsive, cinematic interior design studio website built with Next.js 14, React and TypeScript.

## Run locally

1. Install Node.js 18.17 or newer.
2. Extract this folder.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npm run dev
```

5. Visit http://localhost:3000

To create a production build:

```bash
npm run build
npm start
```

## Before publishing

This is a portfolio demo. Update the following sample details in `app/page.tsx`:

- `hello@luxenest.example` in the contact details and form handler. The form currently opens the visitor's email app; it does not store submissions.
- Studio address, phone/WhatsApp contact and business hours.
- Project names, locations, years, statistics, testimonial and portfolio images. Current project content is illustrative demo content.
- Replace external Unsplash image URLs with licensed images you have permission to use.

## Deploy to Render

1. Push this project to a GitHub repository.
2. In Render, create a **New Web Service** and connect the repository.
3. Runtime: Node.
4. Build command: `npm install && npm run build`
5. Start command: `npm start`
6. Deploy. Render will provide a public URL.

## Features

- Responsive desktop and mobile navigation
- Cinematic image-led hero and manifesto sections
- Scroll reveal animations with reduced-motion support
- Portfolio category filters
- Project enquiry form using `mailto:` as a demo fallback
- Responsive service, process and testimonial sections

No database or paid API is required for the demo.
