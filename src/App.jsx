import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import Pizza from './components/Pizza';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Pizza />
      <Cart />
      <Footer />
    </>
  )
}

export default App