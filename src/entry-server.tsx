import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { ROUTES, absoluteUrl } from './routes';

/** Used only at build time by scripts/prerender.mjs (never shipped to the browser). */
export function render(path: string) {
  return renderToString(<App path={path} />);
}

/** The page list with each page's JSON-LD resolved, for the prerender script. */
export function getPages() {
  return ROUTES.map((r) => ({
    path: r.path,
    file: r.file,
    url: absoluteUrl(r.path),
    title: r.title,
    description: r.description,
    lastmod: r.lastmod,
    schema: r.schema(),
  }));
}
