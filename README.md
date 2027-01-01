# Luis Pool Mastichari

Custom multilingual website for Luis Pool and Luis Pool Family in Mastichari, Kos.

## Languages

- English: `/en`
- Italian: `/it`
- German: `/de`

Shared translations and accommodation details live in `app/content.ts`. The homepage text and photo captions are in `app/island.ts`. The page starts in `app/components/HotelSite.tsx`, with homepage styles in `app/island.css` and menu styles in `app/globals.css`.

## Photos

Website-ready copies are in `public/media`. Original photographs remain in `images`. Archive photographs with a visible date stamp are intentionally not used.

## Contact form

Availability requests are sent to `info@luispool.gr` through FormSubmit. The first real submission triggers a one-time activation message to that inbox; the recipient must click the activation link before FormSubmit begins delivering enquiries.

Run `node --test tests/contact.test.mjs` to check the rendered form, redirects and contact links in all three languages. This test runs offline and does not send an enquiry. To preview the confirmation message, append `?sent=1#contact` to a language URL.

## Local development

Use Node.js 22.13 or later with the pnpm version pinned in `package.json`.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
pnpm test
```

`pnpm test` runs TypeScript checks, the offline contact tests and the production Cloudflare build. Publishing to the existing site is a separate step.
