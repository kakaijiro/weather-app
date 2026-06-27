import type { GeocodingResult, WeatherData, Units } from "@/types"

interface OpenMeteoResponse {
  current: {
    temperature_2m: number
    apparent_temperature: number
    relative_humidity_2m: number
    wind_speed_10m: number
    precipitation: number
    weather_code: number
  }
  daily: {
    time: string[]
    weather_code: number[]
    temperature_2m_max: number[]
    temperature_2m_min: number[]
  }
  hourly: {
    time: string[]
    temperature_2m: number[]
    weather_code: number[]
  }
}

export async function fetchWeather(
  location: GeocodingResult,
  units: Units
): Promise<WeatherData> {
  const url = new URL("https://api.open-meteo.com/v1/forecast")
  url.searchParams.set("latitude", String(location.latitude))
  url.searchParams.set("longitude", String(location.longitude))
  url.searchParams.set(
    "current",
    "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,precipitation,weather_code"
  )
  url.searchParams.set("daily", "weather_code,temperature_2m_max,temperature_2m_min")
  url.searchParams.set("hourly", "temperature_2m,weather_code")
  url.searchParams.set("timezone", "auto")
  url.searchParams.set("forecast_days", "7")

  if (units === "imperial") {
    url.searchParams.set("temperature_unit", "fahrenheit")
    url.searchParams.set("wind_speed_unit", "mph")
    url.searchParams.set("precipitation_unit", "inch")
  }

  const res = await fetch(url.toString())
  if (!res.ok) throw new Error("Weather request failed")

  const data: OpenMeteoResponse = await res.json()

  return {
    location,
    units,
    current: {
      temperature: Math.round(data.current.temperature_2m),
      feelsLike: Math.round(data.current.apparent_temperature),
      humidity: Math.round(data.current.relative_humidity_2m),
      windSpeed: Math.round(data.current.wind_speed_10m),
      precipitation: data.current.precipitation,
      weatherCode: data.current.weather_code,
    },
    daily: data.daily.time.map((time, i) => ({
      time,
      weatherCode: data.daily.weather_code[i],
      tempMax: Math.round(data.daily.temperature_2m_max[i]),
      tempMin: Math.round(data.daily.temperature_2m_min[i]),
    })),
    hourly: data.hourly.time.map((time, i) => ({
      time,
      temperature: Math.round(data.hourly.temperature_2m[i]),
      weatherCode: data.hourly.weather_code[i],
    })),
  }
}
