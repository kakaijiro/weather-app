import iconRetry from "@/assets/ui/icon-retry.svg"

interface ErrorStateProps {
  onRetry: () => void
}

export function ErrorState({ onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-20 text-center px-4">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="w-16 h-16 text-muted-foreground"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
      </svg>
      <div>
        <h2 className="text-3xl font-display font-bold mb-3">Something went wrong</h2>
        <p className="text-muted-foreground text-base max-w-sm">
          We couldn't connect to the server (API error). Please try again in a few moments.
        </p>
      </div>
      <button
        onClick={onRetry}
        className="flex items-center gap-2 px-5 py-2.5 bg-card hover:bg-card-hover rounded-lg text-sm font-medium transition-colors"
      >
        <img src={iconRetry} alt="" className="w-4 h-4" />
        Retry
      </button>
    </div>
  )
}
