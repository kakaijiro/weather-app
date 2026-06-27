export type Units = "metric" | "imperial"

export interface GeocodingResult {
  id: number
  name: string
  country: string
  country_code: string
  latitude: number
  longitude: number
}

export interface CurrentWeatherData {
  temperature: number
  feelsLike: number
  humidity: number
  windSpeed: number
  precipitation: number
  weatherCode: number
}

export interface DailyForecastData {
  time: string
  weatherCode: number
  tempMax: number
  tempMin: number
}

export interface HourlyForecastData {
  time: string
  temperature: number
  weatherCode: number
}

export interface WeatherData {
  location: GeocodingResult
  current: CurrentWeatherData
  daily: DailyForecastData[]
  hourly: HourlyForecastData[]
  units: Units
}
