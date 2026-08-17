# Alex Chandra Hanif Portfolio

Personal portfolio built with React, Vite, Tailwind CSS, Framer Motion, and React Router.

## Development

```bash
npm install
npm run dev
```

## Production

```bash
npm run lint
npm run build
```

The application uses browser-based routing. SPA fallback files are included for Vercel and Netlify. For another web server, configure every unknown route to serve `index.html` so direct links such as `/services` and `/projects/printhink-ecosystem` do not return 404.
