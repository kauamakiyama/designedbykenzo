import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ShopLayout from '../components/ShopLayout'
import OptimizedImage from '../components/OptimizedImage'
import WoodSample from '../components/WoodSample'
import { findShopProduct, getShopWhatsappUrl, shopProducts } from '../data/shop'

// Two overlapping acrylic sample chips, drawn in the colour: where they overlap shows how much light passes
const AcrylicSample = ({ tint, code }: { tint: string, code?: string }) => (
  <svg viewBox="0 0 64 56" className="shop-sample" aria-hidden="true">
    <g transform="rotate(-8 22 30)">
      <rect x="4" y="10" width="36" height="36" rx="2" fill={tint} stroke="rgba(0,0,0,0.28)" strokeWidth="0.6" />
      <circle cx="11" cy="17" r="2" fill="var(--kz-light)" stroke="rgba(0,0,0,0.25)" strokeWidth="0.5" />
    </g>
    <g transform="rotate(7 42 26)">
      <rect x="22" y="6" width="36" height="36" rx="2" fill={tint} stroke="rgba(0,0,0,0.28)" strokeWidth="0.6" />
      <circle cx="29" cy="13" r="2" fill="var(--kz-light)" stroke="rgba(0,0,0,0.25)" strokeWidth="0.5" />
      {code && <text x="55" y="39" textAnchor="end" className="shop-sample-code">{code}</text>}
    </g>
  </svg>
)

const ShopProduct = () => {
  const { slug } = useParams()
  const product = findShopProduct(slug)
  const [sizeId, setSizeId] = useState<string>()
  const [colourId, setColourId] = useState<string>()
  const [slideIndex, setSlideIndex] = useState(0)

  if (!product) {
    return (
      <ShopLayout>
        <section className="shop-product-missing">
          <h1>Peça não encontrada</h1>
          <Link to="/shop" className="shop-button">Voltar para a loja</Link>
        </section>
      </ShopLayout>
    )
  }

  const size = product.sizes && (product.sizes.find((option) => option.id === sizeId) ?? product.sizes[0])
  const colour = product.colours.options.find((option) => option.id === colourId)
    ?? product.colours.options.find((option) => option.shown)
    ?? product.colours.options[0]
  const shownColour = product.colours.options.find((option) => option.shown)
  const images = product.images(size?.id, colour.id)
  const slide = images[Math.min(slideIndex, images.length - 1)]
  const details = size ? [{ label: 'Dimensões', value: size.dimensions }, ...product.details] : product.details
  const related = shopProducts.filter((other) => other.slug !== product.slug)

  const colourName = colour.code ? `${colour.code} ${colour.label.toLowerCase()}` : colour.label.toLowerCase()
  const choice = [size && `tamanho ${size.label}`, `${product.colours.noun ?? 'cor'} ${colourName}`].filter(Boolean).join(', ')
  const whatsappUrl = getShopWhatsappUrl(`Olá! Tenho interesse na peça ${product.name} (${choice}).`)
  const questionUrl = getShopWhatsappUrl(`Olá! Tenho uma dúvida sobre a peça ${product.name}.`)

  const selectSize = (id: string) => { setSizeId(id); setSlideIndex(0) }
  const selectColour = (id: string) => { setColourId(id); setSlideIndex(0) }
  const go = (step: number) => setSlideIndex((images.length + Math.min(slideIndex, images.length - 1) + step) % images.length)

  return (
    <ShopLayout>
      <nav className="shop-breadcrumb" aria-label="Caminho">
        <Link to="/shop">Loja</Link> / <span>{product.name}</span>
      </nav>

      <section className="shop-product">
        {/* Carousel: big image, arrows and thumbnails */}
        <div className="shop-carousel">
          <div className="shop-carousel-frame" style={{ aspectRatio: product.frame }}>
            <OptimizedImage
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className={`shop-carousel-image${slide.fit === 'contain' ? ' is-contain' : ''}`}
              priority
              width={2000}
            />
            {images.length > 1 && (
              <>
                <button type="button" className="shop-carousel-arrow is-prev" onClick={() => go(-1)} aria-label="Foto anterior">←</button>
                <button type="button" className="shop-carousel-arrow is-next" onClick={() => go(1)} aria-label="Próxima foto">→</button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="shop-carousel-thumbs">
              {images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  className={`shop-carousel-thumb${image.src === slide.src ? ' is-selected' : ''}`}
                  onClick={() => setSlideIndex(index)}
                  aria-label={`Ver foto ${index + 1}`}
                >
                  <OptimizedImage src={image.src} alt="" className={image.fit === 'contain' ? 'is-contain' : undefined} width={300} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="shop-product-info">
          <h1 className="shop-product-name">{product.name}</h1>
          <p className="shop-product-price">
            {product.priceFrom ? <>A partir de <strong>{product.priceFrom}</strong></> : 'Valores sob consulta'}
          </p>

          <div className="shop-product-description">
            {product.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>

          {product.sizes && size && (
            <div className="shop-option">
              <span className="shop-option-label">Tamanho</span>
              <div className="shop-option-buttons" role="radiogroup" aria-label="Tamanho">
                {product.sizes.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={option.id === size.id}
                    className={`shop-option-text${option.id === size.id ? ' is-selected' : ''}`}
                    onClick={() => selectSize(option.id)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <span className="shop-option-value">{size.dimensions}</span>
            </div>
          )}

          <div className="shop-option">
            {product.colours.subtitle && (
              <span className="shop-option-label">{product.colours.title} — {product.colours.subtitle}</span>
            )}
            <span className="shop-option-label">
              {product.colours.subtitle ? 'Selecionada' : product.colours.title}:{' '}
              <strong>{colour.code && `${colour.code} — `}{colour.label}</strong>
            </span>
            {product.colours.options.length > 1 && <div
              className={`shop-option-buttons${colour.tint ? ' has-swatches' : ''}`}
              role="radiogroup"
              aria-label={product.colours.title}
            >
              {product.colours.options.map((option) => (
                option.tint ? (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={option.id === colour.id}
                    aria-label={option.label}
                    title={option.label}
                    className={`shop-option-swatch${option.id === colour.id ? ' is-selected' : ''}`}
                    onClick={() => selectColour(option.id)}
                  >
                    {option.grain
                      ? <WoodSample tint={option.tint} grain={option.grain} code={option.code} />
                      : <AcrylicSample tint={option.tint} code={option.code} />}
                  </button>
                ) : (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={option.id === colour.id}
                    className={`shop-option-text${option.id === colour.id ? ' is-selected' : ''}`}
                    onClick={() => selectColour(option.id)}
                  >
                    {option.label}
                  </button>
                )
              ))}
            </div>}
            {colour.tint && !colour.shown && shownColour && (
              <span className="shop-option-value">As fotos mostram a mesa em {shownColour.label.toLowerCase()}.</span>
            )}
            {product.colours.note && <span className="shop-option-note">{product.colours.note}</span>}
            {product.colours.more && (
              <a
                href={getShopWhatsappUrl(product.colours.more.message)}
                className="shop-option-more"
                target="_blank"
                rel="noopener noreferrer"
              >
                {product.colours.more.label} →
              </a>
            )}
          </div>

          {product.leadTime && <p className="shop-product-lead">Produção em {product.leadTime}.</p>}

          <div className="shop-product-actions">
            <a href={whatsappUrl} className="shop-button shop-button--solid" target="_blank" rel="noopener noreferrer">
              Falar sobre esta peça
            </a>
            {product.model3d && (
              <a href={product.model3d.href} className="shop-button" download>
                {product.model3d.label} ↓
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Editorial gallery: full-width and side-by-side photos */}
      <section className="shop-gallery" aria-label="Galeria">
        {product.gallery.map((item) => (
          <OptimizedImage
            key={item.src}
            src={item.src}
            alt={item.alt}
            className={`shop-gallery-image is-${item.span}`}
            width={item.span === 'full' ? 2400 : 1400}
          />
        ))}
      </section>

      <section className="shop-info" aria-label="Informações">
        <div>
          <h2 className="shop-section-title">Informações</h2>
          <dl className="shop-details">
            {details.map((detail) => (
              <div key={detail.label} className="shop-detail">
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
            <div className="shop-detail">
              <dt>Produção</dt>
              <dd>{product.leadTime ? `Sob encomenda, ${product.leadTime}` : 'Sob encomenda'}</dd>
            </div>
          </dl>
        </div>

        <div className="shop-contact-box">
          <h2 className="shop-section-title">Dúvidas?</h2>
          <p>Estou à disposição para tirar dúvidas, ajudar a escolher tamanho e cor e conversar sobre necessidades especiais.</p>
          <a href={questionUrl} className="shop-button shop-button--solid" target="_blank" rel="noopener noreferrer">
            Enviar mensagem
          </a>
        </div>
      </section>

      {related.length > 0 && (
        <section className="shop-related" aria-label="Outras peças">
          <h2 className="shop-section-title">Outras peças</h2>
          <div className="shop-related-grid">
            {related.map((other) => (
              <Link key={other.slug} to={`/shop/${other.slug}`} className="shop-related-item">
                <OptimizedImage src={other.cover.src} alt={other.cover.alt} width={900} />
                <span>{other.name}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </ShopLayout>
  )
}

export default ShopProduct
