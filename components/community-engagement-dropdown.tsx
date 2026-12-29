"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronDown, ChevronRight } from "lucide-react"
import { galleryEvents } from "@/lib/gallery"

export function CommunityEngagementDropdown({ onEventSelect }: { onEventSelect: (slug: string) => void }) {
  const [isOpen, setIsOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  // Close on a click outside or on Escape.
  useEffect(() => {
    if (!isOpen) return
    const onClick = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setIsOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false)
    document.addEventListener("mousedown", onClick)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onClick)
      document.removeEventListener("keydown", onKey)
    }
  }, [isOpen])

  const events = galleryEvents.filter((e) => e.media.length > 0)

  return (
    <div ref={root} className="relative mx-auto mt-8 max-w-xl px-4">
      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left transition-colors hover:bg-slate-50"
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls="community-engagement-dropdown"
      >
        <span className="font-medium text-slate-900">View Community Engagement</span>
        <ChevronDown className={`h-5 w-5 text-violet-600 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div
          id="community-engagement-dropdown"
          className="absolute left-4 right-4 top-full z-50 mt-2 rounded-lg border border-slate-200 bg-white shadow-lg"
        >
          <div className="p-4">
            <h3 className="text-xl font-bold text-slate-900">Community Engagement Events</h3>
            <p className="mt-1 pb-2 text-sm text-slate-500">Click an event to view photos and videos</p>

            <div className="max-h-96 space-y-1 overflow-y-auto">
              {events.map((event) => (
                <button
                  key={event.slug}
                  type="button"
                  onClick={() => {
                    setIsOpen(false)
                    onEventSelect(event.slug)
                  }}
                  className="w-full cursor-pointer rounded-lg border-b border-slate-100 px-3 py-2.5 text-left transition-colors hover:bg-slate-50"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: event.accent.from }} />
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-900">{event.name}</p>
                      <p className="text-xs text-slate-500">
                        {event.kind} • {event.dateLabel} • {event.place}
                      </p>
                    </div>
                  </div>
                  <div className="mt-1 flex items-center gap-1 pl-5 text-xs text-slate-400">
                    <ChevronRight className="h-3 w-3" />
                    <span>{event.media.length} media</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
