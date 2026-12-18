# Font tests

One folder per font version of the site. Each holds:

- `mockup.jpg`: presentation sheet (laptop, phone and contact page in perspective, plus a type specimen in the real fonts). Send this to a client for a quick look.
- `home-desktop.jpg`, `contact-desktop.jpg`: full-page screenshots at 1440 px wide.
- `home-phone.jpg`, `contact-phone.jpg`: full-page screenshots on a 390 px phone.

A mockup is a picture. To let someone click through the whole site, send the **live preview** link: Cloudflare Pages builds every pushed commit at its own address.

| # | Fonts (headings + body) | Commit | Live preview | Mockup |
|---|---|---|---|---|
| 00 | Cormorant Garamond + Manrope (current live site) | `1bdc305` | https://b9652e9f.mn-interiors.pages.dev | [mockup](00-cormorant-manrope/mockup.jpg) |
| 01 | Bodoni Moda + Raleway | `9fbe025` | none (no Cloudflare build recorded for this commit) | [mockup](01-bodoni-moda-raleway/mockup.jpg) |
| 02 | Instrument Serif + Inter | `b43a4c6` | https://b3295bfc.mn-interiors.pages.dev | [mockup](02-instrument-serif-inter/mockup.jpg) |

## Making one for a new font change

Commit the font change, push it, then:

```bash
node scripts/font-mockup.mjs <commit> <NN-slug> "Font test NN" "<live preview url>"
```

The live preview address is `https://<first 8 characters of the Cloudflare deployment id>.mn-interiors.pages.dev`; the deployment id is in the commit's "Cloudflare Pages" status on GitHub. Add a row to the table above.
