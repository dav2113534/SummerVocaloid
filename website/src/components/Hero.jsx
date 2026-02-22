import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Vocaloid Original Character</p>
        <h1 className={styles.name}>Summer</h1>
        <p className={styles.tagline}>Your Vocaloid of the Summer</p>
        <a href="#covers" className={styles.cta}>
          Explore Covers
        </a>
      </div>
      <div className={styles.artWrapper}>
        <div className={styles.placeholder}>
          <span>♪</span>
        </div>
      </div>
    </section>
  )
}
