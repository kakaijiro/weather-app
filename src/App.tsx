import { useState, useEffect, useCallback } from "react"
import type { WeatherData, GeocodingResult, Units } from "@/types"
import { fetchWeather } from "@/services/weather"
import { searchCity } from "@/services/geocoding"
import { useLocalStorage } from "@/hooks/useLocalStorage"

import { Header } from "@/components/Header"
import { HeroSection } from "@/components/HeroSection"
import { CurrentWeather } from "@/components/CurrentWeather"
import { WeatherMetrics } from "@/components/WeatherMetrics"
import { DailyForecast } from "@/components/DailyForecast"
import { HourlyForecast } from "@/components/HourlyForecast"
import { LoadingState } from "@/components/LoadingState"
import { ErrorState } from "@/components/ErrorState"

const TOKYO_DEFAULT: GeocodingResult = {
  id: 1850147,
  name: "Tokyo",
  country: "Japan",
  country_code: "JP",
  latitude: 35.6762,
  longitude: 139.6503,
}

export default function App() {
  const [units, setUnits] = useLocalStorage<Units>("weather-units", "metric")
  const [lastCity, setLastCity] = useLocalStorage<GeocodingResult | null>("weather-city", null)

  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedDay, setSelectedDay] = useState(0)

  const loadWeather = useCallback(
    async (location: GeocodingResult, currentUnits: Units) => {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchWeather(location, currentUnits)
        setWeatherData(data)
        setLastCity(location)
        setSelectedDay(0)
      } catch {
        setError("Failed to load weather data")
      } finally {
        setLoading(false)
      }
    },
    [setLastCity]
  )

  // Initial load
  useEffect(() => {
    const city = lastCity ?? TOKYO_DEFAULT
    loadWeather(city, units)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Reload when units change (if we have a city)
  useEffect(() => {
    if (weatherData) {
      loadWeather(weatherData.location, units)
    }
    // Only trigger when units change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [units])

  async function handleSearch(query: string) {
    setLoading(true)
    setError(null)
    try {
      const results = await searchCity(query)
      if (!results.length) {
        setError("No locations found. Try a different city name.")
        setLoading(false)
        return
      }
      await loadWeather(results[0], units)
    } catch {
      setError("Search failed. Please check your connection and try again.")
      setLoading(false)
    }
  }

  function handleRetry() {
    const city = weatherData?.location ?? lastCity ?? TOKYO_DEFAULT
    loadWeather(city, units)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header units={units} onUnitsChange={setUnits} />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 pb-10">
        <HeroSection onSearch={handleSearch} loading={loading} />

        {loading && <LoadingState />}

        {!loading && error && !weatherData && (
          <ErrorState onRetry={handleRetry} />
        )}

        {!loading && weatherData && (
          <>
            {error && (
              <div className="mb-4 p-3 bg-destructive/10 text-destructive rounded-xl text-sm text-center">
                {error} —{" "}
                <button onClick={handleRetry} className="underline">retry</button>
              </div>
            )}

            {/* Desktop: 2-column layout. Mobile: 1-column */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Left column */}
              <div className="flex flex-col gap-4 flex-1 min-w-0">
                <CurrentWeather data={weatherData} />
                <WeatherMetrics data={weatherData} />
                <div className="lg:flex-1">
                  <DailyForecast
                    data={weatherData}
                    selectedDay={selectedDay}
                    onSelectDay={setSelectedDay}
                  />
                </div>
              </div>

              {/* Right column — hourly */}
              <div className="lg:w-[320px] xl:w-[360px] flex-shrink-0 lg:flex lg:flex-col">
                <HourlyForecast
                  data={weatherData}
                  selectedDay={selectedDay}
                  onSelectDay={setSelectedDay}
                />
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
