import { Fragment, useState } from 'react'
import { Phone, TabBar } from '../components/shell'

/** Fixed "current time" for the mock, in minutes since midnight. */
const NOW = 11 * 60 + 20

type PetId = 'burek' | 'nero' | 'fiona'

type Pet = {
  id: PetId
  name: string
  clip: string
  focus: string
  tint: string
  ink: string
  dot: string
}

const PETS: Pet[] = [
  {
    id: 'burek',
    name: 'Burek',
    clip: '/pets/kundelek.mp4',
    focus: 'center 30%',
    tint: '#fdf0d8',
    ink: '#a9742a',
    dot: '#e0a03c',
  },
  {
    id: 'nero',
    name: 'Nero',
    clip: '/pets/owczarek.mp4',
    focus: 'center 26%',
    tint: '#dcf1f0',
    ink: '#12807f',
    dot: '#17a2a2',
  },
  {
    id: 'fiona',
    name: 'Fiona',
    clip: '/pets/pudel.mp4',
    focus: 'center 32%',
    tint: '#fce7ee',
    ink: '#c2456e',
    dot: '#e9698f',
  },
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

const clock = (m: number) =>
  `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`

/** Rano / popołudnie / wieczór — a coarser rhythm than the hour labels. */
const partOf = (m: number) =>
  m < min(12) ? 'Rano' : m < min(17) ? 'Popołudnie' : 'Wieczór'

function CheckIcon() {
  return (
    <svg width="12" height="9" viewBox="0 0 13 10" fill="none">
      <path
        d="M1.5 5.2 4.7 8.4 11.5 1.6"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Clip({ pet, className }: { pet: Pet; className: string }) {
  return (
    <video
      className={className}
      src={pet.clip}
      style={{ objectPosition: pet.focus }}
      autoPlay
      loop
      muted
      playsInline
    />
  )
}

/**
 * The day as one chronological run across every animal. "Wszystkie" is the
 * default filter because interleaving the pets is the whole point — a single
 * pet's list is the narrower, less useful view.
 */
export function DayPlan() {
  const [filter, setFilter] = useState<'all' | PetId>('all')
  const [done, setDone] = useState<string[]>(INITIALLY_DONE)

  const toggle = (id: string) =>
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const visible = TASKS.filter((t) => filter === 'all' || t.pet === filter).sort(
    (a, b) => a.at - b.at,
  )
  const left = visible.filter((t) => !done.includes(t.id)).length

  // The marker belongs before the first task still ahead of us.
  const firstAhead = visible.findIndex((t) => t.at > NOW)

  let part = ''

  return (
    <Phone>
      <div className="screen screen--canvas">
        <div className="screen__content">
          <header className="day__head">
            <p className="day__date">Poniedziałek, 28 lipca</p>
            <div className="day__title">
              <h1>Plan dnia</h1>
              <span className="day__left">{left} do zrobienia</span>
            </div>
          </header>

          <div className="day__filters">
            <button
              className={`filter${filter === 'all' ? ' filter--on' : ''}`}
              onClick={() => setFilter('all')}
              aria-pressed={filter === 'all'}
            >
              <span className="filter__ring">
                <span className="filter__cluster">
                  {PETS.map((pet) => (
                    <Clip key={pet.id} pet={pet} className="" />
                  ))}
                </span>
              </span>
              <span className="filter__name">Wszystkie</span>
            </button>

            {PETS.map((pet) => (
              <button
                key={pet.id}
                className={`filter${filter === pet.id ? ' filter--on' : ''}`}
                onClick={() => setFilter(pet.id)}
                aria-pressed={filter === pet.id}
              >
                <span className="filter__ring">
                  <Clip pet={pet} className="filter__clip" />
                </span>
                <span className="filter__name">{pet.name}</span>
              </button>
            ))}
          </div>

          <div className="day__line">
            {visible.map((task, i) => {
              const pet = PETS.find((p) => p.id === task.pet)!
              const isDone = done.includes(task.id)
              const late = !isDone && task.at < NOW
              const thisPart = partOf(task.at)
              const newPart = thisPart !== part
              part = thisPart

              return (
                <Fragment key={task.id}>
                  {newPart && (
                    <div className="part">
                      <span />
                      <span />
                      <span>{thisPart}</span>
                    </div>
                  )}

                  {i === firstAhead && (
                    <div className="now">
                      <span className="now__pill">{clock(NOW)}</span>
                      <span className="now__knot" />
                      <span className="now__rule" />
                    </div>
                  )}

                  <div
                    className={`slot${isDone ? ' slot--done' : ''}${late ? ' slot--late' : ''}`}
                  >
                    <span className="slot__time">{clock(task.at)}</span>
                    <span
                      className="slot__dot"
                      style={{ ['--dot' as string]: pet.dot }}
                    />
                    <button className="card" onClick={() => toggle(task.id)}>
                      <span className="card__row">
                        <span className="card__box">{isDone && <CheckIcon />}</span>
                        <span className="card__title">{task.title}</span>
                      </span>
                      <span className="card__tags">
                        <span
                          className="tag-pet"
                          style={{ background: pet.tint, color: pet.ink }}
                        >
                          {pet.name}
                        </span>
                        {late && <span className="tag-late">zaległe</span>}
                      </span>
                    </button>
                  </div>
                </Fragment>
              )
            })}

            {visible.length === 0 && (
              <p className="day__empty">Nic zaplanowanego na dziś.</p>
            )}
          </div>
        </div>
      </div>

      <TabBar locale="pl" active={1} />
    </Phone>
  )
}
