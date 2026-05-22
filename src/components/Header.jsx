import React from 'react'
import styles from './Header.module.css'

export default function Header({ activePage, setPage, cartCount, onCartOpen }) {
  const nav = [
    { id: 'winkel', label: 'Winkel' },
    { id: 'over', label: 'Over ons' },
    { id: 'inname', label: 'Spullen inbrengen' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <>
      <div className={styles.topbar}>
        📦 Dagelijks nieuwe artikelen · Professor Zernikestraat 1, Sneek · Ma–Vr 10–17u · Za 10–16u · Zo 12–16u
      </div>
      <header className={styles.header}>
        <div className={styles.inner}>
          <button className={styles.logo} onClick={() => setPage('winkel')}>
            <div className={styles.logoIcon}>♻️</div>
            <div className={styles.logoText}>
              <span className={styles.naam}>Het Sneeker Goed</span>
              <span className={styles.sub}>Kringloopwinkel · Sneek</span>
            </div>
          </button>

          <nav className={styles.nav}>
            {nav.map(item => (
              <button
                key={item.id}
                className={`${styles.navBtn} ${activePage === item.id ? styles.active : ''}`}
                onClick={() => setPage(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button className={styles.cartBtn} onClick={onCartOpen} aria-label="Winkelwagen openen">
            🛒 Winkelwagen
            {cartCount > 0 && (
              <span className={styles.badge}>{cartCount}</span>
            )}
          </button>
        </div>
      </header>
    </>
  )
}
