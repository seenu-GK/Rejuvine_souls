import { BrowserRouter,Routes, Route } from 'react-router-dom';
import './App.css'
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';
import IndianTour from './pages/IndianTour';
import InternationalTour from './pages/InternationalTour';
import BikesCamping from './pages/BikesCamping';
import Contact from './pages/Contact';
import FlightBooking from './pages/FlightBooking';


function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path="/indian-tour" element={<IndianTour />} />
      <Route path="/international-tour" element={<InternationalTour />} />
      <Route path="/cab-service" element={<BikesCamping/>} />
      {/* <Route path="/about" element={<About/>} /> */}
      <Route path="/flightbooking" element={<FlightBooking />} />
      <Route path="/contact" element={<Contact />} /> 
    </Routes>
    <Footer/>
    </BrowserRouter>
  )
}

export default App
