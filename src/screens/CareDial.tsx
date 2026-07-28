import { useState } from 'react'
import { Phone, TabBar } from '../components/shell'

/** Fixed "current time" for the mock, in minutes since midnight. */
const NOW = 11 * 60 + 20

type PetId = 'burek' | 'nero' | 'fiona'

type Pet = { id: PetId; name: string; clip: string; focus: string; accent: string }

const PETS: Pet[] = [
  { id: 'burek', name: 'Burek', clip: '/pets/kundelek.mp4', focus: 'center 30%', accent: '#e0a03c' },
  { id: 'nero', name: 'Nero', clip: '/pets/owczarek.mp4', focus: 'center 26%', accent: '#17a2a2' },
  { id: 'fiona', name: 'Fiona', clip: '/pets/pudel.mp4', focus: 'center 32%', accent: '#e9698f' },
]

type Task = { id: string; title: string; pet: PetId; at: number }

const min = (h: number, m = 0) => h * 60 + m

const TASKS: Task[] = [
  { id: 'a', title: 'Tabletka na kleszcze', pet: 'burek', at: min(7, 30) },
  { id: 'b', title: 'Spacer 30 min', pet: 'fiona', at: min(8) },
  { id: 'c', title: 'Zmiana opatrunku', pet: 'nero', at: min(10) },
  { id: 'd', title: 'Szczepienie na wściekliznę', pet: 'nero', at: min(14) },
  { id: 'e', title: 'Spacer wieczorny', pet: 'burek', at: min(17, 30) },
  { id: 'f', title: 'Karma hipoalergiczna', pet: 'fiona', at: min(20) },
]

const INITIALLY_DONE = ['a', 'b']

const clock = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`

/* -- Disc geometry --------------------------------------------------------- */

const SLICE = 360 / PETS.length

/** Point on a circle of radius `r`% around the box centre, in clip-path units. */
const at = (deg: number, r = 150) => {
  const rad = ((deg - 90) * Math.PI) / 180
  return `${(50 + r * Math.cos(rad)).toFixed(1)}% ${(50 + r * Math.sin(rad)).toFixed(1)}%`
}

/**
 * Sector for wedge `i`. Points sit at 150% radius so the polygon's chords stay
 * outside the disc; the parent's circular clip supplies the outer edge.
 */
const sector = (i: number) => {
  const start = i * SLICE
  const mids = [start, start + SLICE / 2, start + SLICE]
  return `polygon(50% 50%, ${mids.map((d) => at(d)).join(', ')})`
}

const ARC_R = 144
const ARC_C = 2 * Math.PI * ARC_R

function Clip({ pet }: { pet: Pet }) {
  return (
    <video src={pet.clip} style={{ objectPosition: pet.focus }} autoPlay loop muted playsInline />
  )
}

function CheckIcon() {
  return (
    <svg width="13" height="10" viewBox="0 0 13 10" fill="none">
      <path
        d="M1.5 5.2 4.7 8.4 11.5 1.6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * The pack as one disc. Every animal is on screen at once, so "wszystkie" is
 * simply the disc at rest rather than an extra control; focusing a pet expands
 * its wedge, and the hub collapses back.
 */
export function CareDial() {
  const [scope, setScope] = useState<'all' | PetId>('all')
  const [done, setDone] = useState<string[]>(INITIALLY_DONE)

  const toggle = (id: string) =>
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const scoreOf = (pet?: PetId) => {
    const set = pet ? TASKS.filter((t) => t.pet === pet) : TASKS
    return { done: set.filter((t) => done.includes(t.id)).length, total: set.length }
  }

  const focused = scope === 'all' ? null : PETS.find((p) => p.id === scope)!
  const score = scoreOf(focused?.id)
  const visible = TASKS.filter((t) => !focused || t.pet === focused.id).sort(
    (a, b) => a.at - b.at,
  )
  const next = visible.find((t) => !done.includes(t.id))

  return (
    <Phone>
      <div className="screen screen--canvas">
        <div className="screen__content dialscreen">
          <header className="dialscreen__head">
            <p className="dialscreen__date">Poniedziałek, 28 lipca</p>
            <h1 className="dialscreen__title">Opieka</h1>
          </header>

          <div className={`dial${focused ? ' dial--focused' : ''}`}>
            <svg className="dial__arc" width="296" height="296" aria-hidden>
              <circle cx="148" cy="148" r={ARC_R} fill="none" stroke="#e7e4ec" strokeWidth="4" />
              <circle
                cx="148"
                cy="148"
                r={ARC_R}
                fill="none"
                stroke={focused ? focused.accent : 'var(--indigo)'}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={ARC_C}
                strokeDashoffset={ARC_C * (1 - score.done / score.total)}
                transform="rotate(-90 148 148)"
                style={{ transition: 'stroke-dashoffset 0.45s cubic-bezier(0.4, 0, 0.2, 1)' }}
              />
            </svg>

            <div className="dial__disc">
              {PETS.map((pet, i) => (
                <button
                  key={pet.id}
                  className="wedge"
                  style={{ clipPath: sector(i) }}
                  onClick={() => setScope(pet.id)}
                  aria-label={`Pokaż ${pet.name}`}
                >
                  <Clip pet={pet} />
                </button>
              ))}

              <div className="dial__focus">{focused && <Clip pet={focused} />}</div>

              <svg className="dial__spokes" width="268" height="268" aria-hidden>
                {PETS.map((_, i) => {
                  const rad = ((i * SLICE - 90) * Math.PI) / 180
                  return (
                    <line
                      key={i}
                      x1="134"
                      y1="134"
                      x2={134 + 134 * Math.cos(rad)}
                      y2={134 + 134 * Math.sin(rad)}
                      stroke="#fff"
                      strokeWidth="3.5"
                    />
                  )
                })}
              </svg>
            </div>

            <button
              className="dial__hub"
              onClick={() => setScope('all')}
              aria-label={focused ? 'Pokaż wszystkie' : 'Wszystkie zwierzaki'}
            >
              <span className="dial__hub-name">{focused ? focused.name : 'Wszystkie'}</span>
              <span className="dial__hub-score">
                {score.done}/{score.total}
              </span>
              {focused && (
                <span className="dial__hub-back">
                  {PETS.map((p) => (
                    <i key={p.id} style={{ background: p.accent }} />
                  ))}
                </span>
              )}
            </button>
          </div>

          <div className="dialscreen__scope">
            <b>{focused ? focused.name : `${PETS.length} zwierzaki`}</b>
            <span>{next ? `Następne o ${clock(next.at)}` : 'Wszystko zrobione'}</span>
          </div>

          <div className="dialscreen__list">
            {visible.map((task) => {
              const pet = PETS.find((p) => p.id === task.pet)!
              const isDone = done.includes(task.id)
              const late = !isDone && task.at < NOW

              return (
                <button
                  key={task.id}
                  className={`brief${isDone ? ' brief--done' : ''}${late ? ' brief--late' : ''}`}
                  onClick={() => toggle(task.id)}
                >
                  <span className="brief__rule" style={{ ['--rule' as string]: pet.accent }} />
                  <span className="brief__body">
                    <span className="brief__title">{task.title}</span>
                    <span className="brief__meta">
                      {focused ? clock(task.at) : `${pet.name} · ${clock(task.at)}`}
                      {late && ' · zaległe'}
                    </span>
                  </span>
                  <span className="brief__check">{isDone && <CheckIcon />}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* No profile bubble: the disc already holds every animal. */}
      <TabBar locale="pl" active={1} />
    </Phone>
  )
}
