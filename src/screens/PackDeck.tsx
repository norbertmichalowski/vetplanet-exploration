import { useState } from 'react'
import { BowlFood, Footprints, Pill, Plus, Scales } from '@phosphor-icons/react'
import { Phone, TabBar } from '../components/shell'

/** Fixed "current time" for the mock, in minutes since midnight. */
const NOW = 11 * 60 + 20

type PetId = 'burek' | 'nero' | 'fiona'

type Pet = {
  id: PetId
  name: string
  breed: string
  clip: string
  focus: string
  tint: string
  ink: string
}

const PETS: Pet[] = [
  {
    id: 'burek',
    name: 'Burek',
    breed: 'Mieszaniec · 3 lata',
    clip: '/pets/kundelek.mp4',
    focus: 'center 28%',
    tint: '#fdf0d8',
    ink: '#a9742a',
  },
  {
    id: 'nero',
    name: 'Nero',
    breed: 'Owczarek niemiecki · 5 lat',
    clip: '/pets/owczarek.mp4',
    focus: 'center 24%',
    tint: '#dcf1f0',
    ink: '#12807f',
  },
  {
    id: 'fiona',
    name: 'Fiona',
    breed: 'Pudel miniaturowy · 2 lata',
    clip: '/pets/pudel.mp4',
    focus: 'center 30%',
    tint: '#fce7ee',
    ink: '#c2456e',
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

const clock = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`

const QUICK = [
  { label: 'Spacer', Icon: Footprints },
  { label: 'Karma', Icon: BowlFood },
  { label: 'Leki', Icon: Pill },
  { label: 'Waga', Icon: Scales },
]

/* -- Deck geometry ---------------------------------------------------------
   Cards share one size; only transform changes, so switching never remounts a
   clip and the video keeps playing through the move. */

/** Fanned out: every pet readable at once — this is the "wszystkie" state. */
const FAN = [
  { x: -132, rot: -8, s: 0.74 },
  { x: 0, rot: 0, s: 0.74 },
  { x: 132, rot: 8, s: 0.74 },
]

/** One in front, the rest tucked behind and peeking off the edges. */
const FRONT = { x: 0, rot: 0, s: 1 }
const BEHIND = [
  { x: -150, rot: -10, s: 0.82 },
  { x: 150, rot: 10, s: 0.82 },
]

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

/**
 * The pack as a deck. One card leads and the others tuck behind it; the
 * "Wszystkie" pill fans the deck so every animal is readable at once. Below,
 * the screen carries the layers a care view actually needs rather than empty
 * canvas: the day's numbers, quick logging, the list, and a way to add to it.
 */
export function PackDeck() {
  const [front, setFront] = useState<PetId | null>('nero')
  const [done, setDone] = useState<string[]>(INITIALLY_DONE)

  const toggle = (id: string) =>
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const frontPet = front ? PETS.find((p) => p.id === front)! : null

  const place = (pet: Pet, i: number) => {
    if (!front) return FAN[i]
    if (pet.id === front) return FRONT
    const others = PETS.filter((p) => p.id !== front)
    return BEHIND[others.findIndex((p) => p.id === pet.id)]
  }

  const visible = TASKS.filter((t) => !front || t.pet === front).sort((a, b) => a.at - b.at)
  const openTasks = visible.filter((t) => !done.includes(t.id))
  const late = openTasks.filter((t) => t.at < NOW)
  const next = openTasks.find((t) => t.at >= NOW) ?? openTasks[0]

  return (
    <Phone>
      <div className="screen screen--canvas">
        <div className="screen__content">
          <header className="deckscreen__head">
            <div>
              <p className="deckscreen__date">Poniedziałek, 28 lipca</p>
              <h1 className="deckscreen__title">{frontPet ? frontPet.name : 'Cała sfora'}</h1>
            </div>
            <button
              className={`allpill${front ? '' : ' allpill--on'}`}
              onClick={() => setFront(null)}
              aria-pressed={!front}
            >
              <span className="allpill__dots">
                <i />
                <i />
                <i />
              </span>
              Wszystkie
            </button>
          </header>

          <div className="deck">
            {PETS.map((pet, i) => {
              const at = place(pet, i)
              const isFront = pet.id === front
              return (
                <button
                  key={pet.id}
                  className="deckcard"
                  style={{
                    transform: `translateX(${at.x}px) rotate(${at.rot}deg) scale(${at.s})`,
                    zIndex: isFront ? 3 : front ? 1 : 2,
                    opacity: front && !isFront ? 0.62 : 1,
                  }}
                  onClick={() => setFront(pet.id)}
                  aria-label={`Pokaż ${pet.name}`}
                >
                  <video
                    src={pet.clip}
                    style={{ objectPosition: pet.focus }}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                  <span className="deckcard__veil" />
                  {/* Tucked cards run off the frame, so their captions would be
                      sliced mid-word; only the lead — or the whole fan — is
                      labelled. */}
                  {(!front || isFront) && (
                    <span className="deckcard__name">
                      <b>{pet.name}</b>
                      <span>{pet.breed}</span>
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <div className="stats">
            <div className="stat">
              <b>
                {visible.length - openTasks.length}/{visible.length}
              </b>
              <span>zrobione dziś</span>
            </div>
            <div className={`stat${late.length ? ' stat--alert' : ''}`}>
              <b>{late.length}</b>
              <span>zaległe</span>
            </div>
            <div className="stat">
              <b>{next ? clock(next.at) : '—'}</b>
              <span>następne</span>
            </div>
          </div>

          <div className="quick">
            {QUICK.map(({ label, Icon }) => (
              <button className="quickchip" key={label}>
                <Icon size={20} weight="regular" />
                {label}
              </button>
            ))}
          </div>

          <div className="deckscreen__section">
            <h2>Zadania</h2>
            <span>{openTasks.length} otwarte</span>
          </div>

          <div className="deckscreen__list">
            {visible.map((task) => {
              const pet = PETS.find((p) => p.id === task.pet)!
              const isDone = done.includes(task.id)
              const isLate = !isDone && task.at < NOW

              return (
                <button
                  key={task.id}
                  className={`duty${isDone ? ' duty--done' : ''}${isLate ? ' duty--late' : ''}`}
                  onClick={() => toggle(task.id)}
                >
                  <span
                    className="duty__tile"
                    style={{ background: pet.tint, color: pet.ink }}
                  >
                    {pet.name[0]}
                  </span>
                  <span className="duty__body">
                    <span className="duty__title">{task.title}</span>
                    <span className="duty__meta">
                      {front ? clock(task.at) : `${pet.name} · ${clock(task.at)}`}
                      {isLate && ' · zaległe'}
                    </span>
                  </span>
                  <span className="duty__check">{isDone && <CheckIcon />}</span>
                </button>
              )
            })}

            <button className="addduty">
              <Plus size={17} weight="bold" />
              Dodaj zadanie
            </button>
          </div>
        </div>
      </div>

      {/* No bubble: fanned out, the screen covers every animal. */}
      <TabBar locale="pl" active={0} />
    </Phone>
  )
}
