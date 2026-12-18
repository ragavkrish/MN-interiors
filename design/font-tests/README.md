# Font tests

One folder per font version of the site. Each holds:

- **`full-site.jpg`**: the whole site as one picture. Every section of the homepage, then the contact page, at 1440 px wide and double resolution (2880 px), so it stays sharp when you zoom in. This is the one to send a client.
- **`full-site-phone.jpg`**: the same two pages on a phone, side by side.
- `mockup.jpg`: optional cover sheet (laptop and phone in perspective, plus a type specimen).

A picture can't be clicked. To let someone browse the real site, send the **live preview** link: Cloudflare Pages builds every pushed commit at its own address.

| # | Fonts (headings + body) | Commit | Live preview | Pictures |
|---|---|---|---|---|
| 00 | Cormorant Garamond + Manrope (current live site) | `1bdc305` | https://b9652e9f.mn-interiors.pages.dev | [full site](00-cormorant-manrope/full-site.jpg) · [phone](00-cormorant-manrope/full-site-phone.jpg) · [cover](00-cormorant-manrope/mockup.jpg) |
| 01 | Bodoni Moda + Raleway | `9fbe025` | none (no Cloudflare build recorded for this commit) | [full site](01-bodoni-moda-raleway/full-site.jpg) · [phone](01-bodoni-moda-raleway/full-site-phone.jpg) · [cover](01-bodoni-moda-raleway/mockup.jpg) |
| 02 | Instrument Serif + Inter | `b43a4c6` | https://b3295bfc.mn-interiors.pages.dev | [full site](02-instrument-serif-inter/full-site.jpg) · [phone](02-instrument-serif-inter/full-site-phone.jpg) · [cover](02-instrument-serif-inter/mockup.jpg) |

## Making one for a new font change

Commit the font change, push it, then:

```bash
node scripts/font-mockup.mjs <commit> <NN-slug> "Font test NN" "<live preview url>"
```

The live preview address is `https://<first 8 characters of the Cloudflare deployment id>.mn-interiors.pages.dev`; the deployment id is in the commit's "Cloudflare Pages" status on GitHub. Add a row to the table above.
