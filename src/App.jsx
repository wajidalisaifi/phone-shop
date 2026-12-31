import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Product from './pages/Products'
import About from './pages/About'
import Contect from './pages/Contect'
import Cart from './pages/Cart'
import Navbar from './component/Navbar'
import { useState, useEffect } from 'react'
import axios from 'axios'
import SingleProduct from './pages/SingleProduct'
import CategoryProduct from './pages/CategoryProduct'
import Footer from './component/Footer'
import ProtectedRoute from './component/ProtectedRoute'



function App() {
  const [openDropdown, setOpenDropdown] = useState(false)
  const [location, setLocation] = useState()

  const getLocation = async () => {
    navigator.geolocation.getCurrentPosition(async pos => {
      const { latitude, longitude } = pos.coords

      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
      try {
        const location = await axios.get(url)
        const exactLocation = location.data.address
        setOpenDropdown(false)
        setLocation(exactLocation)

      } catch (error) {
        console.log(error, " cleark problem")
      }
    })
  }

  useEffect(() => {
    getLocation()
  }, [])

  return (
    <BrowserRouter>
      <Navbar location={location} getLocation={getLocation} openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/product' element={<Product />}></Route>
        <Route path='/product/:id' element={<SingleProduct />}></Route>
        <Route path='/category/:category' element={<CategoryProduct />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/contect' element={<Contect />}></Route>
        <Route path='/cart' element={<ProtectedRoute><Cart /></ProtectedRoute>}></Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App