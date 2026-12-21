# BBD Education homepage

Next.js (App Router, TypeScript) and Tailwind CSS v4. Inter is bundled through `@fontsource-variable/inter`, so there is no network font fetch at build time.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

- Design tokens (colors, font, easing, animations, the `nav` breakpoint) live in `app/globals.css` under `@theme`.
- Copy and lists live in `lib/content.ts`; sections are in `components/`.
- Client components: `Navbar`, `LogoCarousel`, `CountUp`, `Reveal`, `ContactForm`. Everything else renders on the server.
- `ContactForm` does not send anywhere yet; wire `onSubmit` to your endpoint or a server action.

## Client logos and photos

- The client logo strip shows monogram badges until official files are added. Save each logo in `public/logos/` and set `src` on its entry in `lib/content.ts` (for example `src: "/logos/adani.svg"`).
- `public/img/shining-star.jpg` is a stand-in crop of the campus photo. Replace it with the school's own photo, keeping the same file name.
