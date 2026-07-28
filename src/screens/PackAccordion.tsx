import { useState } from 'react'
import { UsersThree } from '@phosphor-icons/react'
import { Phone, TabBar } from '../components/shell'

type Chip = { label: string; time: string; dot?: string }

type Pet = {
  id: string
  name: string
  breed: string
  clip: string
  /** Vertical crop bias for this clip, so the animal's head never gets cut. */
  focus: string
  tasks: Chip[]
}

const PETS: Pet[] = [
  {
    id: 'burek',
    name: 'Burek',
    breed: 'Mieszaniec · 3 lata',
    clip: '/pets/kundelek.mp4',
    focus: 'center 30%',
    tasks: [
      { label: 'Tabletka na kleszcze', time: 'rano' },
      { label: 'Obcięcie pazurów', time: 'sob.' },
    ],
  },
  {
    id: 'nero',
    name: 'Nero',
    breed: 'Owczarek niemiecki · 5 lat',
    clip: '/pets/owczarek.mp4',
    focus: 'center 26%',
    tasks: [
      { label: 'Szczepienie', time: '14:00', dot: '#ff9448' },
      { label: 'Zmiana opatrunku', time: '20:00', dot: '#ff9448' },
      { label: 'Wizyta kontrolna', time: 'wt. 9:30' },
    ],
  },
  {
    id: 'fiona',
    name: 'Fiona',
    breed: 'Pudel miniaturowy · 2 lata',
    clip: '/pets/pudel.mp4',
    focus: 'center 32%',
    tasks: [
      { label: 'Spacer 30 min', time: '8:00' },
      { label: 'Karma hipoalergiczna', time: 'do pt.' },
    ],
  },
]

/**
 * Accordion take on the pet roster: no list, no header bar — the screen is the
 * animals. Opening a panel reveals that pet's tasks in place.
 */
export function PackAccordion() {
  const [openId, setOpenId] = useState('nero')
  const open = PETS.find((pet) => pet.id === openId)!

  return (
    <Phone overlayStatus statusTone="light">
      <div className="screen screen--dark">
        <div className="pack">
          <div className="pack__top">
            <p className="pack__kicker">Poniedziałek · 28.07</p>
            <button className="pack__friends" aria-label="Znajomi">
              <UsersThree size={20} weight="fill" />
            </button>
          </div>

          <div className="pack__stack">
            {PETS.map((pet) => {
              const isOpen = pet.id === openId
              return (
                <button
                  key={pet.id}
                  className={`panel${isOpen ? ' panel--open' : ''}`}
                  onClick={() => setOpenId(pet.id)}
                  aria-expanded={isOpen}
                >
                  <video
                    className="panel__clip"
                    src={pet.clip}
                    style={{ objectPosition: pet.focus }}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                  <div className="panel__veil" />

                  {isOpen ? (
                    <div className="panel__body">
                      <div className="panel__chips">
                        {pet.tasks.map((task) => (
                          <span
                            key={task.label}
                            className="chip"
                            style={{ ['--chip-dot' as string]: task.dot }}
                          >
                            {task.label}
                            <span className="chip__time">{task.time}</span>
                          </span>
                        ))}
                      </div>
                      <p className="panel__name">{pet.name}</p>
                      <p className="panel__breed">{pet.breed}</p>
                    </div>
                  ) : (
                    <>
                      <span className="panel__spine">{pet.name}</span>
                      <span className="panel__pending">{pet.tasks.length}</span>
                    </>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <TabBar
        locale="pl"
        active={0}
        avatar={
          <video
            className="panel__clip"
            src={open.clip}
            style={{ objectPosition: open.focus }}
            autoPlay
            loop
            muted
            playsInline
          />
        }
      />
    </Phone>
  )
}
