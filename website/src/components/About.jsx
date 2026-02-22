import styles from './About.module.css'

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.artPlaceholder}>
          <span>☀</span>
        </div>
        <div className={styles.content}>
          <h2 className={styles.heading}>Meet Summer</h2>
          <p className={styles.bio}>
            Summer is a custom vocaloid character born from the warmth of Latin music and the
            cool pulse of electronic sound. Fluent in the language of rhythm and soul, she
            breathes new life into Spanish-language hits — from alt-rock classics to reggaeton
            anthems — wrapping every note in her signature sun-drenched voice.
          </p>
          <p className={styles.bio}>
            Still finding her voice (literally), Summer is in the studio preparing her first
            wave of covers. Follow along as her sound — and her world — takes shape.
          </p>
          <p className={styles.tagline}>
            She's the song stuck in your head on the hottest day of the year.
          </p>
        </div>
      </div>
    </section>
  )
}
