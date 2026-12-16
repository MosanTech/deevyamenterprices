// import { Routes, Route } from 'react-router-dom'
// import MainLayout from './components/layout/MainLayout'
// import Home from './pages/Home/Home'
// import About from './pages/About/About'
// import Products from './pages/Products/Products'
// import Contact from './pages/Contact/Contact'

// export default function App() {
//   return (
//     <Routes><Route element={<MainLayout />}>
//       <Route path="/" element={<Home />} />
//       <Route path="/about" element={<About />} />
//       <Route path="/products" element={<Products />} />
//       <Route path="/contact" element={<Contact />} />
//       <Route path="*" element={<Home />} />
//     </Route></Routes>
//   )
// }
import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Products from './pages/Products/Products'
import ProductDetail from './pages/Products/ProductDetail'
import Contact from './pages/Contact/Contact'

export default function App() {
  return (
    <Routes><Route element={<MainLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:slug" element={<ProductDetail />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Home />} />
    </Route></Routes>
  )
}
