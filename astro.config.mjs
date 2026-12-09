import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

// Minimal, mirroring the ecology hub and the cb-fish spoke. The spoke ships
// static HTML/CSS; interactivity comes from the hub's Lit web components
// (self-registering) and any island scripts a prototype adds.
//
// Intended to publish to GitHub Pages as a project site, so production builds
// need the subpath as `base`. Dev stays at root for clean local URLs —
// withBase() (src/lib/base.ts) reads whichever base is active.
const base = process.env.NODE_ENV === 'production' ? '/beacon-design/' : '/';

// Compensatory Mitigation reads a private data file when this machine has one. Dev server
// only (`apply: 'serve'`): builds and the public site always get the invented set.
// MITIGATION_DATA=sample turns it off.
const privateMitigation = fileURLToPath(new URL('./docs/private/comp-mitigation/data.ts', import.meta.url));
const localMitigationData = {
  name: 'local-mitigation-data',
  apply: 'serve',
  enforce: 'pre',
  resolveId(id) {
    if (process.env.NODE_ENV === 'production' || process.env.MITIGATION_DATA === 'sample') return;
    if (id === './comp-mitigation-sample' && existsSync(privateMitigation)) return privateMitigation;
  },
};

// MITIGATION_DATA=locked builds the password-protected preview (scripts/preview-comp-mitigation.mjs).
const lockedMitigationData = {
  name: 'locked-mitigation-data',
  enforce: 'pre',
  resolveId(id) {
    if (process.env.MITIGATION_DATA === 'locked' && id === './comp-mitigation-sample') {
      return fileURLToPath(new URL('./src/data/comp-mitigation-locked.ts', import.meta.url));
    }
  },
};

export default defineConfig({
  // Off: the design layer and the Handoff pill run without Astro's dev toolbar.
  devToolbar: { enabled: false },
  site: 'https://esassoc.github.io',
  base,
  server: { port: 4330 },
  // leaflet (CommonJS, used by the map-dashboard prototype) trips Vite's dev
  // dependency pre-scan, which crawls the .astro entries and chokes parsing the
  // template markup as TS ("Expected > but found title"). `include` lists every
  // dep that needs pre-bundling; `noDiscovery` skips the crawl that throws.
  // ag-charts-community is esa-chart's optional peer, imported dynamically.
  // Production build is unaffected.
  vite: { plugins: [lockedMitigationData, localMitigationData], optimizeDeps: { include: ['leaflet', 'ag-grid-community', 'ag-charts-community'], noDiscovery: true } },
});
