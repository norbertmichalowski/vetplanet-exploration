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
  /** Said when this pet has nothing outstanding. */
  content: string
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
    content: 'Wszystko mam. Idziemy się poprzytulać?',
  },
  {
    id: 'nero',
    name: 'Nero',
    breed: 'Owczarek niemiecki · 5 lat',
    clip: '/pets/owczarek.mp4',
    focus: 'center 26%',
    tint: '#dcf1f0',
    ink: '#12807f',
    content: 'Nic mi nie trzeba. Czuję się dobrze.',
  },
  {
    id: 'fiona',
    name: 'Fiona',
    breed: 'Pudel miniaturowy · 2 lata',
    clip: '/pets/pudel.mp4',
    focus: 'center 32%',
    tint: '#fce7ee',
    ink: '#c2456e',
    content: 'Odhaczone! Zdrzemnę się na kanapie.',
  },
]

/** `voice` is the same task said in the animal's own words. */
type Task = {
  id: string
  title: string
  pet: string
  when: string
  voice: string
  due?: boolean
}

const TODAY: Task[] = [
  {
    id: 't1',
    title: 'Tabletka na kleszcze',
    pet: 'burek',
    when: 'rano',
    voice: 'Czas na moją tabletkę na kleszcze.',
  },
  {
    id: 't2',
    title: 'Spacer 30 min',
    pet: 'fiona',
    when: '8:00',
    voice: 'Nogi mnie świerzbią. Wyjdziemy na spacer?',
  },
  {
    id: 't3',
    title: 'Szczepienie na wściekliznę',
    pet: 'nero',
    when: '14:00',
    voice: 'O 14:00 mam szczepienie. Nie zapomnij.',
    due: true,
  },
  {
    id: 't4',
    title: 'Zmiana opatrunku',
    pet: 'nero',
    when: '20:00',
    voice: 'Wieczorem trzeba mi zmienić opatrunek.',
  },
]

const WEEK: Task[] = [
  {
    id: 'w1',
    title: 'Wizyta kontrolna po zabiegu',
    pet: 'nero',
    when: 'wt. 9:30',
    voice: 'We wtorek mam kontrolę po zabiegu.',
  },
  {
    id: 'w2',
    title: 'Zamów karmę hipoalergiczną',
    pet: 'fiona',
    when: 'do pt.',
    voice: 'Kończy mi się karma. Zamów, zanim zabraknie.',
  },
  {
    id: 'w3',
    title: 'Obcięcie pazurów',
    pet: 'burek',
    when: 'sob.',
    voice: 'Pazury zaczynają mi przeszkadzać na podłodze.',
  },
]

const ALL = [...TODAY, ...WEEK]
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

/**
 * Screen 5 given the animal a voice. The pet states its most pressing need in
 * the first person, and each roster avatar wears a dot when that animal is
 * waiting on something — so an unattended pet is visible without opening it.
 *
 * The speech deliberately sits below the roster rather than over the hero: any
 * overlay there eats into the animal, which is what the frame exists to show.
 * The tail points up at the speaker's own avatar, so attribution costs nothing.
 * Both bubble and dot read from task state, so clearing a task clears them.
 */
export function PetsVoice() {
  const [activeId, setActiveId] = useState('nero')
  const [done, setDone] = useState<string[]>(INITIALLY_DONE)
  const { scrollRef, contentRef, sheetRef, covered } = useSheetScroll()

  const active = PETS.find((p) => p.id === activeId)!
  const doneToday = TODAY.filter((t) => done.includes(t.id)).length

  const toggle = (id: string) =>
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  /** What a pet is waiting on: urgent first, then simply open. */
  const needOf = (petId: string) => {
    const open = ALL.filter((t) => t.pet === petId && !done.includes(t.id))
    return {
      count: open.length,
      urgent: open.some((t) => t.due),
      top: open.find((t) => t.due) ?? open[0],
    }
  }

  const need = needOf(active.id)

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
                {PETS.map((pet) => {
                  const petNeed = needOf(pet.id)
                  return (
                    <button
                      key={pet.id}
                      className={`roster__item${pet.id === activeId ? ' roster__item--active' : ''}`}
                      onClick={() => setActiveId(pet.id)}
                    >
                      <span className="roster__ring">
                        <Clip pet={pet} className="roster__clip" />
                        {petNeed.count > 0 && (
                          <span
                            className={`roster__need${petNeed.urgent ? ' roster__need--urgent' : ''}`}
                            style={{
                              ['--need' as string]: petNeed.urgent ? 'var(--orange)' : pet.ink,
                            }}
                            aria-label={`${pet.name} czeka na ${petNeed.count}`}
                          />
                        )}
                      </span>
                      <span className="roster__name">{pet.name}</span>
                    </button>
                  )
                })}
                <button className="roster__add" aria-label="Dodaj zwierzaka">
                  <PlusIcon size={22} />
                </button>
              </div>
            </div>

            <div
              className="say"
              style={{
                ['--say-bg' as string]: active.tint,
                ['--say-ink' as string]: active.ink,
                // Roster items are 64 wide with a 16 gap inside a 16 gutter, so
                // item i is centred at 48 + i*80 — minus the bubble's own inset.
                ['--tail' as string]: `${32 + PETS.findIndex((p) => p.id === activeId) * 80}px`,
              }}
            >
              <span className="say__who">{active.name} mówi</span>
              <span className="say__text">
                {need.top ? need.top.voice : active.content}
              </span>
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
