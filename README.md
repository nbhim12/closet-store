# 1. Install dependencies
npm install

# 2. Start dev server (Vite)
npm run dev
# open the URL the dev server prints (default: http://localhost:5173)

# Optional: explicitly run on port 3000 (if required by spec)
npm run dev -- --port 3000


# What’s implemented (features)

 - All required features have been implemented + a few optional features

1. Filtering
 - Pricing options: Paid, Free, View Only.
 - Default: none selected → all items shown.
 - Reset button clears filters and search.
 - Filters persist via URL query params (no localStorage).

2. Search
 - Debounced keyword search (custom useDebounce hook).
 - Searches title and user/userName.
 - No search button — typing triggers search after debounce.
 - Clear (x) button to reset search input.
 - Search persisted via q URL param.

3. Sorting
 - Dropdown options:
 - Item Name (Default) → alphabetical (default).
 - Higher Price → price descending.
 - Lower Price → price ascending.
 - Sort persisted via sort URL param (default name is omitted).

4. Content List
 - Fetches data from provided API and stores it in the app (redux slice).
 - Each card shows: image, title, author, and price:
 - FREE when pricingOption === 0
 - VIEW ONLY when pricingOption === 1
 - Price (formatted $x.xx) when pricingOption === 2

5. Responsive grid with breakpoints:
 - default: 4 columns
 - <1200px: 3 columns
 - <768px: 2 columns
 - <480px: 1 column

6. Infinite scroll
 - Implemented with a reusable useInfiniteScroll hook using IntersectionObserver.
 - Skeleton cards shown when loading more items.

7. Sticky controls / UX
 - At top: inline SearchBar + Filters.
 - After scrolling past threshold (default 220px): a dark sticky ControlsRow (Search + Filters in a row) appears and remains while scrolling.

8. Styling

 - Sass (SCSS) modules (*.module.scss) for component-scoped styles.
 - styles/global.scss contains CSS variables and shared helpers.

# How state persists (URL scheme)
 - All filter/search/sort state is stored in the URL query string:
 - q — search query (string)
 - paid — true if Paid selected (absent otherwise)
 - free — true if Free selected
 - viewOnly — true if View Only selected
 - sort — name / price_desc / price_asc (default name is omitted)
 - Example shareable URL: /store?q=Anisha&paid=true&sort=price_desc
 - This makes the state bookmarkable & shareable and avoids browser storage.

# Next steps / optional improvements
 - Add unit / integration tests (Vitest + React Testing Library) for filtering & sorting logic.
 - Migrate CSS variables into SCSS variables and @use them for better Sass semantics.
 - Convert URL state logic to a small state helper if you prefer centralised state management (e.g., mapping search params ↔︎ UI).
 - If dataset grows large, implement server-side filtering & pagination.
 - Add a polished two-thumb price slider using react-range and wire into minPrice/maxPrice URL params.