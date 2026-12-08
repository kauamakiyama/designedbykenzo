// Shop (loja): pieces for sale, in Portuguese. Every purchase goes through WhatsApp.

export interface ShopImage {
  src: string
  alt: string
  // 'contain' shows the whole image (renders on a light background); default crops to the frame
  fit?: 'contain'
}

export interface ShopSize {
  id: string
  label: string
  dimensions: string
}

export interface ShopColour {
  id: string
  label: string
  // Acrylic sample drawn in the colour picker (CSS colour; transparency shows as overlap).
  // Without it the colour is a text button
  tint?: string
  // Sample number shown on the chip and sent in the WhatsApp message
  code?: string
  // The colour shown in the photos
  shown?: boolean
}

export interface ShopGalleryItem extends ShopImage {
  // 'full' takes the whole row; two 'half' items sit side by side
  span: 'full' | 'half'
}

export interface ShopDetail {
  label: string
  value: string
}

export interface ShopProduct {
  slug: string
  name: string
  // One line under the name on the shop home
  tagline: string
  description: string[]
  // e.g. 'R$ 4.800'. Without it the price reads "sob consulta"
  priceFrom?: string
  // e.g. '45 dias corridos'. Without it the line is hidden
  leadTime?: string
  // 3D model download. Without it the button is hidden
  model3d?: { href: string, label: string }
  sizes?: ShopSize[]
  colours: {
    title: string
    options: ShopColour[]
    note?: string
  }
  // Frame of the main carousel, e.g. '4 / 5'
  frame: string
  // Tile on the shop home
  cover: ShopImage
  // Carousel images for the selected size and colour
  images: (sizeId: string | undefined, colourId: string) => ShopImage[]
  gallery: ShopGalleryItem[]
  // Rows of the "Informações" table; the selected size's dimensions are added first
  details: ShopDetail[]
}

const ACRYLIC = '/images/products/acrylic-coffee-table'

// Approximate tints: transparent colours have alpha, so the two overlapping chips show it
const ACRYLIC_COLOURS: [string, string, string][] = [
  ['crystal-clear', 'Transparente-cristal', 'rgba(205, 225, 228, 0.35)'],
  ['milky', 'Leitoso', 'rgba(232, 232, 230, 0.85)'],
  ['white', 'Branco', '#f4f4f1'],
  ['smoke', 'Fumê transparente', 'rgba(60, 40, 32, 0.72)'],
  ['opaque-black', 'Preto opaco', '#1c1c1c'],
  ['translucent-sand', 'Areia translúcido', 'rgba(214, 189, 128, 0.88)'],
  ['transparent-red', 'Vermelho transparente', 'rgba(150, 18, 22, 0.72)'],
  ['opaque-red', 'Vermelho opaco', '#b8302c'],
  ['translucent-nude', 'Nude translúcido', 'rgba(198, 145, 132, 0.9)'],
  ['transparent-dark-green', 'Verde escuro transparente', 'rgba(32, 118, 64, 0.72)'],
  ['translucent-jade', 'Verde-jade translúcido', 'rgba(36, 128, 116, 0.86)'],
  ['transparent-blue', 'Azul-médio transparente', 'rgba(28, 66, 150, 0.72)'],
]

const TRILHO = '/images/products/trilho'
const TRILHO_SIZE_NAMES: Record<string, string> = { p: 'pequeno', m: 'médio', g: 'grande' }
const TRILHO_COLOUR_NAMES: Record<string, string> = { verde: 'verde', azul: 'azul', laranja: 'laranja' }
// Room photos that exist for a size × colour
const TRILHO_ROOM_PHOTOS = new Set(['p-verde', 'p-azul', 'm-azul'])

export const shopProducts: ShopProduct[] = [
  {
    slug: 'mesa-de-centro-acrilico',
    name: 'Mesa de Centro em Acrílico',
    tagline: 'Curvas dobradas à mão em acrílico de 10 mm.',
    description: [
      'Uma mesa de centro feita a partir de acrílico cast de 10 mm, dobrado à mão em curvas orgânicas com raio de 5 cm.',
      'Na lateral, um porta-revistas para livros e revistas; sob o tampo, um nicho para livros e objetos. As peças são unidas com parafusos Allen em aço inox.',
      'Cada mesa é produzida individualmente, sob encomenda, na cor que você escolher.',
    ],
    // PENDENTE: preço "a partir de", prazo e arquivo 3D
    priceFrom: undefined,
    leadTime: undefined,
    model3d: undefined,
    colours: {
      title: 'Cor',
      options: ACRYLIC_COLOURS.map(([id, label, tint], index) => ({
        id,
        label,
        tint,
        code: String(index + 1).padStart(2, '0'),
        shown: id === 'transparent-red',
      })),
      note: 'Outras cores sob consulta.',
    },
    frame: '4 / 5',
    cover: { src: `${ACRYLIC}/02-room.jpg`, alt: 'Mesa de centro em acrílico vermelho transparente, ambientada com luminária, livros e tênis' },
    images: () => [
      { src: `${ACRYLIC}/03-front.jpg`, alt: 'Mesa de centro em acrílico vermelho transparente, vista frontal' },
      { src: `${ACRYLIC}/01-three-quarter.jpg`, alt: 'Mesa de centro em acrílico, vista em três quartos com o porta-revistas' },
      { src: `${ACRYLIC}/02-room.jpg`, alt: 'Mesa de centro em acrílico ambientada com luminária, notebook, livros e tênis' },
      { src: `${ACRYLIC}/04-fixings.jpg`, alt: 'Detalhe dos parafusos Allen em aço inox que unem as peças' },
      { src: `${ACRYLIC}/05-curve.jpg`, alt: 'Detalhe da curva de 5 cm de raio do porta-revistas' },
    ],
    gallery: [
      { src: '/images/acrylic-coffee-table/03-double-left.jpg', alt: 'Mesa com revistas no porta-revistas e luminária sobre o tampo', span: 'half' },
      { src: '/images/acrylic-coffee-table/04-double-right.jpg', alt: 'Mesa com livros no nicho e notebook sobre o tampo', span: 'half' },
      { src: '/images/acrylic-coffee-table/01-studio.jpg', alt: 'Mesa de centro em acrílico vermelho, vista lateral no estúdio', span: 'full' },
      { src: '/images/acrylic-coffee-table/06-top-view.jpg', alt: 'Vista de cima da mesa com notebook, livros e tênis', span: 'half' },
      { src: `${ACRYLIC}/06-scale.jpg`, alt: 'Pessoa sentada no tapete ao lado da mesa, mostrando a escala', span: 'half' },
      { src: '/images/acrylic-coffee-table/05-reading.jpg', alt: 'Pessoa lendo ao lado da mesa de centro em acrílico', span: 'full' },
    ],
    details: [
      { label: 'Dimensões', value: 'L 730 × P 500 × A 410 mm' },
      { label: 'Material', value: 'Acrílico cast 10 mm' },
      { label: 'Dobras', value: 'Raio de 50 mm, feitas à mão' },
      { label: 'Fixação', value: 'Parafusos Allen em aço inox' },
      { label: 'Cores', value: '12 opções + sob consulta' },
    ],
  },
  {
    slug: 'banco-trilho',
    name: 'Banco Trilho',
    tagline: 'Vigas de madeira maciça sobre perfis de alumínio.',
    description: [
      'Três vigas de madeira maciça apoiadas sobre perfis de alumínio extrudado empilhados: componentes padrão, que já existem, repetidos em vez de redesenhados.',
      'Disponível em três comprimentos e três cores de madeira tingida. O tingimento muda a expressão da madeira sem apagar seus veios.',
    ],
    // PENDENTE: preço "a partir de", prazo e arquivo 3D
    priceFrom: undefined,
    leadTime: undefined,
    model3d: undefined,
    sizes: [
      { id: 'p', label: 'P', dimensions: 'L 500 × P 340 × A 400 mm' },
      { id: 'm', label: 'M', dimensions: 'L 1500 × P 340 × A 400 mm' },
      { id: 'g', label: 'G', dimensions: 'L 2500 × P 340 × A 400 mm' },
    ],
    colours: {
      title: 'Cor da madeira',
      options: [
        { id: 'verde', label: 'Verde', shown: true },
        { id: 'azul', label: 'Azul' },
        { id: 'laranja', label: 'Laranja' },
      ],
    },
    frame: '4 / 3',
    cover: { src: '/images/products/trilho-verde.jpg', alt: 'Banco Trilho em madeira tingida de verde' },
    images: (sizeId = 'p', colourId) => {
      const name = `banco Trilho ${TRILHO_SIZE_NAMES[sizeId]} em madeira tingida de ${TRILHO_COLOUR_NAMES[colourId]}`
      return [
        { src: `${TRILHO}/${sizeId}-${colourId}-perspectiva.jpg`, alt: `${name}, perspectiva`, fit: 'contain' },
        { src: `${TRILHO}/${sizeId}-${colourId}-frontal.jpg`, alt: `${name}, vista frontal`, fit: 'contain' },
        ...(TRILHO_ROOM_PHOTOS.has(`${sizeId}-${colourId}`)
          ? [{ src: `${TRILHO}/${sizeId}-${colourId}-ambiente.jpg`, alt: `${name}, ambientado` }]
          : []),
      ]
    },
    gallery: [
      { src: '/images/products/trilho-escala.jpg', alt: 'Bancos Trilho nos três tamanhos: grande em verde, médio em azul e pequeno em laranja', span: 'full' },
      { src: `${TRILHO}/verde-material.jpg`, alt: 'Detalhe da madeira tingida de verde sobre o alumínio', span: 'half' },
      { src: `${TRILHO}/azul-material.jpg`, alt: 'Detalhe da madeira tingida de azul sobre o alumínio', span: 'half' },
      { src: `${TRILHO}/m-azul-ambiente.jpg`, alt: 'Banco Trilho médio azul ambientado', span: 'full' },
    ],
    details: [
      { label: 'Materiais', value: 'Madeira maciça / alumínio extrudado' },
      { label: 'Acabamento', value: 'Madeira tingida' },
      { label: 'Tamanhos', value: 'P 500 / M 1500 / G 2500 mm de comprimento' },
    ],
  },
]

export const findShopProduct = (slug?: string) => (
  shopProducts.find((product) => product.slug === slug)
)

export const SHOP_WHATSAPP_NUMBER = '5511999257319'

// Opens a WhatsApp chat with a ready-to-send message
export const getShopWhatsappUrl = (message: string) => (
  `https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
)
