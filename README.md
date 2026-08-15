# Poké Memory

A browser memory game built with React + Vite while learning React fundamentals — state, effects, derived data, and working with a live API.

Live Pokémon are fetched from [PokéAPI](https://pokeapi.co/), shuffled onto the board, and the player clicks each card once. Click a card you've already found, and your streak resets.

## How to play

Click each Pokémon card once to score a point. Click one you've already found and your streak breaks! Clear the whole board without a repeat to be a Pokémon Master.

## What this project practices

- React state (`useState`) for score, best score, and card data
- Side effects (`useEffect`) to fetch data on mount
- Async/await with `Promise.all` to fetch multiple Pokémon in parallel
- Deriving UI from state (shuffling and re-rendering the grid on every click)
- Persisting a value across sessions with `localStorage`
- Basic component structure and conditional rendering (loading state vs. board)

## Tech stack

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) for dev server and build
- [PokéAPI](https://pokeapi.co/) for Pokémon data and artwork
- Plain CSS (no framework) — custom "trading card" look with [Baloo 2](https://fonts.google.com/specimen/Baloo+2) and [Quicksand](https://fonts.google.com/specimen/Quicksand)

## Running locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (e.g. `http://localhost:5173`).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint

## Possible next steps

- Let the player choose how many Pokémon are in play
- Add sound effects and a "game over" animation
- Add a proper reset/new game button
- Persist and display a run history, not just the best score
