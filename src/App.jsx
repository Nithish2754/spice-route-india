import { Routes, Route } from 'react-router-dom'
import Navbar from './navbar'
import Home from './home'
import Menu from './menu'
import About from './about'
import Catering from './catering'
import Reservations from './reservations'
import Footer from './footer'
import './App.css'

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/catering" element={<Catering />} />
        <Route path="/reservations" element={<Reservations />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App


