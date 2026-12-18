import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { buildStructuredData } from './lib/schema';

/** Used only at build time by scripts/prerender.mjs (never shipped to the browser). */
export function render() {
  return renderToString(<App />);
}

export { buildStructuredData };
