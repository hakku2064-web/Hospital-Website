
import Header from '../components/header/Header'
import Footer from '../components/Footer/Footer'
import { Outlet } from 'react-router-dom'
function Layouts() {
  return (
    <div>
        <div>
            <Header/>
        </div>
        <main>
            <Outlet/>
        </main>
        <div>
            <Footer/>
        </div>
    </div>
  )
}

export default Layouts