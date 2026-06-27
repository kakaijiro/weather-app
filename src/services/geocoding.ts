import type { GeocodingResult } from "@/types"

interface GeocodingResponse {
  results?: Array<{
    id: number
    name: string
    country: string
    country_code: string
    latitude: number
    longitude: number
  }>
}

export async function searchCity(query: string): Promise<GeocodingResult[]> {
  const url = new URL("https://geocoding-api.open-meteo.com/v1/search")
  url.searchParams.set("name", query)
  url.searchParams.set("count", "5")
  url.searchParams.set("language", "en")
  url.searchParams.set("format", "json")

  const res = await fetch(url.toString())
  if (!res.ok) throw new Error("Geocoding request failed")

  const data: GeocodingResponse = await res.json()
  return data.results ?? []
}
