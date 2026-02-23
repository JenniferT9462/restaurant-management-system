import { Menu } from './pages/Menu';
import { Home } from './pages/Home';
import { OrderPage } from './pages/OrderPage';
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Chatbot } from './pages/Chatbot';

function App() {
  

  return (
    <BrowserRouter>

    <nav>
      <Link to="/">Home</Link>
      <Link to="/menu">Menu</Link>
      <Link to="/order" className='btn btn-info'>Order Now</Link>
      <Link to="/chatbot">Chatbot</Link>
    </nav>


    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path="/menu" element={<Menu/>} />
      <Route path="/order" element={ <OrderPage />} />
      <Route path='/chatbot' element={<Chatbot/>} />
    </Routes>
     
    </BrowserRouter>
  )
}

export default App
