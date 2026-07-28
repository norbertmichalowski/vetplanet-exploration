import {
  MascotBannerRun,
  MascotFace,
  MascotSleeping,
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
  TopBar,
} from '../components/shell'

/** Screen 4 — first run: nothing tracked yet, Mo introduces itself. */
export function TodayOnboarding() {
  return (
    <Phone>
      <div className="screen">
        <HeroBackdrop />

        <div className="screen__content">
          <TopBar avatar={<InitialsAvatar initials="JD" />} searchLabel="Search" />

          <div className="hero">
            <div className="hero__art" style={{ bottom: 112, width: 204 }}>
              <MascotSleeping width={204} />
            </div>

            <div className="hero__headline">
              <h1 className="hero__title">0 berries today</h1>
              <p className="hero__subtitle">Ready to take a challenge?</p>
            </div>
          </div>

          <div className="stack">
            <Banner
              title="Transform your steps into rewards"
              link="Activate step tracking"
              art={<MascotBannerRun width={150} />}
            />
            <RowCard
              icon={<PersonAvatar size={46} />}
              title="Quiz of the week"
              reward="6 - 10"
            />
            <RowCard icon={<ShoeIcon />} title="Go for a walk" reward="10 - 100" />
          </div>
        </div>

        <div className="mo-bubble">
          Hi John, I’m Mo 👋 I’m here to help you take care of yourself and your
          loved ones.
        </div>
      </div>

      <TabBar badge avatar={<MascotFace size={66} />} />
    </Phone>
  )
}
