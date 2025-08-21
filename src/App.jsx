import Navbar from "./Components/Navbar"
import {Route,Routes} from "react-router-dom"
import Home from "./Components/Home"
import Products from "./Components/Products"
import Movies from "./Components/Movies"
import Footer from "./Components/Footer"

function App() {
  return (
    <>
     <Navbar/>
     <Routes>
      <Route index element={<Home/>}></Route>
      <Route path="/products" element={<Products/>}></Route>
      <Route path="/movies" element={<Movies/>}></Route>

     </Routes>
     <Footer/>
    </>
  )
}

export default App
