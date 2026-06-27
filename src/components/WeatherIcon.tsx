import { getWeatherInfo } from "@/lib/weatherCodes"
import iconSunny from "@/assets/icons/icon-sunny.png"
import iconPartlyCloudy from "@/assets/icons/icon-partly-cloudy.png"
import iconOvercast from "@/assets/icons/icon-overcast.png"
import iconFog from "@/assets/icons/icon-fog.png"
import iconDrizzle from "@/assets/icons/icon-drizzle.png"
import iconRain from "@/assets/icons/icon-rain.png"
import iconSnow from "@/assets/icons/icon-snow.png"
import iconStorm from "@/assets/icons/icon-storm.png"

const iconMap: Record<string, string> = {
  sunny:          iconSunny,
  "partly-cloudy": iconPartlyCloudy,
  overcast:       iconOvercast,
  fog:            iconFog,
  drizzle:        iconDrizzle,
  rain:           iconRain,
  snow:           iconSnow,
  storm:          iconStorm,
}

interface WeatherIconProps {
  code: number
  className?: string
}

export function WeatherIcon({ code, className }: WeatherIconProps) {
  const info = getWeatherInfo(code)
  const src = iconMap[info.icon]
  return (
    <img
      src={src}
      alt={info.label}
      className={className}
      onError={(e) => { (e.currentTarget as HTMLImageElement).src = iconSunny }}
    />
  )
}
