import { useEffect, useRef, useState } from 'react'

/** Status-bar height; the sheet reaching it is what forces dark status text. */
const STATUS_BAR_H = 59

/**
 * The pinned-hero / climbing-sheet behaviour shared by the pets screens.
 *
 * Publishes scroll progress as `--p` (0→1) on the content element and reports
 * whether the sheet has reached the status bar, which is the only part the
 * status text needs as React state.
 */
export function useSheetScroll() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)
  const [covered, setCovered] = useState(false)

  useEffect(() => {
    const scroller = scrollRef.current
    if (!scroller) return

    // Distance the sheet travels before it covers the hero, read from layout so
    // it stays correct when the hero height or the overlap change in CSS.
    const travel =
      sheetRef.current!.getBoundingClientRect().top -
      scroller.getBoundingClientRect().top +
      scroller.scrollTop

    let frame = 0
    const update = () => {
      frame = 0
      const p = travel > 0 ? Math.min(1, Math.max(0, scroller.scrollTop / travel)) : 0
      // Written straight to the DOM — a state update per frame would re-render
      // the whole task list for a purely visual change.
      contentRef.current?.style.setProperty('--p', String(p))

      // Measured, not derived from `p`: the status text may only go dark once
      // the white sheet is actually behind it, otherwise it sits on dark video.
      const sheet = sheetRef.current
      if (sheet) {
        const offset = sheet.getBoundingClientRect().top - scroller.getBoundingClientRect().top
        setCovered(offset <= STATUS_BAR_H)
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    scroller.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      scroller.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return { scrollRef, contentRef, sheetRef, covered }
}
