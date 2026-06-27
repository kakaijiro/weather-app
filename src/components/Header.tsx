import { Settings } from "lucide-react"
import type { Units } from "@/types"
import { UnitsDropdown } from "./UnitsDropdown"

interface HeaderProps {
  units: Units
  onUnitsChange: (units: Units) => void
}

export function Header({ units, onUnitsChange }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 md:px-8 py-4 border-b border-white/5">
      <div className="flex items-center gap-[10px] overflow-hidden">
        <Settings className="w-9 h-9 shrink-0 text-primary" strokeWidth={1.5} />
        <span className="font-display font-bold text-[22px] leading-none text-white whitespace-nowrap">Weather Now</span>
      </div>
      <UnitsDropdown units={units} onChange={onUnitsChange} />
    </header>
  )
}
