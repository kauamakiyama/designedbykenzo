import { Navigate, useParams } from 'react-router-dom'

// Product pages used to live at /products/{english slug}; they are now in the shop
const LEGACY_SLUGS: Record<string, string> = {
  'acrylic-coffee-table': 'mesa-de-centro-acrilico',
  trilho: 'banco-trilho',
}

const LegacyProductRedirect = () => {
  const { slug = '' } = useParams()
  const target = LEGACY_SLUGS[slug]

  return <Navigate to={target ? `/shop/${target}` : '/shop'} replace />
}

export default LegacyProductRedirect
