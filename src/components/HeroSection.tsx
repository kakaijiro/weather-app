import { SearchBar } from "./SearchBar"

interface HeroSectionProps {
  onSearch: (query: string) => void
  loading?: boolean
}

export function HeroSection({ onSearch, loading }: HeroSectionProps) {
  return (
    <section className="py-10 md:py-14 px-4">
      <h1 className="text-3xl md:text-5xl font-display font-bold text-center mb-8 leading-tight">
        How's the sky looking today?
      </h1>
      <SearchBar onSearch={onSearch} disabled={loading} />
    </section>
  )
}
