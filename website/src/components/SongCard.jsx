import styles from './SongCard.module.css'

export default function SongCard({ title, audio }) {
  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <span className={styles.title}>{title}</span>
        {audio ? null : (
          <span className={styles.badge}>Coming Soon</span>
        )}
      </div>
      {audio && (
        <audio className={styles.player} controls src={audio}>
          Your browser does not support the audio element.
        </audio>
      )}
    </div>
  )
}
