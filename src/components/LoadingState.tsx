import iconLoading from "@/assets/ui/icon-loading.svg"

export function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <img
        src={iconLoading}
        alt="Loading"
        className="w-12 h-12 animate-spin"
      />
      <p className="text-muted-foreground text-sm">Loading weather data...</p>
    </div>
  )
}
