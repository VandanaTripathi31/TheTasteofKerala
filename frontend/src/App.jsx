import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
const AboutPage = lazy(() => import('./pages/AboutPage'))
const MenuPage = lazy(() => import('./pages/MenuPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const BookTablePage = lazy(() => import('./pages/BookTablePage'))
const CateringPage = lazy(() => import('./pages/CateringPage'))
const OffersPage = lazy(() => import('./pages/OffersPage'))
const CreditsPage = lazy(() => import('./pages/CreditsPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="menu" element={<MenuPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="book-table" element={<BookTablePage />} />
            <Route path="catering" element={<CateringPage />} />
            <Route path="offers" element={<OffersPage />} />
            <Route path="credits" element={<CreditsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}
