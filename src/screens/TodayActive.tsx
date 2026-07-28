import {
  Campfire,
  FeatherIcon,
  GreyAvatar,
  JournalIcon,
  LotusIcon,
  MascotFace,
  MascotRunning,
  ShoeIcon,
} from '../components/art'
import {
  HeroBackdrop,
  Phone,
  PhotoAvatar,
  RowCard,
  TabBar,
  TopBar,
} from '../components/shell'

/** Screen 2 — an active day: berries earned, streak burning, challenge list. */
export function TodayActive() {
  return (
    <Phone>
      <div className="screen">
        <HeroBackdrop />

        <div className="screen__content">
          <TopBar
            avatar={
              <PhotoAvatar>
                <GreyAvatar size={48} />
              </PhotoAvatar>
            }
            searchLabel="Search"
          />

          <div className="hero">
            <div className="hero__art" style={{ bottom: 84, width: 212, marginLeft: -18 }}>
              <MascotRunning width={212} />
            </div>
            <div style={{ position: 'absolute', zIndex: 4, right: 74, bottom: 84 }}>
              <Campfire width={112} streak={1} />
            </div>

            <div className="hero__headline">
              <h1 className="hero__title">610 berries today</h1>
              <p className="hero__subtitle">262 steps • 2 challenges</p>
            </div>
          </div>

          <div className="stack">
            <RowCard icon={<ShoeIcon />} title="Go for a walk" reward="10 - 100" />
            <RowCard icon={<FeatherIcon />} title="Breathe" reward="10" />
            <RowCard icon={<LotusIcon />} title="Meditate" reward="50" />
            <RowCard
              icon={<JournalIcon />}
              title="Master my emotions"
              reward="50"
            />
          </div>
        </div>
      </div>

      <TabBar avatar={<MascotFace size={66} />} />
    </Phone>
  )
}
