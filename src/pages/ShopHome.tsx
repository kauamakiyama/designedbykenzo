import { Link } from 'react-router-dom'
import ShopLayout from '../components/ShopLayout'
import OptimizedImage from '../components/OptimizedImage'
import { shopProducts } from '../data/shop'

const HERO = {
  src: '/images/acrylic-coffee-table/05-reading.jpg',
  alt: 'Mesa de centro em acrílico vermelho num ambiente com tapete, livros e luminária',
}

const STEPS = [
  { number: '01', title: 'Escolha', text: 'Escolha a peça, o tamanho e a cor.' },
  { number: '02', title: 'Converse', text: 'Fale comigo pelo WhatsApp: tiramos dúvidas e fechamos valores e prazo.' },
  { number: '03', title: 'Produção', text: 'A peça é produzida sob encomenda, à mão, e entregue no prazo combinado.' },
]

const ShopHome = () => (
  <ShopLayout>
    <section className="shop-hero">
      <OptimizedImage src={HERO.src} alt={HERO.alt} className="shop-hero-image" priority width={2400} />
      <div className="shop-hero-text">
        <h1>Feito sob encomenda</h1>
        <p>Mobiliário desenhado e produzido à mão em São Paulo.</p>
        <Link to="/shop#pecas" className="shop-button shop-button--light">Ver peças</Link>
      </div>
    </section>

    <section id="pecas" className="shop-tiles" aria-label="Peças">
      {shopProducts.map((product) => (
        <Link key={product.slug} to={`/shop/${product.slug}`} className={`shop-tile${product.wideCover ? ' has-wide' : ''}${product.lightText ? ' is-light-text' : ''}`}>
          <OptimizedImage src={product.cover.src} alt={product.cover.alt} className="shop-tile-image" width={1600} />
          {product.wideCover && (
            <OptimizedImage src={product.wideCover.src} alt={product.wideCover.alt} className="shop-tile-image is-wide" width={2400} />
          )}
          <span className="shop-tile-text">
            <span className="shop-tile-name">{product.name}</span>
            <span className="shop-tile-tagline">{product.tagline}</span>
            <span className="shop-tile-price">
              {product.priceFrom ? `A partir de ${product.priceFrom}` : 'Valores sob consulta'}
            </span>
            <span className="shop-button">Ver peça</span>
          </span>
        </Link>
      ))}
    </section>

    <section id="como-comprar" className="shop-steps" aria-label="Como comprar">
      <h2 className="shop-section-title">Como comprar</h2>
      <ol className="shop-steps-list">
        {STEPS.map((step) => (
          <li key={step.number}>
            <span className="shop-steps-number">{step.number}</span>
            <strong>{step.title}</strong>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  </ShopLayout>
)

export default ShopHome
