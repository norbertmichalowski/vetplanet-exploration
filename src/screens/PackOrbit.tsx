import { useState } from 'react'
import { Phone, TabBar } from '../components/shell'

/** Fixed "current time" for the mock, in minutes since midnight. */
const NOW = 11 * 60 + 20

type PetId = 'burek' | 'nero' | 'fiona'

type Pet = { id: PetId; name: string; breed: string; clip: string; focus: string; accent: string }

const PETS: Pet[] = [
  {
    id: 'burek',
    name: 'Burek',
    breed: 'Mieszaniec · 3 lata',
    clip: '/pets/kundelek.mp4',
    focus: 'center 30%',
    accent: '#e0a03c',
  },
  {
    id: 'nero',
    name: 'Nero',
    breed: 'Owczarek niemiecki · 5 lat',
    clip: '/pets/owczarek.mp4',
    focus: 'center 26%',
    accent: '#17a2a2',
  },
  {
    id: 'fiona',
    name: 'Fiona',
    breed: 'Pudel miniaturowy · 2 lata',
    clip: '/pets/pudel.mp4',
    focus: 'center 32%',
    accent: '#e9698f',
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

/* -- Field geometry --------------------------------------------------------
   Bodies share one base size (190px) and differ only by scale, so a swap is a
   single transform transition rather than a reflow. */

/** Equal footing: three bodies on a ring, no centre — this is "wszystkie". */
const SPREAD = PETS.map((_, i) => {
  const rad = ((-90 + i * 120) * Math.PI) / 180
  return { x: Math.round(86 * Math.cos(rad)), y: Math.round(86 * Math.sin(rad)), s: 0.62 }
})

/** Orbit slots for the two pets that are not leading. */
const SATELLITES = [
  { x: -132, y: 92, s: 0.44 },
  { x: 132, y: 92, s: 0.44 },
]

const LEAD = { x: 0, y: 0, s: 1 }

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
 * The pack as a field of bodies. The lead pet holds the centre at full size so
 * its clip reads as motion; tapping a satellite swaps it inward, and tapping
 * the lead spreads all three to equal positions.
 */
export function PackOrbit() {
  const [lead, setLead] = useState<PetId | null>('nero')
  const [done, setDone] = useState<string[]>(INITIALLY_DONE)

  const toggle = (id: string) =>
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const leadPet = lead ? PETS.find((p) => p.id === lead)! : null

  /** Where each body sits: spread when nothing leads, otherwise centre + orbit. */
  const placement = (pet: Pet, i: number) => {
    if (!lead) return SPREAD[i]
    if (pet.id === lead) return LEAD
    const others = PETS.filter((p) => p.id !== lead)
    return SATELLITES[others.findIndex((p) => p.id === pet.id)]
  }

  const visible = TASKS.filter((t) => !lead || t.pet === lead).sort((a, b) => a.at - b.at)
  const doneCount = visible.filter((t) => done.includes(t.id)).length

  return (
    <Phone>
      <div className="screen screen--canvas">
        <div className="screen__content">
          <header className="care__head">
            <p className="care__date">Poniedziałek, 28 lipca</p>
            <h1 className="care__title">Sfora</h1>
          </header>

          <div className="orbit">
            {PETS.map((pet, i) => {
              const at = placement(pet, i)
              const isLead = pet.id === lead
              return (
                <button
                  key={pet.id}
                  className={`body${isLead ? ' body--lead' : ''}`}
                  style={{
                    transform: `translate(calc(-50% + ${at.x}px), calc(-50% + ${at.y}px)) scale(${at.s})`,
                  }}
                  // Tapping the lead lets go of it; tapping any other takes it.
                  onClick={() => setLead(isLead ? null : pet.id)}
                  aria-label={isLead ? 'Pokaż wszystkie' : `Pokaż ${pet.name}`}
                >
                  <video
                    src={pet.clip}
                    style={{ objectPosition: pet.focus }}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                  <span
                    className="body__ring"
                    style={{ ['--edge' as string]: lead ? 'transparent' : pet.accent }}
                  />
                </button>
              )
            })}

          </div>

          <div className="orbit__caption">
            <p className="orbit__name">{leadPet ? leadPet.name : 'Cała sfora'}</p>
            <p className="orbit__sub">
                {leadPet ? leadPet.breed : `${PETS.length} zwierzaki · ${TASKS.length} zadań`}
              </p>
            <p className="orbit__hint">
              {leadPet ? 'Dotknij środka, aby pokazać wszystkie' : 'Dotknij zwierzaka, aby wybrać'}
            </p>
          </div>

          <div className="jobs">
            {visible.map((task) => {
              const pet = PETS.find((p) => p.id === task.pet)!
              const isDone = done.includes(task.id)
              const late = !isDone && task.at < NOW

              return (
                <button
                  key={task.id}
                  className={`job${isDone ? ' job--done' : ''}${late ? ' job--late' : ''}`}
                  onClick={() => toggle(task.id)}
                >
                  <span className="job__dot" style={{ ['--dot' as string]: pet.accent }} />
                  <span className="job__body">
                    <span className="job__title">{task.title}</span>
                    <span className="job__meta">
                      {lead ? clock(task.at) : `${pet.name} · ${clock(task.at)}`}
                      {late && ' · zaległe'}
                    </span>
                  </span>
                  <span className="job__check">{isDone && <CheckIcon />}</span>
                </button>
              )
            })}
            <p className="orbit__hint" style={{ textAlign: 'center', marginTop: 14 }}>
              {doneCount} z {visible.length} zrobione
            </p>
          </div>
        </div>
      </div>

      {/* No bubble: with nothing leading the screen covers every animal. */}
      <TabBar locale="pl" active={0} />
    </Phone>
  )
}
