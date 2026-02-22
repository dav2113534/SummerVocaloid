import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <span className={styles.logo}>Summer</span>
      <ul className={styles.links}>
        <li><a href="#home">Home</a></li>
        <li><a href="#covers">Covers</a></li>
        <li><a href="#about">About</a></li>
      </ul>
    </nav>
  )
}
