import type { WeatherData } from "@/types"
import { WeatherIcon } from "./WeatherIcon"
import bgTodayDesktop from "@/assets/bg-today-small.svg"
import bgTodayMobile from "@/assets/bg-today-small-mobile.svg"

interface CurrentWeatherProps {
  data: WeatherData
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr + "T00:00:00")
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export function CurrentWeather({ data }: CurrentWeatherProps) {
  const { location, current, daily, units } = data
  const todayDate = daily[0]?.time ?? new Date().toISOString().split("T")[0]
  const tempUnit = units === "imperial" ? "°F" : "°C"

  return (
    <div className="relative overflow-hidden rounded-xl h-[286px]">
      {/* Desktop/Tablet Hero bg (800×286) — md and above */}
      <img
        src={bgTodayDesktop}
        alt=""
        className="hidden md:block absolute inset-0 w-full h-full object-fill pointer-events-none"
      />
      {/* Mobile Hero bg (343×286) — below md */}
      <img
        src={bgTodayMobile}
        alt=""
        className="md:hidden absolute inset-0 w-full h-full object-fill pointer-events-none"
      />

      {/* ── Mobile layout: center-aligned vertical stack (below md) ── */}
      <div className="md:hidden relative z-10 h-full flex flex-col items-center justify-center gap-3 px-6">
        {/* City, Country */}
        <h2 className="text-xl font-bold text-white text-center leading-tight">
          {location.name}, {location.country}
        </h2>
        {/* Date */}
        <p className="text-sm text-white/70 text-center">{formatDate(todayDate)}</p>
        {/* Icon + Temperature */}
        <div className="flex items-center justify-center gap-3 mt-1">
          <WeatherIcon code={current.weatherCode} className="w-16 h-16" />
          <p className="font-display font-bold text-white leading-none tracking-tight text-7xl">
            {current.temperature}
            <span className="text-4xl">{tempUnit}</span>
          </p>
        </div>
      </div>

      {/* ── Desktop/Tablet layout: single horizontal row, vertically centered (md+) ── */}
      <div className="hidden md:flex relative z-10 h-full items-center justify-between px-8">
        {/* Left: City + Date */}
        <div className="flex flex-col gap-1.5">
          <h2 className="text-2xl font-bold text-white leading-tight">
            {location.name}, {location.country}
          </h2>
          <p className="text-sm text-white/70">{formatDate(todayDate)}</p>
        </div>
        {/* Right: Icon + Temperature */}
        <div className="flex items-center gap-6">
          <WeatherIcon code={current.weatherCode} className="w-20 h-20" />
          <p className="font-display font-bold text-white leading-none tracking-tight text-8xl">
            {current.temperature}
            <span className="text-5xl">{tempUnit}</span>
          </p>
        </div>
      </div>

    </div>
  )
}
