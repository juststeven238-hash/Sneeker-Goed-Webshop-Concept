import React from 'react'
import styles from './StatischePaginas.module.css'

export function OverPage() {
  return (
    <div className={styles.pagina}>
      <h2 className={styles.titel}>Over Het Sneeker Goed</h2>
      <p className={styles.intro}>
        Kringloop Het Sneeker Goed is een inspirerende plek voor jong en oud in Sneek. We hebben een
        breed aanbod — een unieke combinatie van producten, altijd voor een fijne prijs.
      </p>

      <div className={styles.kaarten}>
        <div className={styles.kaart}>
          <h3 className={styles.kaartTitel}>🎯 Onze doelstelling</h3>
          <p>
            Wij hebben een tweeledige doelstelling: het terugdringen van afvalstromen én het creëren
            van ontmoeting en verbinding in de buurt. We zijn een erkend leerbedrijf en bieden
            stagiairs een kans om bij te dragen aan de maatschappij.
          </p>
        </div>

        <div className={`${styles.kaart} ${styles.groen}`}>
          <h3 className={styles.kaartTitel}>💚 Waarom kringloop?</h3>
          <p>
            Wij vinden dat veel goederen die vandaag de dag worden weggegooid nog in goede staat zijn
            voor hergebruik. Door deze goederen een tweede kans te geven, dragen wij bij aan een
            beter milieu — en gaan ze niet naar de stort.
          </p>
        </div>

        <div className={styles.kaart}>
          <h3 className={styles.kaartTitel}>🤝 Ons team</h3>
          <p>
            Ons team heeft een passie voor duurzaamheid én mensen. We zijn graag creatief bezig om
            anderen te inspireren om spullen te hergebruiken. Naast vaste medewerkers werken we met
            een heel leuk team van vrijwilligers.
          </p>
        </div>

        <div className={styles.kaart}>
          <h3 className={styles.kaartTitel}>📍 Locatie</h3>
          <p>
            Onze winkel bevindt zich aan de Professor Zernikestraat 1 in Sneek, met voldoende
            parkeergelegenheid in de buurt. De winkel heeft een oppervlakte van circa 1.000 m².
          </p>
        </div>
      </div>
    </div>
  )
}

export function InnamePage() {
  return (
    <div className={styles.pagina}>
      <h2 className={styles.titel}>Spullen inbrengen</h2>
      <p className={styles.intro}>
        Heeft u spullen die een tweede kans verdienen? Wij nemen ze graag aan of halen ze bij u op.
        Stuur van tevoren foto's via WhatsApp naar{' '}
        <strong style={{ color: 'var(--groen)' }}>06-81589970</strong>.
      </p>

      <div className={styles.kaarten}>
        <div className={`${styles.kaart} ${styles.groen}`}>
          <h3 className={styles.kaartTitel}>✅ Wat nemen wij aan?</h3>
          <ul className={styles.lijst}>
            <li>♻️ Meubels in goede staat</li>
            <li>👕 Kleding zonder vlekken of gaten</li>
            <li>📚 Boeken, platen en cd's</li>
            <li>🏠 Woon- en keukenaccessoires</li>
            <li>🔧 Gereedschap en elektronica</li>
            <li>🧸 Speelgoed (compleet en schoon)</li>
          </ul>
        </div>

        <div className={`${styles.kaart} ${styles.geel}`}>
          <h3 className={styles.kaartTitel}>❌ Wat nemen wij niet aan?</h3>
          <ul className={styles.lijst}>
            <li>📼 Videobanden</li>
            <li>☣️ Gevaarlijke stoffen</li>
            <li>🛏️ Bedden en matrassen</li>
            <li>🧱 Bouwmateriaal</li>
            <li>💔 Beschadigde of vervuilde goederen</li>
          </ul>
        </div>

        <div className={styles.kaart} style={{ gridColumn: '1 / -1' }}>
          <h3 className={styles.kaartTitel}>🚚 Ophaalservice</h3>
          <p>
            Heeft u een verzameling of inboedel die een tweede kans verdient? Wij halen dit graag
            bij u op. Stuur ons foto's via WhatsApp en wij plannen een afspraak in. In verband met
            de hoge brandstofprijzen rekenen wij een kleine transportvergoeding.
          </p>
        </div>
      </div>
    </div>
  )
}

export function ContactPage() {
  return (
    <div className={styles.pagina}>
      <h2 className={styles.titel}>Contact & openingstijden</h2>
      <p className={styles.intro}>
        We staan u graag te woord. Kom langs, bel, of stuur een berichtje!
      </p>

      <div className={styles.contactGrid}>
        <div className={styles.kaart}>
          <h3 className={styles.kaartTitel}>📍 Adres</h3>
          <p style={{ lineHeight: 1.8 }}>
            Professor Zernikestraat 1<br />
            8606 JS Sneek<br />
            Friesland
          </p>
        </div>

        <div className={styles.kaart}>
          <h3 className={styles.kaartTitel}>📞 Bereikbaarheid</h3>
          <p style={{ lineHeight: 1.8 }}>
            Tel: 06-81589970<br />
            info@kringloophetsneekergoed.nl<br />
            Facebook · Instagram · YouTube
          </p>
        </div>

        <div className={`${styles.kaart} ${styles.groen}`} style={{ gridColumn: '1 / -1' }}>
          <h3 className={styles.kaartTitel}>🕐 Openingstijden</h3>
          <div className={styles.tijdenGrid}>
            <span>Maandag – Vrijdag</span><span className={styles.tijd}>10:00 – 17:00</span>
            <span>Zaterdag</span><span className={styles.tijd}>10:00 – 16:00</span>
            <span>Zondag</span><span className={styles.tijd}>12:00 – 16:00</span>
          </div>
          <p style={{ marginTop: 12, fontSize: 13, opacity: 0.8 }}>
            Op feestdagen kunnen de tijden afwijken. Volg ons op Facebook voor actuele informatie.
          </p>
        </div>
      </div>
    </div>
  )
}
