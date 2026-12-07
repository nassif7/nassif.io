import clsx from 'clsx'
import { Header } from '@/components/site/Header'
import { getProfile, getTimeline } from '@/data'
import { timelineYear } from '@/data/format'
import styles from './home.module.css'

export default async function Home() {
  const [profile, timeline] = await Promise.all([getProfile(), getTimeline()])
  const [headline, secondLine] = profile.headline
  const displaySecondLine = secondLine.replace(/,\s*$/, '')
  const [lede, ledeMuted] = profile.aboutLede

  return (
    <div className={styles.canvas}>
      <div className={styles.sheet}>
        <Header large />

        <main>
          <section className={styles.hero} aria-labelledby="home-title">
            <div className={styles.intro}>
              <h1 id="home-title"><span>{headline}</span><span>{displaySecondLine}</span></h1>
              <p className={styles.lede}>{profile.intro}</p>
            </div>
          </section>

          <section className={styles.about} aria-label="About">
            <p className={styles.aboutLede}>{lede}<em>{ledeMuted}</em></p>
            <div className={styles.aboutProse}>
              {profile.aboutBody.map((html, i) => <p key={i} dangerouslySetInnerHTML={{ __html: html }} />)}
            </div>
          </section>

          <section className={styles.timeline} aria-labelledby="timeline-title">
            <div className={styles.sectionHead}>
              <div><h2 id="timeline-title">Selected Chapters</h2></div>
            </div>
            <ol className={styles.entries}>
              {timeline.map(entry => (
                <li key={`${entry.start}-${entry.title}`} className={entry.current ? styles.current : undefined}>
                  <span className={clsx(styles.year, 'k')}>{timelineYear(entry)}</span>
                  <div className={styles.entryCopy}>
                    <h3>{entry.title}</h3>
                    <p className={styles.org}>{entry.org}</p>
                  </div>
                  {entry.summary && <p className={styles.summary}>{entry.summary}</p>}
                </li>
              ))}
            </ol>
          </section>
        </main>

      </div>
    </div>
  )
}
