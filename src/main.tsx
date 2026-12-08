import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import ProjectDetailPage from './pages/ProjectDetailPage'
import ShopHome from './pages/ShopHome'
import ShopProduct from './pages/ShopProduct'
import LegacyProductRedirect from './pages/LegacyProductRedirect'
import { projects } from './data/projects'
import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home/>,
  },
  {
    path: '/works',
    element: <Home/>,
  },
  // Shop (loja): its own layout, in Portuguese
  {
    path: '/shop',
    element: <ShopHome/>,
  },
  {
    path: '/shop/:slug',
    element: <ShopProduct/>,
  },
  // Old product addresses keep working
  {
    path: '/products',
    element: <Navigate to="/shop" replace />,
  },
  {
    path: '/products/:slug',
    element: <LegacyProductRedirect/>,
  },
  {
    path: '/about',
    element: <About/>,
  },
  {
    path: '/contact',
    element: <About/>,
  },
  ...projects
    .filter((project) => project.legacyPath)
    .map((project) => ({
      path: project.legacyPath,
      element: <Navigate to={`/works/${project.slug}`} replace />,
    })),
  {
    path: '/works/:slug',
    element: <ProjectDetailPage/>,
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
