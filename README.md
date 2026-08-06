# Luis Pool Mastichari

Custom multilingual website for Luis Pool and Luis Pool Family in Mastichari, Kos.

## Languages

- English: `/en`
- Italian: `/it`
- German: `/de`

All translated content is kept in `app/content.ts`. The page structure and interactions are in `app/components/HotelSite.tsx`, and the visual design is in `app/globals.css`.

## Photos

Website-ready copies are in `public/media`. Original photographs remain in `images`. Archive photographs with a visible date stamp are intentionally not used.

## Contact form

Availability requests are sent to `info@luispool.gr` through FormSubmit. The first real submission triggers a one-time activation message to that inbox; the recipient must click the activation link before FormSubmit begins delivering enquiries.

## Local development

Requires Node.js 22 or newer and pnpm.

```bash
pnpm install
pnpm dev
pnpm build
```

The current WordPress site can stay online until this replacement is approved and the domain is switched.
