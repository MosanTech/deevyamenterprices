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
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import MobileQuickNav from './MobileQuickNav'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
      return () => clearTimeout(timer)
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}

export default function MainLayout() {
  return <div className="flex min-h-screen flex-col"><ScrollManager /><Navbar /><main className="flex-1"><Outlet /></main><Footer /><MobileQuickNav /></div>
}