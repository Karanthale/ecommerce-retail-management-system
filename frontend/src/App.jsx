import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

// Import our new component!
import Navbar from './components/Navbar'; 

// Import Pages
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminPanel from './pages/AdminPanel';
import OrderHistory from './pages/OrderHistory';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
          
          {/* We swapped 30 lines of code for this single clean tag! */}
          <Navbar /> 

          {/* Main Content Area */}
          <main className="container mx-auto p-4 sm:p-6 lg:p-8 mt-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/orders" element={<OrderHistory />} />
            </Routes>
          </main>
          
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;