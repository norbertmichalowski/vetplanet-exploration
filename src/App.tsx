import { useState } from 'react'
import { TodayCollect } from './screens/TodayCollect'
import { TodayActive } from './screens/TodayActive'
import { TodayStreakFr } from './screens/TodayStreakFr'
import { TodayOnboarding } from './screens/TodayOnboarding'
import { PetsTasks } from './screens/PetsTasks'
import { PackAccordion } from './screens/PackAccordion'
import { DayPlan } from './screens/DayPlan'
import { CareRings } from './screens/CareRings'
import { CareDial } from './screens/CareDial'
import { PetsAll } from './screens/PetsAll'
import { PackOrbit } from './screens/PackOrbit'
import { PackDeck } from './screens/PackDeck'
import { PetsVoice } from './screens/PetsVoice'

/** Add a new variant here and it shows up as a tab. */
const SCREENS = [
  {
    id: 'collect',
    tab: 'Zbieranie jagód',
    caption: 'Jagody gotowe do zebrania, utracony dostęp do kroków',
    render: () => <TodayCollect />,
  },
  {
    id: 'active',
    tab: 'Aktywny dzień',
    caption: '610 jagód, seria 1, lista wyzwań',
    render: () => <TodayActive />,
  },
  {
    id: 'streak-fr',
    tab: 'Seria (FR)',
    caption: 'Wersja francuska, seria 4, program na ból pleców',
    render: () => <TodayStreakFr />,
  },
  {
    id: 'onboarding',
    tab: 'Onboarding',
    caption: 'Pierwsze uruchomienie, powitanie Mo',
    render: () => <TodayOnboarding />,
  },
  {
    id: 'pets',
    tab: 'Zwierzaki + zadania',
    caption: 'Awatary wideo i lista zadań opieki',
    render: () => <PetsTasks />,
  },
  {
    id: 'pack',
    tab: 'Sfora — akordeon',
    caption: 'Ciemne płótno, panele wideo jako akordeon, pionowe etykiety',
    render: () => <PackAccordion />,
  },
  {
    id: 'day',
    tab: 'Plan dnia — oś czasu',
    caption: 'Wszystkie zwierzaki w jednym ciągu chronologicznym, ze znacznikiem „teraz”',
    render: () => <DayPlan />,
  },
  {
    id: 'care',
    tab: 'Opieka — pierścienie',
    caption: 'Awatar jako odczyt postępu; w liście pojawia się tylko tam, gdzie rozróżnia',
    render: () => <CareRings />,
  },
  {
    id: 'dial',
    tab: 'Opieka — tarcza',
    caption: 'Sfora jako jeden dysk; wycinek rozwija się na aktywny, środek wraca do wszystkich',
    render: () => <CareDial />,
  },
  {
    id: 'pets-all',
    tab: 'Zwierzaki — wszystkie',
    caption: 'Schemat ekranu 5 w stanie „wszystkie”: hero staje się tryptykiem',
    render: () => <PetsAll />,
  },
  {
    id: 'orbit',
    tab: 'Sfora — konstelacja',
    caption: 'Aktywny trzyma środek, reszta krąży; dotknięcie środka rozkłada trójkę po równo',
    render: () => <PackOrbit />,
  },
  {
    id: 'deck',
    tab: 'Sfora — talia',
    caption: 'Karty pupili plus warstwy dnia: liczby, szybkie wpisy, zadania',
    render: () => <PackDeck />,
  },
  {
    id: 'voice',
    tab: 'Zwierzaki — Pet POV',
    caption: 'Pupil mówi o swojej potrzebie; kropka na awatarze pokazuje, kto czeka',
    render: () => <PetsVoice />,
  },
]

export default function App() {
  const [activeId, setActiveId] = useState(SCREENS[0].id)
  const active = SCREENS.find((s) => s.id === activeId)!

  return (
    <div className="gallery">
      <h1 className="gallery__title">VetPlanet — ekrany</h1>

      <div className="gallery__tabs" role="tablist">
        {SCREENS.map((screen, i) => (
          <button
            key={screen.id}
            role="tab"
            aria-selected={screen.id === activeId}
            className={`gallery__tab${screen.id === activeId ? ' gallery__tab--active' : ''}`}
            onClick={() => setActiveId(screen.id)}
          >
            <span className="gallery__tab-index">{i + 1}</span>
            {screen.tab}
          </button>
        ))}
      </div>

      <div className="gallery__stage">
        {/* Keyed so each variant mounts fresh — videos restart, state resets. */}
        <div key={active.id}>{active.render()}</div>
        <p className="gallery__caption">{active.caption}</p>
      </div>
    </div>
  )
}
