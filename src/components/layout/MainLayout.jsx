// import { useEffect } from 'react'
// import { Outlet, useLocation } from 'react-router-dom'
// import Navbar from './Navbar'
// import Footer from './Footer'

// function ScrollManager() {
//   const { pathname, hash } = useLocation()
//   useEffect(() => {
//     if (hash) {
//       const timer = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
//       return () => clearTimeout(timer)
//     }
//     window.scrollTo({ top: 0 })
//   }, [pathname, hash])
//   return null
// }

// export default function MainLayout() {
//   return <div className="flex min-h-screen flex-col"><ScrollManager /><Navbar /><main className="flex-1"><Outlet /></main><Footer /></div>
// }
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import MobileQuickNav from './MobileQuickNav'
import SmoothScroll from './SmoothScroll'
import ScrollReveal from './ScrollReveal'
import WhatsAppFloat from './WhatsAppFloat'

export default function MainLayout() {
  return <div className="flex min-h-screen flex-col"><SmoothScroll /><Navbar /><main className="page-content flex-1"><ScrollReveal observeSections><Outlet /></ScrollReveal></main><Footer /><WhatsAppFloat /><MobileQuickNav /></div>
}
