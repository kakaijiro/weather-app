import { useState, type FormEvent } from "react"
import { Search } from "lucide-react"

interface SearchBarProps {
  onSearch: (query: string) => void
  disabled?: boolean
}

export function SearchBar({ onSearch, disabled }: SearchBarProps) {
  const [value, setValue] = useState("")

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = value.trim()
    if (trimmed) onSearch(trimmed)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row gap-3 w-full lg:max-w-lg mx-auto"
    >
      <div className="relative flex-1">
        <Search
          className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none"
          strokeWidth={2}
        />
        <input
          type="text"
          placeholder="Search for a place..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          className="
            w-full pl-10 pr-4 py-3 rounded-xl bg-card-alt text-foreground
            placeholder:text-muted-foreground text-sm
            border border-transparent focus:border-accent/50 focus:outline-none
            transition-colors disabled:opacity-50
          "
        />
      </div>
      <button
        type="submit"
        disabled={disabled || !value.trim()}
        className="
          px-6 py-3 bg-accent hover:bg-accent/90 text-white
          rounded-xl text-sm font-semibold transition-colors
          disabled:opacity-50 disabled:cursor-not-allowed
          focus:outline-none focus:ring-2 focus:ring-accent/50
        "
      >
        Search
      </button>
    </form>
  )
}
