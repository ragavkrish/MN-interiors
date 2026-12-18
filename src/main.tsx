import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
// Self-hosted fonts (served from this site, no Google Fonts request).
// Each file covers all scripts but the browser only downloads the ones the page uses.
import '@fontsource-variable/bodoni-moda/opsz.css';
import '@fontsource-variable/bodoni-moda/opsz-italic.css';
import '@fontsource-variable/raleway';
import './index.css';

const container = document.getElementById('root')!;
const app = <App path={window.location.pathname} />;

// The production build ships every page already rendered (scripts/prerender.mjs),
// so React attaches to that HTML; in dev the root is empty and React builds it.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
