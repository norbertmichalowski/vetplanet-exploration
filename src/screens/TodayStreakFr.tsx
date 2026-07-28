import {
  BackCareThumb,
  Berry,
  Campfire,
  GlassesAvatar,
  MascotCheering,
  MascotFace,
  PersonAvatar,
  ShoeIcon,
} from '../components/art'
import {
  HeroBackdrop,
  Phone,
  PhotoAvatar,
  RowCard,
  TabBar,
  Tooltip,
  TopBar,
} from '../components/shell'

/** Screen 3 — French locale, 4-day streak, back-care programme in progress. */
export function TodayStreakFr() {
  return (
    <Phone>
      <div className="screen">
        <HeroBackdrop />

        <div className="screen__content">
          <TopBar
            avatar={
              <PhotoAvatar>
                <GlassesAvatar size={48} />
              </PhotoAvatar>
            }
            searchLabel="Rechercher"
          />

          <div className="hero">
            <div className="hero__art" style={{ bottom: 90, width: 204, marginLeft: -34 }}>
              <MascotCheering width={204} />
            </div>
            <div style={{ position: 'absolute', zIndex: 4, right: 58, bottom: 86 }}>
              <Campfire width={96} streak={4} />
            </div>

            <div className="hero__tooltip" style={{ left: 236, top: 74 }}>
              <Tooltip tail="26%">Voir ma série</Tooltip>
            </div>

            <div className="hero__headline">
              <h1 className="hero__title">0 berries aujourd’hui</h1>
              <p className="hero__subtitle">0 pas • 1 défi</p>
            </div>
          </div>

          <div className="stack">
            <div className="programme">
              <div className="programme__body">
                <p className="programme__title">Soigner votre mal de dos</p>
                <p className="programme__session">
                  Séance 4
                  <span className="programme__dots">
                    <span className="dot dot--done" />
                    <span className="dot dot--done" />
                    <span className="dot dot--done" />
                    <span className="dot dot--current" />
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                  </span>
                </p>
                <p className="programme__reward">
                  100
                  <Berry size={20} />
                </p>
              </div>
              <div className="programme__thumb">
                <BackCareThumb />
              </div>
            </div>

            <RowCard
              icon={<PersonAvatar size={46} />}
              title="Quiz de la semaine"
              reward="2 - 10"
            />
            <RowCard icon={<ShoeIcon />} title="Aller marcher" reward="10 - 100" />
          </div>
        </div>
      </div>

      <TabBar locale="fr" badge avatar={<MascotFace size={66} />} />
    </Phone>
  )
}
