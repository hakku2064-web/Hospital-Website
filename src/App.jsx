import { lazy } from "react"
import { Route,Routes } from "react-router-dom"
import Layouts from "./Layouts/Layouts"

const Homepage = lazy(()=> import ("./Pages/Homepage"))
const Appointment = lazy(()=>import("./Pages/Appointment"))
const Doctors = lazy(()=>import("./Pages/Doctors"))
function App() {
  return (
    <Routes>
        <Route path="/" element={<Layouts/>} >
        <Route index element={<Homepage/>} />
        <Route path="appointment" element={<Appointment />}/>
        <Route path="doctor" element={<Doctors/>}/>
        </Route>
    </Routes>
  )
}

export default App