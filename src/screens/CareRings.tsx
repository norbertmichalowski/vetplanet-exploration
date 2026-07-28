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

const R = 36.25
const CIRC = 2 * Math.PI * R

function Dial({ progress, color }: { progress: number; color: string }) {
  return (
    <svg width="76" height="76" aria-hidden>
      <circle cx="38" cy="38" r={R} fill="none" stroke="#e7e4ec" strokeWidth="3.5" />
      <circle
        cx="38"
        cy="38"
        r={R}
        fill="none"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray={CIRC}
        strokeDashoffset={CIRC * (1 - progress)}
        transform="rotate(-90 38 38)"
        style={{ transition: 'stroke-dashoffset 0.45s cubic-bezier(0.4, 0, 0.2, 1)' }}
      />
    </svg>
  )
}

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
 * Care seen through completion rings. The avatar is the readout, not an
 * ornament: it fills its own progress dial, and in the list it appears only
 * where it disambiguates.
 */
export function CareRings() {
  const [scope, setScope] = useState<'all' | PetId>('all')
  const [done, setDone] = useState<string[]>(INITIALLY_DONE)

  const toggle = (id: string) =>
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const scoreOf = (pet?: PetId) => {
    const set = pet ? TASKS.filter((t) => t.pet === pet) : TASKS
    return { done: set.filter((t) => done.includes(t.id)).length, total: set.length }
  }

  const visible = TASKS.filter((t) => scope === 'all' || t.pet === scope).sort(
    (a, b) => a.at - b.at,
  )
  const all = scoreOf()
  const next = visible.find((t) => !done.includes(t.id))

  return (
    <Phone>
      <div className="screen screen--canvas">
        <div className="screen__content">
          <header className="care__head">
            <p className="care__date">Poniedziałek, 28 lipca</p>
            <h1 className="care__title">Opieka</h1>
          </header>

          <div className="rings">
            <button
              className={`ring${scope === 'all' ? ' ring--on' : ''}`}
              onClick={() => setScope('all')}
              aria-pressed={scope === 'all'}
            >
              <span className="ring__dial">
                <Dial progress={all.done / all.total} color="var(--indigo)" />
                <span className="ring__cluster">
                  {PETS.map((pet) => (
                    <Clip key={pet.id} pet={pet} />
                  ))}
                </span>
              </span>
              <span className="ring__name">Wszystkie</span>
              <span className="ring__score">
                {all.done}/{all.total}
              </span>
            </button>

            {PETS.map((pet) => {
              const s = scoreOf(pet.id)
              return (
                <button
                  key={pet.id}
                  className={`ring${scope === pet.id ? ' ring--on' : ''}`}
                  onClick={() => setScope(pet.id)}
                  aria-pressed={scope === pet.id}
                >
                  <span className="ring__dial">
                    <Dial progress={s.done / s.total} color={pet.accent} />
                    <span className="ring__face">
                      <Clip pet={pet} />
                    </span>
                  </span>
                  <span className="ring__name">{pet.name}</span>
                  <span className="ring__score">
                    {s.done}/{s.total}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="care__bar">
            <span className="care__scope">
              {scope === 'all'
                ? `${PETS.length} zwierzaki`
                : PETS.find((p) => p.id === scope)!.name}
            </span>
            <span className="care__next">
              {next ? `Następne o ${clock(next.at)}` : 'Wszystko zrobione'}
            </span>
          </div>

          <div className="care__list">
            {visible.map((task) => {
              const pet = PETS.find((p) => p.id === task.pet)!
              const isDone = done.includes(task.id)
              const late = !isDone && task.at < NOW

              return (
                <button
                  key={task.id}
                  className={`line${isDone ? ' line--done' : ''}${late ? ' line--late' : ''}`}
                  onClick={() => toggle(task.id)}
                >
                  {scope === 'all' ? (
                    <span className="line__face" style={{ ['--edge' as string]: pet.accent }}>
                      <Clip pet={pet} />
                    </span>
                  ) : (
                    <span className="line__slot">{clock(task.at)}</span>
                  )}
                  <span className="line__body">
                    <span className="line__title">{task.title}</span>
                    <span className="line__meta">
                      {scope === 'all' ? `${pet.name} · ${clock(task.at)}` : 'Dziś'}
                      {late && ' · zaległe'}
                    </span>
                  </span>
                  <span className="line__check">{isDone && <CheckIcon />}</span>
                </button>
              )
            })}

            {visible.length === 0 && <p className="care__empty">Nic zaplanowanego.</p>}
          </div>
        </div>
      </div>

      {/* No profile bubble: this screen spans every animal, so a single avatar
          there would contradict the "wszystkie" scope. */}
      <TabBar locale="pl" active={1} />
    </Phone>
  )
}
