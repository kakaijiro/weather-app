import type { WeatherData } from "@/types"

interface WeatherMetricsProps {
  data: WeatherData
}

export function WeatherMetrics({ data }: WeatherMetricsProps) {
  const { current, units } = data
  const tempUnit = units === "imperial" ? "°F" : "°C"
  const windUnit = units === "imperial" ? "mph" : "km/h"
  const precipUnit = units === "imperial" ? "in" : "mm"

  const metrics = [
    { label: "Feels Like", value: `${current.feelsLike}${tempUnit}` },
    { label: "Humidity",   value: `${current.humidity}%` },
    { label: "Wind",       value: `${current.windSpeed} ${windUnit}` },
    { label: "Precipitation", value: `${current.precipitation} ${precipUnit}` },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {metrics.map((m) => (
        <div key={m.label} className="bg-card rounded-xl px-4 py-6">
          <p className="text-muted-foreground text-sm mb-1">{m.label}</p>
          <p className="text-xl font-semibold">{m.value}</p>
        </div>
      ))}
    </div>
  )
}
