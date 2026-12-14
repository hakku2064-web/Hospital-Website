import { Route,Routes } from "react-router-dom"
import Layouts from "./Layouts/Layouts"
import Homepage from "./Pages/Homepage"
function App() {
  return (
    <Routes>
        <Route path="/" element={<Layouts/>} >
        <Route index element={<Homepage/>} />
            
        </Route>
    </Routes>
  )
}

export default App