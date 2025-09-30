import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import Home from './components/Home';
import Footer from './components/Footer';
// import RegisterPage from './components/RegisterPage';
// import LoginPage from './components/LoginPage';

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <Cart />
      {/* <RegisterPage /> */}
      {/* <LoginPage /> */}
      <Footer />
    </>
  )
}

export default App