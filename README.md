# Parhez website

The website for Parhez, an Android app that blocks adult content, and Parhez Partner, the app for
the person who keeps the user accountable. It lives at https://guardian.pk.

Pages: home (`/`), download (`/download`), privacy policy (`/privacy`) and terms of use (`/terms`).

## Run it on your computer

You need Node.js and npm.

```sh
npm install
npm run dev
```

`npm run build` makes the production build. Run it before every push: a failed build means the
site does not update.

## Where things are

- `src/routes/`: one file per page. `__root.tsx` holds the header, footer and theme script.
- `src/components/sections/`: the parts of the home page.
- `src/assets/shots/`: app screenshots, each in a light and a dark version. The site shows the one
  that matches its theme. `index.ts` in that folder is made by a script, not by hand.
- `public/`: logos, icons and the self-hosted fonts.

## Publishing

Pushing to `main` on GitHub publishes the site through Vercel within a minute or two.

## Built with

TanStack Start, React, TypeScript, Tailwind CSS and Vite.
