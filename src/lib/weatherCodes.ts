export type WeatherIconName =
  | "sunny"
  | "partly-cloudy"
  | "overcast"
  | "fog"
  | "drizzle"
  | "rain"
  | "snow"
  | "storm"

interface WeatherInfo {
  icon: WeatherIconName
  label: string
}

const codeMap: Record<number, WeatherInfo> = {
  0:  { icon: "sunny",          label: "Clear sky" },
  1:  { icon: "partly-cloudy",  label: "Mainly clear" },
  2:  { icon: "partly-cloudy",  label: "Partly cloudy" },
  3:  { icon: "overcast",       label: "Overcast" },
  45: { icon: "fog",            label: "Foggy" },
  48: { icon: "fog",            label: "Icy fog" },
  51: { icon: "drizzle",        label: "Light drizzle" },
  53: { icon: "drizzle",        label: "Drizzle" },
  55: { icon: "drizzle",        label: "Heavy drizzle" },
  56: { icon: "drizzle",        label: "Freezing drizzle" },
  57: { icon: "drizzle",        label: "Heavy freezing drizzle" },
  61: { icon: "rain",           label: "Light rain" },
  63: { icon: "rain",           label: "Rain" },
  65: { icon: "rain",           label: "Heavy rain" },
  66: { icon: "rain",           label: "Freezing rain" },
  67: { icon: "rain",           label: "Heavy freezing rain" },
  71: { icon: "snow",           label: "Light snow" },
  73: { icon: "snow",           label: "Snow" },
  75: { icon: "snow",           label: "Heavy snow" },
  77: { icon: "snow",           label: "Snow grains" },
  80: { icon: "rain",           label: "Light showers" },
  81: { icon: "rain",           label: "Showers" },
  82: { icon: "rain",           label: "Heavy showers" },
  85: { icon: "snow",           label: "Snow showers" },
  86: { icon: "snow",           label: "Heavy snow showers" },
  95: { icon: "storm",          label: "Thunderstorm" },
  96: { icon: "storm",          label: "Thunderstorm with hail" },
  99: { icon: "storm",          label: "Thunderstorm with heavy hail" },
}

export function getWeatherInfo(code: number): WeatherInfo {
  return codeMap[code] ?? { icon: "overcast", label: "Unknown" }
}
