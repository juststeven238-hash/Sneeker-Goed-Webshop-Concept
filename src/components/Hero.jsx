import React from 'react'
import styles from './Hero.module.css'

export default function Hero({ onShopClick }) {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <span className={styles.badge}>🌱 Duurzaam winkelen in Sneek</span>
        <h1 className={styles.title}>
          Iets moois hoeft<br />
          <em>niet nieuw te zijn</em>
        </h1>
        <p className={styles.body}>
          Ontdek unieke tweedehands schatten in onze 1.000 m² grote winkel. Meubels, kleding,
          boeken, elektronica en nog veel meer — altijd voor een eerlijke prijs.
        </p>
        <button className={styles.cta} onClick={onShopClick}>
          Bekijk het assortiment ↓
        </button>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.getal}>1000</span>
          <span className={styles.label}>m² winkel</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.getal}>7</span>
          <span className={styles.label}>dagen open</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.getal}>100%</span>
          <span className={styles.label}>tweedehands</span>
        </div>
      </div>
    </section>
  )
}
