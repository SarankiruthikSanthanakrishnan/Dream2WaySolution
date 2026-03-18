import Navbar from './components/Navbar';
import Header from './components/Header';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 2000,
      once: true,
      easing: 'ease-in-out',
    });
  }, []);
  return (
    <>
      <Navbar /> 
      <Header />
    </>
  );
}

export default App;
