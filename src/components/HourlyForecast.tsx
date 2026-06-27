import type { WeatherData } from "@/types"
import { WeatherIcon } from "./WeatherIcon"
import { DaySelector } from "./DaySelector"

interface HourlyForecastProps {
  data: WeatherData
  selectedDay: number
  onSelectDay: (day: number) => void
}

function formatHour(timeStr: string) {
  const date = new Date(timeStr)
  return date.toLocaleTimeString("en-US", { hour: "numeric", hour12: true })
}

export function HourlyForecast({ data, selectedDay, onSelectDay }: HourlyForecastProps) {
  const { hourly, daily, units } = data
  const tempUnit = units === "imperial" ? "°" : "°"

  const startHour = selectedDay === 0 ? new Date().getHours() : 8
  const dayStart = selectedDay * 24
  const dayHours = hourly.slice(dayStart + startHour, dayStart + startHour + 10)
  const dayDates = daily.map((d) => d.time)

  return (
    <div className="bg-card rounded-2xl p-4 flex flex-col gap-4 lg:h-full">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Hourly forecast</h3>
        <DaySelector
          dates={dayDates}
          selectedDay={selectedDay}
          onSelectDay={onSelectDay}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        {dayHours.map((hour) => (
          <div
            key={hour.time}
            className="flex items-center gap-3 bg-card-alt rounded-xl px-4 py-3"
          >
            <WeatherIcon code={hour.weatherCode} className="w-6 h-6 flex-shrink-0" />
            <span className="text-muted-foreground text-sm w-16">{formatHour(hour.time)}</span>
            <span className="ml-auto font-semibold text-sm">
              {hour.temperature}{tempUnit}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
