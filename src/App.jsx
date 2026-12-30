
import { useCallback, useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import MainLayout from './components/layout/MainLayout'
import Preloader from './components/common/Preloader'
import PackagingPageTransition from './components/common/PackagingPageTransition'

import Home from './pages/Home/Home'
import About from './pages/About/About'
import Products from './pages/Products/Products'
import ProductDetail from './pages/Products/ProductDetail'
import Wishlist from './pages/Wishlist/Wishlist'

import Contact from './pages/Contact/Contact'
import NotFound from './pages/NotFound/NotFound'

export default function App() {
  const [loading, setLoading] = useState(true)

  const finishLoading = useCallback(() => {
    setLoading(false)
  }, [])

  return (
    <>
      {/* Website Intro / Preloader */}
      {loading && <Preloader onComplete={finishLoading} />}
      <PackagingPageTransition />

      {/* Existing Website Routes */}
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/wishlist" element={<Wishlist />} />
          
                <Route path="/products/:slug" element={<ProductDetail />} />
               <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
