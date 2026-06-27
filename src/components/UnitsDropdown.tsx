import { useState, useRef, useEffect } from "react"
import { Settings, ChevronDown, Check } from "lucide-react"
import type { Units } from "@/types"

interface UnitsDropdownProps {
  units: Units
  onChange: (units: Units) => void
}

export function UnitsDropdown({ units, onChange }: UnitsDropdownProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const isMetric = units === "metric"

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  function switchUnits(next: Units) {
    onChange(next)
    setOpen(false)
  }

  return (
    <div ref={ref} className="relative">
      {/* Trigger button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 bg-card hover:bg-card-hover rounded-xl px-4 py-2 text-sm font-medium transition-colors"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Settings className="w-4 h-4" strokeWidth={1.75} />
        Units
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          strokeWidth={1.75}
        />
      </button>

      {/* Dropdown panel */}
      {open && (
        <div className="absolute right-0 top-full mt-2 z-50 bg-card-alt rounded-xl shadow-xl overflow-hidden w-64">
          {/* Header action */}
          <button
            onClick={() => switchUnits(isMetric ? "imperial" : "metric")}
            className="w-full text-left px-4 py-3.5 text-sm font-semibold text-foreground hover:bg-card-hover transition-colors"
          >
            {isMetric ? "Switch to Imperial" : "Switch to Metric"}
          </button>

          <div className="border-t border-white/10" />

          {/* Temperature */}
          <div className="px-4 pt-3 pb-1">
            <p className="text-xs text-muted-foreground font-medium">Temperature</p>
          </div>
          <UnitRow label="Celsius (°C)"    checked={isMetric}  onClick={() => switchUnits("metric")} />
          <UnitRow label="Fahrenheit (°F)" checked={!isMetric} onClick={() => switchUnits("imperial")} />

          <div className="border-t border-white/10" />

          {/* Wind Speed */}
          <div className="px-4 pt-3 pb-1">
            <p className="text-xs text-muted-foreground font-medium">Wind Speed</p>
          </div>
          <UnitRow label="km/h" checked={isMetric}  onClick={() => switchUnits("metric")} />
          <UnitRow label="mph"  checked={!isMetric} onClick={() => switchUnits("imperial")} />

          <div className="border-t border-white/10" />

          {/* Precipitation */}
          <div className="px-4 pt-3 pb-1">
            <p className="text-xs text-muted-foreground font-medium">Precipitation</p>
          </div>
          <UnitRow label="Millimeters (mm)" checked={isMetric}  onClick={() => switchUnits("metric")} />
          <UnitRow label="Inches (in)"      checked={!isMetric} onClick={() => switchUnits("imperial")} />

          <div className="h-2" />
        </div>
      )}
    </div>
  )
}

function UnitRow({ label, checked, onClick }: { label: string; checked: boolean; onClick: () => void }) {
  return (
    <div className="px-2 py-0.5">
      <button
        onClick={onClick}
        className={`w-full flex items-center justify-between px-3 py-2.5 text-sm transition-colors text-foreground rounded-lg ${
          checked ? "bg-card-hover" : "hover:bg-card-hover"
        }`}
      >
        <span>{label}</span>
        {checked && <Check className="w-3.5 h-3.5 shrink-0 text-foreground" strokeWidth={2.5} />}
      </button>
    </div>
  )
}
