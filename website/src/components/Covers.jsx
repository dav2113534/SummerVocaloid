import { artists } from '../data/songs'
import SongCard from './SongCard'
import styles from './Covers.module.css'

export default function Covers() {
  return (
    <section id="covers" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Covers</h2>
        <p className={styles.subheading}>
          Songs Summer will bring to life — check back as tracks drop.
        </p>
        <div className={styles.artistGrid}>
          {artists.map((artist) => (
            <div key={artist.name} className={styles.artistBlock}>
              <div className={styles.artistHeader}>
                <h3 className={styles.artistName}>{artist.name}</h3>
                <span className={styles.genre}>{artist.genre}</span>
              </div>
              <div className={styles.songList}>
                {artist.songs.map((song) => (
                  <SongCard
                    key={song.title}
                    title={song.title}
                    audio={song.audio}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
