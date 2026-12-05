# Countries Explorer

A clean, responsive React + Vite application for browsing, searching, and exploring country information loaded from `countries.json`.

## Features

- **Live Search & Filtering**: Search countries by name, capital, ISO code, region, or currency, and filter results by region (`Africa`, `Americas`, `Asia`, `Europe`, `Oceania`).
- **Sorting**: Sort countries alphabetically (`A–Z`, `Z–A`) or by population (`High–Low`, `Low–High`).
- **UI State Handling**: Dedicated loading, empty search results, and error/retry states (`LoadingView`, `EmptyView`, `ErrorView`).
- **Detail Routes**: Click any country card to view `/country/:code` with full stats (`Capital`, `Population`, `Region`, `Currency`) and related countries from the same region.
- **Responsive Light UI**: Clean card grid layout with graceful flag image fallback when offline.

## Tech Stack

- **React 19**
- **Vite 8** (with custom `countriesDataPlugin` serving `countries.json` at `/countries.json`)
- **Oxlint** for linting
- **Plain CSS** (`src/index.css` and `src/App.css`)

## Project Structure

```text
countries-explorer/
├── countries.json              # Country dataset (40 countries)
├── vercel.json                 # Vercel SPA rewrite & headers config
├── vite.config.js              # Vite config + countries.json plugin
├── package.json
└── src/
    ├── App.jsx                 # Main app state, filtering, and routing
    ├── App.css
    ├── index.css
    ├── hooks/
    │   ├── useCountries.js     # Fetch /countries.json with loading/error/retry
    │   └── useRouter.js        # Lightweight History API router (/ and /country/:code)
    ├── utils/
    │   └── format.js           # Number formatting and flag URL helpers
    └── components/
        ├── CountryCard.jsx     # Reusable country card component
        ├── CountryDetail.jsx   # Country detail route view
        ├── Icons.jsx           # Inline SVG icons
        ├── Navbar.jsx          # Sticky top navigation bar
        ├── SearchBar.jsx       # Search input, sort select, and region tabs
        └── StatusMessage.jsx   # Loading, empty, and error views
```

## Data Format (`countries.json`)

Each entry inside the `countries` array follows this structure:

```json
{
  "countries": [
    {
      "name": "France",
      "code": "FR",
      "capital": "Paris",
      "region": "Europe",
      "population": 65273511,
      "currency": "EUR"
    }
  ]
}
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Run the linter:
   ```bash
   npm run lint
   ```

4. Build for production:
   ```bash
   npm run build
   ```

5. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Deploying to Vercel

This project includes `vercel.json` with SPA routing rewrites so direct visits or page refreshes on `/country/:code` work properly.

- Push the repository to GitHub and import it on [Vercel](https://vercel.com), or deploy directly from the terminal:
  ```bash
  npx vercel --prod
  ```
