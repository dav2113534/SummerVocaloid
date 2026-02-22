import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.name}>Summer</span>
      <span className={styles.copy}>© 2026 · Your Vocaloid of the Summer</span>
    </footer>
  )
}
