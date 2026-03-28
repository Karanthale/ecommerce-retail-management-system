import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login'; 
  };

  return (
    <nav className="bg-blue-700 p-4 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-extrabold tracking-tight">E-Com Store</Link>
        
        <div className="space-x-6 font-medium flex items-center">
          <Link to="/" className="hover:text-blue-200 transition">Home</Link>
          <Link to="/cart" className="hover:text-blue-200 transition">Cart</Link>
          
          {token ? (
            <>
              <Link to="/orders" className="hover:text-blue-200 transition">My Orders</Link>
              {user?.role === 'admin' && (
                <Link to="/admin" className="hover:text-blue-200 transition text-yellow-300">Admin</Link>
              )}
              <button 
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm font-bold transition shadow-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-200 transition">Login</Link>
              <Link to="/signup" className="hover:text-blue-200 transition bg-blue-600 px-4 py-2 rounded-lg border border-blue-400">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}