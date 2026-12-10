# IntelliSynora 2027
International Conference on Artificial Intelligence and Machine Learning.

## Run locally
Extract the ZIP and open the IntelliSynora folder (the folder containing package.json) in VS Code. In the integrated terminal:

```sh
npm install
npm run dev
```

Open the localhost address Vite prints. Production build: `npm run build`; preview: `npm run preview`.

## Design and architecture
React 18, Vite 5, Tailwind CSS 3, React Router 6, Framer Motion 11 and Lucide. Seven redesigned pages, additional paper submission preview and 404. Common UI in `src/components/Design.jsx`, responsive CSS in `src/index.css`, conference details in `src/data/conferenceData.js`, thematic cards in `src/data/designData.js`. Local WebP images in `public/images` are cropped artwork from the supplied mockups, not full-page screenshots. SVG curves and logo are independently implemented. Layout is an approximation of the reference designs rather than pixel-perfect reproduction. The campus artwork is illustrative, not a confirmed venue.

## Before launch
Confirm the proposed IntelliSynora name, venue, committee, institutional affiliations, dates, fees, publication arrangements, contact details and policies. Unconfirmed institution logos and details are intentionally replaced by placeholders. Registration, contact and paper forms validate locally only; no payments, email or manuscript transfer are implemented. Connect an authorized backend or submission platform before enabling actual transactions. For deployment use the included SPA redirects or equivalent host configuration.

## Verification
JS/JSX source parsing and relative import checks passed. npm installation could not complete in the development environment (offline cache incomplete and network attempt timed out), so a production build and visual browser tests were not verified. Run npm install and npm run build locally.
