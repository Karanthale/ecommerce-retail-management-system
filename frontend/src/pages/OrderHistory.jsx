import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('token');
      
      // If they aren't logged in, send them to the login page
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const response = await fetch('http://localhost:5000/api/orders/my-orders', {
          headers: { 
            'Authorization': `Bearer ${token}` 
          }
        });
        
        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch orders');
        }
        
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  if (loading) return <div className="text-center mt-10 text-xl font-semibold">Loading orders...</div>;
  if (error) return <div className="text-center mt-10 text-red-600 font-semibold">{error}</div>;

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-6 border-b pb-4">My Order History</h2>
      
      {orders.length === 0 ? (
        <div className="bg-white p-8 border rounded-xl shadow-sm text-center">
          <p className="text-gray-500 mb-4 text-lg">You haven't placed any orders yet.</p>
          <Link to="/" className="text-blue-600 hover:text-blue-800 hover:underline font-bold">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.order_id} className="bg-white p-6 border rounded-xl shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4 transition hover:shadow-md">
              <div>
                <p className="text-sm text-gray-500 font-medium mb-1">
                  Order Placed: {new Date(order.created_at).toLocaleDateString()}
                </p>
                <p className="font-bold text-gray-900 text-lg">
                  Tracking ID: <span className="text-blue-600">{order.tracking_id}</span>
                </p>
              </div>
              <div className="text-right flex flex-row sm:flex-col justify-between w-full sm:w-auto">
                <p className="text-sm text-gray-500 font-medium">
                  Status: <span className="text-orange-500 font-bold">{order.status || 'Pending'}</span>
                </p>
                <p className="text-2xl font-extrabold text-gray-900 mt-1">
                  ${parseFloat(order.total_amount).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}