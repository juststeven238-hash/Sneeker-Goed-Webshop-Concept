import React from 'react'
import styles from './Cart.module.css'

export default function Cart({ items, open, onClose, onRemove, onBestel }) {
  const totaal = items.reduce((s, p) => s + p.prijs, 0)

  return (
    <>
      <div
        className={`${styles.overlay} ${open ? styles.open : ''}`}
        onClick={(e) => e.target === e.currentTarget && onClose()}
        aria-hidden={!open}
      >
        <aside className={styles.panel} role="dialog" aria-label="Winkelwagen">
          <div className={styles.header}>
            <h2 className={styles.titel}>🛒 Winkelwagen</h2>
            <button className={styles.sluitBtn} onClick={onClose} aria-label="Sluiten">
              ✕ Sluiten
            </button>
          </div>

          <div className={styles.body}>
            {items.length === 0 ? (
              <div className={styles.leeg}>
                <div className={styles.leegIcon}>🛍️</div>
                <p>Uw winkelwagen is leeg.</p>
                <p>Ontdek onze tweedehands schatten!</p>
              </div>
            ) : (
              items.map(item => (
                <div key={item.id} className={styles.item}>
                  <span className={styles.itemEmoji}>{item.emoji}</span>
                  <div className={styles.itemInfo}>
                    <div className={styles.itemNaam}>{item.naam}</div>
                    <div className={styles.itemStaat}>{item.staat}</div>
                    <div className={styles.itemPrijs}>
                      €{item.prijs.toFixed(2).replace('.', ',')}
                    </div>
                  </div>
                  <button
                    className={styles.removeBtn}
                    onClick={() => onRemove(item.id)}
                    aria-label={`${item.naam} verwijderen`}
                  >
                    Verwijder
                  </button>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className={styles.footer}>
              <div className={styles.totaalRow}>
                <span>Totaal</span>
                <span className={styles.totaalBedrag}>
                  €{totaal.toFixed(2).replace('.', ',')}
                </span>
              </div>
              <div className={styles.demoMelding}>
                ⚠️ <strong>Dit is een voorbeeldwebshop.</strong> U kunt hier niet echt bestellen.
                Kom langs in de winkel voor uw aankoop!
              </div>
              <button className={styles.bestelBtn} onClick={onBestel}>
                Reserveer (demo) →
              </button>
            </div>
          )}
        </aside>
      </div>
    </>
  )
}
