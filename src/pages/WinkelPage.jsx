import React, { useRef, useState } from 'react'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import { PRODUCTEN, CATEGORIEEN } from '../data/producten'
import styles from './WinkelPage.module.css'

export default function WinkelPage({ winkelwagen, onAdd }) {
  const [filter, setFilter] = useState('Alle')
  const assortimentRef = useRef(null)

  const gefilterd = filter === 'Alle' ? PRODUCTEN : PRODUCTEN.filter(p => p.cat === filter)

  function scrollNaarAssortiment() {
    assortimentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div>
      <Hero onShopClick={scrollNaarAssortiment} />

      <div className={styles.infoStrip}>
        {[
          { icon: '✅', titel: 'Kwaliteitsgarantie', tekst: 'Geen vlekken of schade — elke prijs staat op het artikel' },
          { icon: '🚚', titel: 'Wij halen op', tekst: 'Grote inboedels ophalen mogelijk, app ons een foto' },
          { icon: '🤝', titel: 'Maatschappelijk', tekst: 'Erkend leerbedrijf, vrijwilligers & dagbesteding' },
          { icon: '🌍', titel: 'Circulair', tekst: 'Minder afval, meer hergebruik — bijdrage aan het milieu' },
        ].map(item => (
          <div key={item.titel} className={styles.infoCard}>
            <div className={styles.infoIcon}>{item.icon}</div>
            <div>
              <h3 className={styles.infoTitel}>{item.titel}</h3>
              <p className={styles.infoTekst}>{item.tekst}</p>
            </div>
          </div>
        ))}
      </div>

      <div ref={assortimentRef} className={styles.assortiment}>
        <div className={styles.sectieHeader}>
          <h2 className={styles.sectieTitle}>Ons assortiment</h2>
          <p className={styles.sectieInfo}>
            {filter === 'Alle'
              ? `${gefilterd.length} artikelen beschikbaar`
              : `${gefilterd.length} artikel${gefilterd.length !== 1 ? 'en' : ''} in ${filter}`}
          </p>
        </div>

        <div className={styles.filterBar}>
          {CATEGORIEEN.map(cat => (
            <button
              key={cat}
              className={`${styles.chip} ${filter === cat ? styles.active : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {gefilterd.map((product, i) => (
            <div key={product.id} style={{ animationDelay: `${i * 40}ms` }}>
              <ProductCard
                product={product}
                inCart={!!winkelwagen.find(w => w.id === product.id)}
                onAdd={onAdd}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
