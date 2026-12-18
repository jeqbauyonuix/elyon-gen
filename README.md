# Elyon Gen Lights and Sounds Rental

Event lighting and sound rental website for Elyon Gen in Imus, Cavite. Visitors can browse services and prepare a booking inquiry in their email app.

## Local development

Use Node.js 22.17 or later.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Checks

```sh
npm run lint
npm run typecheck
npm run format:check
npm test
npm run build
```

Run `npm start` to preview the production build.

## Deployment

Use the Next.js preset on Vercel. Set `SITE_URL` at build time if the site has a custom domain or runs outside Vercel. The app uses the URL for canonical links, social previews, and structured data.

## Site content

Update business details and service options in `lib/business.ts`. The booking form opens an email draft and offers a copy option. Elyon Gen confirms bookings separately.

See [image credits](docs/images.md) for the origin of the site assets.
