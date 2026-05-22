import React from 'react'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <h3 className={styles.heading}>♻️ Het Sneeker Goed</h3>
          <p className={styles.body}>
            Dé kringloopwinkel van Sneek. Met een breed aanbod van 1.000 m² tweedehands goederen
            voor iedereen. Duurzaam winkelen begint hier.
          </p>
        </div>

        <div>
          <h3 className={styles.heading}>Informatie</h3>
          <ul className={styles.list}>
            <li>Over ons</li>
            <li>Inname goederen</li>
            <li>Vrijwilligers</li>
            <li>Woningontruiming</li>
            <li>FAQ</li>
          </ul>
        </div>

        <div>
          <h3 className={styles.heading}>Contact</h3>
          <ul className={styles.list}>
            <li>Prof. Zernikestraat 1</li>
            <li>8606 JS Sneek</li>
            <li>06-81589970</li>
            <li>info@kringloophetsneekergoed.nl</li>
            <li>Facebook · Instagram · YouTube</li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        © 2025 Het Sneeker Goed · Alle rechten voorbehouden ·{' '}
        <strong style={{ color: 'rgba(255,255,255,0.35)' }}>VOORBEELDWEBSHOP</strong>
      </div>
    </footer>
  )
}
