import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import OptimizedImage from './OptimizedImage'
import { getShopWhatsappUrl } from '../data/shop'

const LOGO_SRC = 'https://i.ibb.co/TMRRSJVc/LOGOS-30.png'
const GENERAL_MESSAGE = 'Olá! Vim pela loja do site e gostaria de saber mais sobre as peças.'

const WhatsappIcon = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className="shop-whatsapp-icon">
    <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.3.6 4.5 1.8 6.5L3 29l6.9-1.8c1.9 1 4 1.6 6.1 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3Zm0 23.5c-1.9 0-3.8-.5-5.5-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.1 9.9 10 5.2 16 5.2s10.9 4.7 10.9 10.6S22 26.5 16 26.5Zm6-7.9c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4Z" />
  </svg>
)

interface ShopLayoutProps {
  children: ReactNode
}

// The shop is almost a site of its own: its own header, footer and a floating WhatsApp button
const ShopLayout = ({ children }: ShopLayoutProps) => {
  const { pathname, hash } = useLocation()

  // Each shop page opens at the top, or at the section named in the address (#pecas, #como-comprar)
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) {
      target.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return (
    <div className="shop">
      <header className="shop-header">
        <Link to="/shop" className="shop-brand" aria-label="Kenzo Shop - início da loja">
          <OptimizedImage src={LOGO_SRC} alt="" className="shop-brand-logo" priority width={400} />
          <span className="shop-brand-label">Shop</span>
        </Link>

        <nav className="shop-nav" aria-label="Loja">
          <Link to="/shop#pecas">Peças</Link>
          <Link to="/shop#como-comprar">Como comprar</Link>
          <a href={getShopWhatsappUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer">Contato</a>
          <Link to="/" className="shop-nav-portfolio">Portfólio ↗</Link>
        </nav>
      </header>

      <main className="shop-main">{children}</main>

      <footer className="shop-footer">
        <div className="shop-footer-col">
          <OptimizedImage src={LOGO_SRC} alt="Kenzo" className="shop-footer-logo" width={400} />
          <p>objects, spaces &amp; experiences</p>
          <p className="shop-footer-light">Peças desenhadas e produzidas sob encomenda em São Paulo.</p>
        </div>

        <div className="shop-footer-col">
          <h2>Contato</h2>
          <p><a href={getShopWhatsappUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer">WhatsApp +55 11 99925-7319</a></p>
          <p><a href="mailto:designedbykenzo@gmail.com">designedbykenzo@gmail.com</a></p>
          <p><a href="https://www.instagram.com/naulkenzo/" target="_blank" rel="noopener noreferrer">Instagram @naulkenzo</a></p>
        </div>

        <div className="shop-footer-col">
          <h2>Como comprar</h2>
          <p className="shop-footer-light">Todas as peças são feitas sob encomenda. Valores, pagamento e entrega são combinados pelo WhatsApp.</p>
          <p><Link to="/">Ver portfólio ↗</Link></p>
        </div>

        <p className="shop-footer-copy">© {new Date().getFullYear()} Kenzo. Todos os direitos reservados.</p>
      </footer>

      <a
        href={getShopWhatsappUrl(GENERAL_MESSAGE)}
        className="shop-whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
      >
        <WhatsappIcon />
      </a>
    </div>
  )
}

export default ShopLayout
