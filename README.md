# Het Sneeker Goed — Voorbeeldwebshop

Voorbeeldwebshop gebouwd met **React + Vite**, gebaseerd op de stijl van [kringloophetsneekergoed.nl](https://kringloophetsneekergoed.nl).

> ⚠️ **Dit is een demowebshop.** Er kan niet echt besteld worden.

## Deployen op Vercel

### Optie 1 — Via Vercel CLI

```bash
npm install
npm run build
npx vercel --prod
```

### Optie 2 — Via GitHub + Vercel dashboard

1. Push deze map naar een GitHub repository
2. Ga naar [vercel.com](https://vercel.com) en klik op **"Add New Project"**
3. Koppel uw GitHub repository
4. Vercel detecteert Vite automatisch — klik op **Deploy**

Vercel instellingen (automatisch herkend):
- **Framework**: Vite
- **Build command**: `npm run build`
- **Output directory**: `dist`

## Lokaal draaien

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Projectstructuur

```
src/
├── App.jsx                  # Root component met state
├── App.module.css
├── index.css                # CSS design tokens
├── main.jsx                 # React entry point
├── components/
│   ├── Header.jsx           # Navigatie + logo + winkelwagen knop
│   ├── Hero.jsx             # Hero banner
│   ├── ProductCard.jsx      # Productkaart
│   ├── Cart.jsx             # Winkelwagen sidebar
│   ├── Toast.jsx            # Notificatie popup
│   ├── BestelModal.jsx      # Bevestigings-modal
│   └── Footer.jsx
├── pages/
│   ├── WinkelPage.jsx       # Winkel met filters & grid
│   └── StatischePaginas.jsx # Over ons, Inname, Contact
└── data/
    └── producten.js         # Alle 16 producten
```

## Aanpassen

- **Producten toevoegen**: bewerk `src/data/producten.js`
- **Kleuren aanpassen**: bewerk de CSS variabelen in `src/index.css`
- **Openingstijden/adres**: bewerk `src/components/Header.jsx` en `src/pages/StatischePaginas.jsx`
