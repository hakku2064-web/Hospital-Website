import { Suspense, useEffect, useState } from 'react'
import Header from '../components/header/Header'
import Footer from '../components/Footer/Footer'
import { Outlet, useLocation } from 'react-router-dom'
import PageSkeleton from '../Skeleton/PageSkeleton'
function Layouts() {
    const {pathname}= useLocation()
    const [loadedPath, setLoadedPath]=useState(null)
    const isNavigating=loadedPath !== pathname

    useEffect(()=>{
        const timer= setTimeout(()=>{
            setLoadedPath(pathname)
        },400)
        return ()=>clearTimeout(timer)
    },[pathname])
  return (
   <div>
      <Header />
      <main>
        <Suspense fallback={<PageSkeleton />}>
          {isNavigating ? (
            <PageSkeleton />
          ) : (
            <div className="page-fade-in">
              <Outlet />
            </div>
          )}
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

export default Layouts