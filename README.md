# UIDAI Sandbox — Verifiable Credential Wallet

A frontend assignment implementation demonstrating a simulated credential dashboard, Redux state management, secure reveal masking, PWA API caching, and component tests.

## Stack
- React 18 + TypeScript + Vite
- Redux Toolkit + React Redux
- Vanilla Service Worker + Cache Storage
- Jest + React Testing Library

## Run locally
```bash
npm install
npm run dev
```
Open the URL Vite prints (usually http://localhost:5173).

## Production build and preview
```bash
npm run build
npm run preview
```
Service Worker registration is enabled in production builds. Preview over localhost to test it.

## Publish on GitHub Pages
Pushing to `main` runs `.github/workflows/deploy.yml`, which tests and builds the app before deploying it. The production build uses the repository subpath and bundled synthetic credentials because GitHub Pages does not provide the development API server. Once deployed, the site is available at `https://p-vivek.github.io/uidai-credential-wallet/`. Enable GitHub Pages with **Settings → Pages → Build and deployment → GitHub Actions** if it is not already enabled.

## Tests
```bash
npm test
npm run test:coverage
```

## Simulate API failure
Open the dev URL with `?apiError=true` (example: `http://localhost:5173/?apiError=true`) to simulate the mock API error. Click **Try again** to retry.

## Assignment coverage
### Part 1
- Dashboard cards and responsive layout
- Redux Toolkit async thunk
- Mock GET `/api/credentials`
- Loading, error, and empty states

### Part 2
- `SecureDataMask` masks by default
- User-initiated reveal and immediate hide
- Revealed value stored only in local component state
- 10-second auto-mask and timer cleanup on unmount
- Keyboard-operable button, accessible labels, `aria-expanded`, and live-region announcement

### Part 3
- Service Worker intercepts GET `/api/credentials`
- Network-first strategy; successful response cached in Cache Storage
- Cached response returned when network request fails
- Jest + RTL tests for reveal, timer expiry, immediate hide, announcement, and dashboard states

## Important security note
This is a demo assignment with mock data. In a real identity wallet:
- Never persist revealed identity values in Redux, local storage, logs, analytics, or caches.
- Cache only data that has been explicitly approved for offline use, encrypted and protected according to the product threat model.
- Revealing data is not a substitute for authentication, authorization, consent, or transaction-level confirmation.
- Use backend-issued short-lived authorization and minimize data exposure.
- Service Worker cache policy must be reviewed for sensitive payloads. The provided mock credentials are deliberately synthetic.
- A browser cannot guarantee secure memory erasure; React state cleanup reduces application-level exposure but is not cryptographic zeroization.

## Repository layout
```text
src/
  api/credentialsApi.ts
  components/
    Dashboard.tsx
    CredentialCard.tsx
    SecureDataMask.tsx
    SecureDataMask.test.tsx
    Dashboard.test.tsx
  store/
    credentialsSlice.ts
    hooks.ts
    index.ts
  types/credential.ts
  test/setup.ts
  App.tsx
  main.tsx
  styles.css
public/
  manifest.webmanifest
  sw.js
```

## API contract
`GET /api/credentials` returns an array of mock credential objects. The assignment's API is simulated in the frontend. In a deployed integration, replace the mock function in `src/api/credentialsApi.ts` with a real fetch call.
