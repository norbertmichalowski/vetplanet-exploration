import { useState } from 'react'
import { UsersThree } from '@phosphor-icons/react'
import { Phone, TabBar } from '../components/shell'
import { useSheetScroll } from '../components/useSheetScroll'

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

function Clip({ pet, className }: { pet: Pet; className?: string }) {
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

/**
 * Screen 5 held in its all-pets state. The scheme is deliberately unchanged —
 * same pinned hero, same climbing sheet, same roster and task groups. Only the
 * hero's payload adapts: with everyone selected it becomes a triptych, because
 * a single clip cannot honestly stand for the whole pack.
 */
export function PetsAll() {
  const [scope, setScope] = useState<'all' | string>('all')
  const [done, setDone] = useState<string[]>(INITIALLY_DONE)
  const { scrollRef, contentRef, sheetRef, covered } = useSheetScroll()

  const focused = scope === 'all' ? null : PETS.find((p) => p.id === scope)!
  const inScope = (t: Task) => !focused || t.pet === focused.id
  const today = TODAY.filter(inScope)
  const week = WEEK.filter(inScope)
  const doneToday = today.filter((t) => done.includes(t.id)).length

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
            {focused ? (
              <Clip key={focused.id} pet={focused} className="pet-hero__video" />
            ) : (
              <div className="pet-hero__trio">
                {PETS.map((pet) => (
                  <Clip key={pet.id} pet={pet} />
                ))}
              </div>
            )}
            <div className="pet-hero__top" />
            <div className="pet-hero__bottom" />
            <div className="pet-hero__dim" />

            <button className="pet-hero__friends" aria-label="Znajomi">
              <UsersThree size={22} weight="fill" />
            </button>

            <div className="pet-hero__meta">
              <p className="pet-hero__name">{focused ? focused.name : 'Cała sfora'}</p>
              <p className="pet-hero__breed">
                {focused
                  ? focused.breed
                  : `${PETS.map((p) => p.name).join(' · ')} · ${TODAY.length + WEEK.length} zadań`}
              </p>
            </div>
          </div>

          <div className="sheet" ref={sheetRef}>
            <div className="sheet__header">
              <div className="sheet__grip" />

              <div className="roster">
                {/* "Wszystkie" leads the roster and is the resting state. */}
                <button
                  className={`roster__item${scope === 'all' ? ' roster__item--active' : ''}`}
                  onClick={() => setScope('all')}
                  aria-pressed={scope === 'all'}
                >
                  <span className="roster__ring">
                    <span className="roster__cluster">
                      {PETS.map((pet) => (
                        <Clip key={pet.id} pet={pet} />
                      ))}
                    </span>
                  </span>
                  <span className="roster__name">Wszystkie</span>
                </button>

                {PETS.map((pet) => (
                  <button
                    key={pet.id}
                    className={`roster__item${scope === pet.id ? ' roster__item--active' : ''}`}
                    onClick={() => setScope(pet.id)}
                    aria-pressed={scope === pet.id}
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
                  {doneToday}/{today.length}
                </span>
              </div>
              <div className="tasks__bar">
                <span
                  style={{ width: today.length ? `${(doneToday / today.length) * 100}%` : '0%' }}
                />
              </div>

              <div className="tasks__group">{today.map(renderTask)}</div>

              <p className="tasks__subhead">W tym tygodniu</p>
              <div className="tasks__group">{week.map(renderTask)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* The bubble carries a single animal, so it only appears once one is
          chosen; under "wszystkie" it would contradict the scope. */}
      <TabBar
        locale="pl"
        active={0}
        avatar={focused ? <Clip pet={focused} className="roster__clip" /> : undefined}
      />
    </Phone>
  )
}
