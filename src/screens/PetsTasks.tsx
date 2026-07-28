import { useEffect, useRef, useState } from 'react'
import { UsersThree } from '@phosphor-icons/react'
import { Phone, TabBar } from '../components/shell'

type Pet = {
  id: string
  name: string
  breed: string
  clip: string
  /** Vertical crop bias for this clip, so the animal's head never gets cut. */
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
    focus: 'center 30%',
    tint: '#fdf0d8',
    ink: '#a9742a',
  },
  {
    id: 'nero',
    name: 'Nero',
    breed: 'Owczarek niemiecki · 5 lat',
    clip: '/pets/owczarek.mp4',
    focus: 'center 26%',
    tint: '#dcf1f0',
    ink: '#12807f',
  },
  {
    id: 'fiona',
    name: 'Fiona',
    breed: 'Pudel miniaturowy · 2 lata',
    clip: '/pets/pudel.mp4',
    focus: 'center 32%',
    tint: '#fce7ee',
    ink: '#c2456e',
  },
]

type Task = { id: string; title: string; pet: string; when: string; due?: boolean }

const TODAY: Task[] = [
  { id: 't1', title: 'Tabletka na kleszcze', pet: 'burek', when: 'rano' },
  { id: 't2', title: 'Spacer 30 min', pet: 'fiona', when: '8:00' },
  { id: 't3', title: 'Szczepienie na wściekliznę', pet: 'nero', when: '14:00', due: true },
  { id: 't4', title: 'Zmiana opatrunku', pet: 'nero', when: '20:00' },
]

const WEEK: Task[] = [
  { id: 'w1', title: 'Wizyta kontrolna po zabiegu', pet: 'nero', when: 'wt. 9:30' },
  { id: 'w2', title: 'Zamów karmę hipoalergiczną', pet: 'fiona', when: 'do pt.' },
  { id: 'w3', title: 'Obcięcie pazurów', pet: 'burek', when: 'sob.' },
]

const INITIALLY_DONE = ['t1', 't2']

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

function CheckIcon() {
  return (
    <svg width="13" height="10" viewBox="0 0 13 10" fill="none">
      <path
        d="M1.5 5.2 4.7 8.4 11.5 1.6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PlusIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 22 22" fill="none">
      <path d="M11 3.8v14.4M3.8 11h14.4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

/** Status-bar height; the sheet reaching it is what forces dark status text. */
const STATUS_BAR_H = 59

/** Pet roster with a live avatar for each animal, plus the day's care tasks. */
export function PetsTasks() {
  const [activeId, setActiveId] = useState('nero')
  const [done, setDone] = useState<string[]>(INITIALLY_DONE)
  /** Only tracked as state because the status bar has to flip colour. */
  const [covered, setCovered] = useState(false)

  const scrollRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)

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

  const active = PETS.find((p) => p.id === activeId)!
  const doneToday = TODAY.filter((t) => done.includes(t.id)).length

  const toggle = (id: string) =>
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const renderTask = (task: Task) => {
    const pet = PETS.find((p) => p.id === task.pet)!
    const isDone = done.includes(task.id)
    const className = ['task', isDone && 'task--done', !isDone && task.due && 'task--due']
      .filter(Boolean)
      .join(' ')

    return (
      <button key={task.id} className={className} onClick={() => toggle(task.id)}>
        <span className="task__box">{isDone && <CheckIcon />}</span>
        <span className="task__body">
          <span className="task__title">{task.title}</span>
          <span className="task__pet" style={{ background: pet.tint, color: pet.ink }}>
            {pet.name}
          </span>
        </span>
        <span className="task__when">{task.when}</span>
      </button>
    )
  }

  return (
    <Phone overlayStatus statusTone={covered ? 'dark' : 'light'}>
      <div className="screen" ref={scrollRef}>
        <div className="screen__content screen__content--sheet" ref={contentRef}>
          <div className="pet-hero">
            <Clip key={active.id} pet={active} className="pet-hero__video" />
            <div className="pet-hero__top" />
            <div className="pet-hero__bottom" />
            <div className="pet-hero__dim" />

            <button className="pet-hero__friends" aria-label="Znajomi">
              <UsersThree size={22} weight="fill" />
            </button>

            <div className="pet-hero__meta">
              <p className="pet-hero__name">{active.name}</p>
              <p className="pet-hero__breed">{active.breed}</p>
            </div>
          </div>

          <div className="sheet" ref={sheetRef}>
            <div className="sheet__header">
              <div className="sheet__grip" />

              <div className="roster">
                {PETS.map((pet) => (
                  <button
                    key={pet.id}
                    className={`roster__item${pet.id === activeId ? ' roster__item--active' : ''}`}
                    onClick={() => setActiveId(pet.id)}
                  >
                    <span className="roster__ring">
                      <Clip pet={pet} className="roster__clip" />
                    </span>
                    <span className="roster__name">{pet.name}</span>
                  </button>
                ))}
                <button className="roster__add" aria-label="Dodaj zwierzaka">
                  <PlusIcon size={22} />
                </button>
              </div>
            </div>

            <div className="tasks">
              <div className="tasks__head">
                <h2 className="tasks__title">Do zrobienia dziś</h2>
                <span className="tasks__count">
                  {doneToday}/{TODAY.length}
                </span>
              </div>
              <div className="tasks__bar">
                <span style={{ width: `${(doneToday / TODAY.length) * 100}%` }} />
              </div>

              <div className="tasks__group">{TODAY.map(renderTask)}</div>

              <p className="tasks__subhead">W tym tygodniu</p>
              <div className="tasks__group">{WEEK.map(renderTask)}</div>
            </div>
          </div>
        </div>
      </div>

      <TabBar
        locale="pl"
        active={0}
        avatar={<Clip pet={active} className="roster__clip" />}
      />
    </Phone>
  )
}
