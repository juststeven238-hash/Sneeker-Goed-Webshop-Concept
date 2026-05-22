import React from 'react'
import styles from './BestelModal.module.css'

export default function BestelModal({ open, onClose }) {
  if (!open) return null

  return (
    <div className={styles.wrap} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Reservering bevestiging">
        <div className={styles.icon}>🎉</div>
        <h2 className={styles.titel}>Reservering ontvangen!</h2>
        <span className={styles.demoTag}>⚠️ Demo — niet echt besteld</span>
        <p className={styles.body}>
          In een echte situatie zouden wij uw reservering bevestigen per e-mail. Kom langs in
          onze winkel aan de <strong>Professor Zernikestraat 1</strong> in Sneek om uw artikelen
          op te halen!
        </p>
        <p className={styles.tijden}>Ma–Vr: 10–17u · Za: 10–16u · Zo: 12–16u</p>
        <button className={styles.sluitBtn} onClick={onClose}>
          Begrepen, bedankt!
        </button>
      </div>
    </div>
  )
}
