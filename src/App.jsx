import React, { useState, useCallback } from 'react'
import Header from './components/Header'
import Cart from './components/Cart'
import Toast from './components/Toast'
import BestelModal from './components/BestelModal'
import Footer from './components/Footer'
import WinkelPage from './pages/WinkelPage'
import { OverPage, InnamePage, ContactPage } from './pages/StatischePaginas'
import { PRODUCTEN } from './data/producten'
import styles from './App.module.css'

export default function App() {
  const [pagina, setPagina] = useState('winkel')
  const [winkelwagen, setWinkelwagen] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState({ tekst: '', zichtbaar: false })
  const [modalOpen, setModalOpen] = useState(false)

  const toonToast = useCallback((tekst) => {
    setToast({ tekst, zichtbaar: true })
    setTimeout(() => setToast(t => ({ ...t, zichtbaar: false })), 2600)
  }, [])

  const voegToe = useCallback((id) => {
    setWinkelwagen(prev => {
      if (prev.find(p => p.id === id)) return prev
      const product = PRODUCTEN.find(p => p.id === id)
      toonToast(`${product.emoji} ${product.naam} toegevoegd!`)
      return [...prev, product]
    })
  }, [toonToast])

  const verwijder = useCallback((id) => {
    setWinkelwagen(prev => prev.filter(p => p.id !== id))
  }, [])

  const bestel = useCallback(() => {
    setCartOpen(false)
    setWinkelwagen([])
    setModalOpen(true)
  }, [])

  return (
    <div className={styles.app}>
      <Header
        activePage={pagina}
        setPage={setPagina}
        cartCount={winkelwagen.length}
        onCartOpen={() => setCartOpen(true)}
      />

      <main className={styles.main}>
        {pagina === 'winkel' && (
          <WinkelPage winkelwagen={winkelwagen} onAdd={voegToe} />
        )}
        {pagina === 'over' && <OverPage />}
        {pagina === 'inname' && <InnamePage />}
        {pagina === 'contact' && <ContactPage />}
      </main>

      <Footer />

      <Cart
        items={winkelwagen}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={verwijder}
        onBestel={bestel}
      />

      <BestelModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />

      <Toast message={toast.tekst} visible={toast.zichtbaar} />
    </div>
  )
}
