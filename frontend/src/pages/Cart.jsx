import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // <-- Import the hook

export default function Cart() {
  const navigate = useNavigate();
  
  // Pull ALL the live data and math functions from the context cloud
  const { cartItems, updateQuantity, removeItem, totalAmount, clearCart } = useCart();

  const handleCheckout = async () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert('You must be logged in to place an order.');
      navigate('/login');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          cartItems: cartItems,
          totalAmount: totalAmount
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Checkout failed');
      }

      alert(`🎉 Order placed successfully!\nYour Tracking ID is: ${data.trackingId}`);
      
      // Clear the global cart after successful purchase!
      clearCart(); 
      navigate('/');    

    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Your Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border">
          <p className="text-xl text-gray-500 mb-4">Your cart is currently empty.</p>
          <Link to="/" className="text-blue-600 hover:text-blue-800 font-semibold underline">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Cart Items List */}
          <div className="lg:w-2/3 space-y-4">
            {cartItems.map((item) => (
              <div key={item.product_id} className="bg-white border rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between shadow-sm">
                <div className="grow mb-4 sm:mb-0">
                  <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-500">{item.category}</p>
                  <p className="text-blue-600 font-semibold mt-1">${parseFloat(item.price).toFixed(2)}</p>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center border rounded-lg overflow-hidden">
                    <button onClick={() => updateQuantity(item.product_id, item.quantity - 1)} className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold transition">-</button>
                    <span className="px-4 font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product_id, item.quantity + 1)} className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold transition">+</button>
                  </div>
                  <button onClick={() => removeItem(item.product_id)} className="text-red-500 hover:text-red-700 font-medium text-sm transition">Remove</button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Panel */}
          <div className="lg:w-1/3">
            <div className="bg-white border rounded-xl p-6 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">Order Summary</h2>
              <div className="flex justify-between mb-3 text-gray-600">
                <span>Subtotal</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-6 text-xl font-extrabold text-gray-900 border-t pt-4">
                <span>Total</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              <button 
                onClick={handleCheckout}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold text-lg transition-colors shadow-md"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}