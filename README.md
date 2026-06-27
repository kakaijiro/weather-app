# Weather Now

A responsive weather app that displays current conditions, a 7-day forecast, and hourly forecasts for any city worldwide.

## Features

- **City search** — find any location via the Open-Meteo Geocoding API
- **Current weather** — temperature, feels like, humidity, wind speed, precipitation
- **7-day daily forecast** — high/low temperatures and weather icons
- **Hourly forecast** — next 10 hours with day selector
- **Unit toggle** — switch between Metric (°C / km/h / mm) and Imperial (°F / mph / in)
- **Persistent state** — last city and unit preference saved to `localStorage`
- **Responsive** — optimised layouts for mobile (375px), tablet (768px), and desktop (1440px)

## Tech Stack

- [Vite 5](https://vitejs.dev/) + [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v3](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [lucide-react](https://lucide.dev/)
- [Open-Meteo API](https://open-meteo.com/) — free, no API key required

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
```

Output is generated in the `dist/` directory.

## Project Structure

```
src/
├── main.tsx                  # React entry point
├── App.tsx                   # Root component — global state & layout
├── index.css                 # Tailwind directives + CSS design tokens
├── vite-env.d.ts             # Asset type declarations (PNG / SVG)
│
├── types/
│   └── index.ts              # Shared TypeScript types (Units, WeatherData, etc.)
│
├── services/
│   ├── geocoding.ts          # Open-Meteo geocoding API (city search)
│   └── weather.ts            # Open-Meteo forecast API (current / daily / hourly)
│
├── hooks/
│   └── useLocalStorage.ts    # Generic hook for localStorage persistence
│
├── lib/
│   ├── utils.ts              # cn() utility (shadcn/ui)
│   └── weatherCodes.ts       # WMO weather code → icon & label mapping
│
├── components/
│   ├── Header.tsx            # App header with logo and units dropdown
│   ├── UnitsDropdown.tsx     # Metric / Imperial unit switcher dropdown
│   ├── HeroSection.tsx       # Page headline + search bar
│   ├── SearchBar.tsx         # City search form
│   ├── CurrentWeather.tsx    # Hero card — city, date, temperature, bg image
│   ├── WeatherMetrics.tsx    # Feels like / Humidity / Wind / Precipitation grid
│   ├── WeatherIcon.tsx       # WMO code → weather icon image
│   ├── DailyForecast.tsx     # 7-day forecast card grid
│   ├── HourlyForecast.tsx    # 10-hour forecast list with day selector
│   ├── DaySelector.tsx       # Day picker dropdown for hourly forecast
│   ├── LoadingState.tsx      # Loading spinner
│   └── ErrorState.tsx        # Error message with retry button
│
└── assets/
    ├── bg-today-small.svg         # Hero card background (desktop / tablet)
    ├── bg-today-small-mobile.svg  # Hero card background (mobile)
    ├── icons/                     # Weather condition icons (PNG)
    │   ├── icon-sunny.png
    │   ├── icon-partly-cloudy.png
    │   ├── icon-overcast.png
    │   ├── icon-fog.png
    │   ├── icon-drizzle.png
    │   ├── icon-rain.png
    │   ├── icon-snow.png
    │   └── icon-storm.png
    └── ui/                        # UI icons (SVG)
        ├── icon-checkmark.svg
        ├── icon-dropdown.svg
        ├── icon-loading.svg
        └── icon-retry.svg
```

## API

Weather data is fetched from [Open-Meteo](https://open-meteo.com/) — no API key or account is required.

| Endpoint | Purpose |
|----------|---------|
| `geocoding-api.open-meteo.com/v1/search` | City search |
| `api.open-meteo.com/v1/forecast` | Weather forecast |
