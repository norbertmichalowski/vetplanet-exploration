/* UI iconography traced from the reference screens. */

export function SignalIcon() {
  return (
    <svg width="19" height="13" viewBox="0 0 19 13" fill="currentColor">
      <rect x="0" y="9" width="3" height="4" rx="1" />
      <rect x="5.3" y="6.3" width="3" height="6.7" rx="1" />
      <rect x="10.6" y="3.2" width="3" height="9.8" rx="1" />
      <rect x="15.9" y="0" width="3" height="13" rx="1" />
    </svg>
  )
}

export function WifiIcon() {
  return (
    <svg width="18" height="13" viewBox="0 0 18 13" fill="currentColor">
      <path d="M9 12.6 6.2 9.3a4.3 4.3 0 0 1 5.6 0L9 12.6Z" />
      <path
        d="M2.9 5.6a9.1 9.1 0 0 1 12.2 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M5.5 8.4a5.5 5.5 0 0 1 7 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

export function BatteryIcon() {
  return (
    <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
      <rect
        x="0.6"
        y="0.6"
        width="23"
        height="11.8"
        rx="3.6"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.1"
      />
      <rect x="2.2" y="2.2" width="19.8" height="8.6" rx="2.4" fill="currentColor" />
      <path
        d="M25.2 4.4v4.2a2.2 2.2 0 0 0 0-4.2Z"
        fill="currentColor"
        fillOpacity="0.4"
      />
    </svg>
  )
}

export function SearchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle
        cx="9.6"
        cy="9.6"
        r="6.4"
        stroke="#9c9ca3"
        strokeWidth="2.1"
      />
      <path
        d="M14.6 14.6 19.4 19.4"
        stroke="#9c9ca3"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** The indigo "contact card" glyph in the top-right button. */
export function CardIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <rect x="1.5" y="4" width="23" height="18" rx="5" fill="#5b4cf2" />
      <circle cx="9.4" cy="11.6" r="2.5" fill="#fff" />
      <path
        d="M5.2 18.2c.5-2.3 2.2-3.5 4.2-3.5s3.7 1.2 4.2 3.5H5.2Z"
        fill="#fff"
      />
      <rect x="16" y="10.4" width="5.6" height="2.1" rx="1.05" fill="#fff" />
      <rect x="16" y="14.4" width="5.6" height="2.1" rx="1.05" fill="#fff" />
    </svg>
  )
}

export function CloseIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 19 19" fill="none">
      <path
        d="M3.5 3.5 15.5 15.5M15.5 3.5 3.5 15.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Long thin arrow used as the row-card affordance. */
export function ArrowRight() {
  return (
    <svg width="26" height="20" viewBox="0 0 26 20" fill="none">
      <path
        d="M2 10h21M15.5 2.5 23 10l-7.5 7.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* ---------------------------------------------------------------- tab bar */

export function TodayIcon({ active }: { active?: boolean }) {
  const fill = active ? '#5b4cf2' : '#1c1c1f'
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <path
        d="M13 1.6c1.9 0 3.5 1.3 4 3 1.7-.6 3.7-.2 5 1.1s1.7 3.3 1.1 5c1.7.5 3 2.1 3 4s-1.3 3.5-3 4c.6 1.7.2 3.7-1.1 5s-3.3 1.7-5 1.1c-.5 1.7-2.1 3-4 3s-3.5-1.3-4-3c-1.7.6-3.7.2-5-1.1s-1.7-3.3-1.1-5c-1.7-.5-3-2.1-3-4s1.3-3.5 3-4c-.6-1.7-.2-3.7 1.1-5s3.3-1.7 5-1.1c.5-1.7 2.1-3 4-3Z"
        fill={fill}
      />
      <path
        d="M13 18.4c-.3 0-.6-.1-.8-.3l-3.9-3.5c-1.6-1.4-1.7-3.6-.3-5 1.2-1.2 3.1-1.2 4.4-.1l.6.5.6-.5c1.3-1.1 3.2-1.1 4.4.1 1.4 1.4 1.3 3.6-.3 5l-3.9 3.5c-.2.2-.5.3-.8.3Z"
        fill="#fff"
      />
    </svg>
  )
}

export function ConsultIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#1c1c1f">
      <path
        d="M6.2 3.2v6.1a5 5 0 0 0 10 0V3.2"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M4.3 3.2h3.7M14.4 3.2h3.7" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M11.2 14.1v3.6a5 5 0 0 0 10 0v-1.4"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="21.2" cy="13.4" r="2.6" strokeWidth="2.2" />
    </svg>
  )
}

export function InsuranceIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#1c1c1f">
      <path
        d="M2.4 15.2C2.4 9.4 7.1 4.7 13 4.7s10.6 4.7 10.6 10.5c-1.8 0-2.7-1.5-3.5-1.5s-1.7 1.5-3.5 1.5-2.7-1.5-3.6-1.5-1.7 1.5-3.5 1.5-2.7-1.5-3.5-1.5-1.7 1.5-3.6 1.5Z"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M13 15.4v4.7a2.6 2.6 0 0 1-5.2 0"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M13 4.7c-1-1.9.2-3.5 1.7-3.5 1 0 1.6.6 1.8 1.2.2-.6.8-1.2 1.8-1.2 1.5 0 2.7 1.6 1.7 3.5"
        strokeWidth="2"
        strokeLinejoin="round"
        transform="translate(-3.6 -.4)"
      />
    </svg>
  )
}

export function PawIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="#1c1c1f">
      <ellipse cx="6.6" cy="9.4" rx="3.4" ry="4.4" transform="rotate(-18 6.6 9.4)" />
      <ellipse cx="19.4" cy="9.4" rx="3.4" ry="4.4" transform="rotate(18 19.4 9.4)" />
      <ellipse cx="11.4" cy="5.4" rx="3.1" ry="4.1" transform="rotate(-7 11.4 5.4)" />
      <ellipse cx="18.4" cy="4.6" rx="2.9" ry="3.9" transform="rotate(10 18.4 4.6)" />
      <path d="M13 12.4c3.6 0 7 3 7 6.4 0 2.6-2 4-4.4 4-1 0-1.8-.3-2.6-.3s-1.6.3-2.6.3c-2.4 0-4.4-1.4-4.4-4 0-3.4 3.4-6.4 7-6.4Z" />
    </svg>
  )
}

export function CalendarIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#1c1c1f">
      <rect x="2.6" y="4.8" width="20.8" height="18.6" rx="4.4" strokeWidth="2.2" />
      <path d="M2.6 10.4h20.8" strokeWidth="2.2" />
      <path d="M8.2 2.4v4.4M17.8 2.4v4.4" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="9" cy="16" r="1.6" fill="#1c1c1f" stroke="none" />
      <circle cx="15.4" cy="16" r="1.6" fill="#1c1c1f" stroke="none" />
    </svg>
  )
}

export function PharmacyIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#1c1c1f">
      <rect
        x="1.6"
        y="8.2"
        width="22.8"
        height="12.4"
        rx="6.2"
        strokeWidth="2.2"
        transform="rotate(-38 13 14.4)"
      />
      <path d="M9.4 8.2 16.6 20.6" strokeWidth="2.2" transform="rotate(-38 13 14.4)" />
    </svg>
  )
}

/** Optics is literally set as the characters "6ə" in the product. */
export function OpticsIcon() {
  return (
    <svg width="34" height="26" viewBox="0 0 34 26" fill="none" stroke="#1c1c1f">
      <circle cx="8.4" cy="16.4" r="6.2" strokeWidth="2.2" />
      <circle cx="25.6" cy="16.4" r="6.2" strokeWidth="2.2" />
      <path d="M2.6 12.8C3.4 6.4 6.6 3.2 12 2.6" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M31.4 12.8C30.6 6.4 27.4 3.2 22 2.6" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}
