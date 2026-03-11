import { BrowserRouter,Routes, Route } from 'react-router-dom';
import './App.css'
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';
import IndianTour from './pages/IndianTour';
import InternationalTour from './pages/InternationalTour';
import CabService from './pages/CabService';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';


function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path="/indian-tour" element={<IndianTour />} />
      <Route path="/international-tour" element={<InternationalTour />} />
      <Route path="/cab-service" element={<CabService/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/services" element={<Services />} />
      <Route path="/contact" element={<Contact />} /> 
    </Routes>
    <Footer/>
    </BrowserRouter>
  )
}

export default App
