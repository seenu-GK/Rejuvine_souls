import './Home.css';
import Hero from '../components/Hero';
import Testimonials from '../subpage/Testimonials';
import PopularPackages from '../subpage/PopularPackages';
import BookingForm from '../subpage/BookingForm';
import About from './About';

const Home = () => {
  
  return (
    <>
     <Hero/>
     <PopularPackages/>
     <About/>
     <BookingForm/>
     <Testimonials/>
    </>
  )
}

export default Home


