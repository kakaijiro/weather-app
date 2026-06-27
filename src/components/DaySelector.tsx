import { useState, useRef, useEffect } from "react"
import iconDropdown from "@/assets/ui/icon-dropdown.svg"
import iconCheckmark from "@/assets/ui/icon-checkmark.svg"

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

interface DaySelectorProps {
  dates: string[]
  selectedDay: number
  onSelectDay: (day: number) => void
}

export function DaySelector({ dates, selectedDay, onSelectDay }: DaySelectorProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const selectedDate = dates[selectedDay]
  const selectedDayName = selectedDate
    ? DAY_NAMES[new Date(selectedDate + "T00:00:00").getDay()]
    : "Day"

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 bg-card hover:bg-card-hover rounded-lg px-3 py-1.5 text-sm font-medium transition-colors"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {selectedDayName}
        <img
          src={iconDropdown}
          alt=""
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full mt-1 z-50 bg-card-alt rounded-xl shadow-lg overflow-hidden min-w-[100px]"
        >
          {dates.map((date, i) => {
            const dayName = DAY_NAMES[new Date(date + "T00:00:00").getDay()]
            return (
              <li key={date}>
                <button
                  role="option"
                  aria-selected={i === selectedDay}
                  onClick={() => { onSelectDay(i); setOpen(false) }}
                  className={`
                    w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between gap-3
                    ${i === selectedDay
                      ? "text-foreground bg-card-hover"
                      : "text-muted-foreground hover:bg-card-hover hover:text-foreground"
                    }
                  `}
                >
                  {dayName}
                  {i === selectedDay && (
                    <img src={iconCheckmark} alt="" className="w-3 h-3" />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
