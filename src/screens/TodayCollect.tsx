import {
  MascotBannerBike,
  MascotBannerRun,
  MascotFace,
  MascotWithBowl,
  PersonAvatar,
  ShoeIcon,
} from '../components/art'
import {
  Banner,
  HeroBackdrop,
  InitialsAvatar,
  Phone,
  RowCard,
  TabBar,
  Tooltip,
  TopBar,
} from '../components/shell'

/** Screen 1 — berries ready to collect, step tracking lost. */
export function TodayCollect() {
  return (
    <Phone>
      <div className="screen">
        <HeroBackdrop />

        <div className="screen__content">
          <TopBar
            avatar={<InitialsAvatar initials="JD" />}
            searchLabel="Search"
            berryCount={0}
          />

          <div className="hero">
            <div className="hero__art" style={{ bottom: 77, width: 214 }}>
              <MascotWithBowl width={214} />
            </div>

            <div className="hero__tooltip" style={{ left: 100, top: 22 }}>
              <Tooltip tail="52%">Tap to collect berries</Tooltip>
            </div>

            <div className="hero__headline">
              <h1 className="hero__title">0 berries today</h1>
              <p className="hero__subtitle">0 steps</p>
            </div>
          </div>

          <div className="stack">
            <Banner
              title="We lost track of your steps…"
              link="Restore access"
              art={<MascotBannerRun width={150} />}
            />
            <Banner
              title="Tracked your activities elsewhere?"
              link="Import them from Apple Health to earn berries"
              art={<MascotBannerBike width={150} />}
              dismissible
            />
            <RowCard
              icon={<PersonAvatar size={46} />}
              title="Quiz of the week"
              reward="6 - 10"
            />
            <RowCard icon={<ShoeIcon />} title="Go for a walk" reward="10 - 100" />
          </div>
        </div>
      </div>

      <TabBar avatar={<MascotFace size={66} />} />
    </Phone>
  )
}
