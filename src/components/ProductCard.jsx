import React from 'react'
import styles from './ProductCard.module.css'

export default function ProductCard({ product, inCart, onAdd }) {
  return (
    <article className={styles.card}>
      <div className={styles.imgWrap} style={{ background: product.kleur }}>
        {product.badge && (
          <span className={`${styles.badge} ${product.badge.includes('Nieuw') ? styles.nieuw : styles.aanbieding}`}>
            {product.badge}
          </span>
        )}
        <span className={styles.emoji}>{product.emoji}</span>
      </div>

      <div className={styles.info}>
        <div className={styles.cat}>{product.cat}</div>
        <div className={styles.naam}>{product.naam}</div>
        <div className={styles.staat}>Staat: {product.staat}</div>
        <p className={styles.beschrijving}>{product.beschrijving}</p>

        <div className={styles.footer}>
          <span className={styles.prijs}>
            €{product.prijs.toFixed(2).replace('.', ',')}
          </span>
          <button
            className={`${styles.addBtn} ${inCart ? styles.added : ''}`}
            onClick={() => !inCart && onAdd(product.id)}
            aria-label={inCart ? 'Al in winkelwagen' : `${product.naam} toevoegen aan winkelwagen`}
          >
            {inCart ? '✓ Toegevoegd' : '+ Toevoegen'}
          </button>
        </div>
      </div>
    </article>
  )
}
