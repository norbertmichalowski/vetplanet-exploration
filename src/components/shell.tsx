import type { ReactNode } from 'react'
import { Dog, Footprints, Heartbeat, MapTrifold } from '@phosphor-icons/react'
import {
  ArrowRight,
  BatteryIcon,
  CardIcon,
  CloseIcon,
  ConsultIcon,
  InsuranceIcon,
  OpticsIcon,
  SearchIcon,
  SignalIcon,
  TodayIcon,
  WifiIcon,
} from './icons'
import { Berry } from './art'

export function Phone({
  children,
  /** Lay the status bar over the content — for screens with full-bleed media. */
  overlayStatus = false,
  statusTone = 'dark',
}: {
  children: ReactNode
  overlayStatus?: boolean
  statusTone?: 'dark' | 'light'
}) {
  return (
    <div className={`phone${overlayStatus ? ' phone--overlay-status' : ''}`}>
      <StatusBar tone={statusTone} />
      {children}
    </div>
  )
}

/**
 * The peach field, the daily-goal ring and the white hill. The ring sits below
 * the hill so only its top arc is visible, exactly as in the reference.
 */
export function HeroBackdrop() {
  return (
    <>
      <div className="screen__backdrop" />
      <div className="goal-ring" />
      <span className="goal-label">2 500</span>
      <div className="screen__hill" />
    </>
  )
}

function StatusBar({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <div className={`statusbar${tone === 'light' ? ' statusbar--light' : ''}`}>
      <span className="statusbar__time">9:41</span>
      <span className="statusbar__icons">
        <SignalIcon />
        <WifiIcon />
        <BatteryIcon />
      </span>
    </div>
  )
}

/* ------------------------------------------------------------------ top bar */

type TopBarProps = {
  avatar: ReactNode
  searchLabel: string
  /** When set, the berry button shows a running total instead of just the icon. */
  berryCount?: number
}

export function TopBar({ avatar, searchLabel, berryCount }: TopBarProps) {
  return (
    <div className="topbar">
      {avatar}
      <div className="search">
        <SearchIcon />
        <span className="search__label">{searchLabel}</span>
      </div>
      <button className="pill-btn" aria-label="Berries">
        <Berry size={26} />
        {berryCount !== undefined && (
          <span className="pill-btn__count">{berryCount}</span>
        )}
      </button>
      <button className="pill-btn pill-btn--indigo" aria-label="Membership card">
        <CardIcon />
      </button>
    </div>
  )
}

export function InitialsAvatar({ initials }: { initials: string }) {
  return <div className="avatar avatar--initials">{initials}</div>
}

export function PhotoAvatar({ children }: { children: ReactNode }) {
  return <div className="avatar avatar--photo">{children}</div>
}

/* ------------------------------------------------------------------ tooltip */

export function Tooltip({
  children,
  tail = '50%',
}: {
  children: ReactNode
  tail?: string
}) {
  return (
    <div className="tooltip" style={{ ['--tail' as string]: tail }}>
      {children}
    </div>
  )
}

/* -------------------------------------------------------------------- cards */

export function Banner({
  title,
  link,
  art,
  dismissible,
}: {
  title: string
  link: string
  art: ReactNode
  dismissible?: boolean
}) {
  return (
    <div className="banner">
      <p className="banner__title">{title}</p>
      <p className="banner__link">{link}</p>
      <div className="banner__art">{art}</div>
      {dismissible && (
        <button className="banner__close" aria-label="Dismiss">
          <CloseIcon />
        </button>
      )}
    </div>
  )
}

export function RowCard({
  icon,
  title,
  reward,
}: {
  icon: ReactNode
  title: string
  reward: string
}) {
  return (
    <button className="row-card">
      <span className="row-card__icon">{icon}</span>
      <span className="row-card__body">
        <span className="row-card__title" style={{ display: 'block' }}>
          {title}
        </span>
        <span className="row-card__meta">
          {reward}
          <Berry size={20} />
        </span>
      </span>
      <span className="row-card__chevron">
        <ArrowRight />
      </span>
    </button>
  )
}

/* ------------------------------------------------------------------ tab bar */

const TABS = {
  en: ['Today', 'Consult', 'Insurance', 'Optics'],
  fr: ['Aujourd’hui', 'Consulter', 'Assurance', 'Optique'],
  pl: ['Pupil', 'Opieka', 'Mapa', 'Spacery'],
}

export function TabBar({
  locale = 'en',
  badge,
  active = 0,
  avatar,
}: {
  locale?: keyof typeof TABS
  badge?: boolean
  active?: number
  /**
   * Trailing profile bubble. Opt-in on purpose: the bubble should carry the
   * user's own pet, and a screen it does not suit should simply omit it. There
   * is no default, so the Alan mascot cannot turn up by accident.
   */
  avatar?: ReactNode
}) {
  const hasAvatar = avatar !== undefined
  const labels = TABS[locale]
  const icons =
    locale === 'pl'
      ? // Phosphor, weight matched to the hand-traced set used by the other locales
        [
          <Dog key="pupil" size={26} weight={active === 0 ? 'fill' : 'regular'} />,
          <Heartbeat key="opieka" size={26} weight={active === 1 ? 'fill' : 'regular'} />,
          <MapTrifold key="mapa" size={26} weight={active === 2 ? 'fill' : 'regular'} />,
          <Footprints key="spacery" size={26} weight={active === 3 ? 'fill' : 'regular'} />,
        ]
      : [
          <TodayIcon key="t" active={active === 0} />,
          <ConsultIcon key="c" />,
          <InsuranceIcon key="i" />,
          <OpticsIcon key="o" />,
        ]

  return (
    <nav className="tabbar">
      <div className={`tabbar__pill${hasAvatar ? '' : ' tabbar__pill--full'}`}>
        {labels.map((label, i) => (
          <button key={label} className={`tab${i === active ? ' tab--active' : ''}`}>
            {icons[i]}
            <span className="tab__label">{label}</span>
          </button>
        ))}
      </div>
      {hasAvatar && (
        <button className="tabbar__avatar" aria-label="Profile">
          {avatar}
          {badge && <span className="tabbar__badge" />}
        </button>
      )}
    </nav>
  )
}
