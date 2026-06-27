import type { WeatherData } from "@/types"
import { WeatherIcon } from "./WeatherIcon"

interface DailyForecastProps {
  data: WeatherData
  selectedDay: number
  onSelectDay: (day: number) => void
}

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

export function DailyForecast({ data, selectedDay, onSelectDay }: DailyForecastProps) {
  const { daily, units } = data
  const tempUnit = units === "imperial" ? "°" : "°"

  return (
    <div className="lg:h-full lg:flex lg:flex-col">
      <h3 className="text-sm font-semibold text-foreground mb-3">Daily forecast</h3>
      <div className="grid grid-cols-2 md:grid-cols-7 gap-2 lg:flex-1">
        {daily.map((day, i) => {
          const date = new Date(day.time + "T00:00:00")
          const dayName = DAY_NAMES[date.getDay()]
          const isSelected = i === selectedDay

          return (
            <button
              key={day.time}
              onClick={() => onSelectDay(i)}
              className={`
                flex flex-col items-center gap-2 rounded-xl p-3 transition-colors text-center
                lg:h-full lg:justify-between
                ${isSelected
                  ? "bg-card-hover ring-1 ring-primary/50"
                  : "bg-card hover:bg-card-hover"
                }
              `}
            >
              <span className="text-sm text-muted-foreground">{dayName}</span>
              <WeatherIcon code={day.weatherCode} className="w-14 h-14" />
              <div className="flex justify-between w-full text-sm">
                <span className="font-semibold">{day.tempMax}{tempUnit}</span>
                <span className="text-muted-foreground">{day.tempMin}{tempUnit}</span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
