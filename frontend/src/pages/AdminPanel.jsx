import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminPanel() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', description: '', price: '', stock_quantity: '', category: 'Electronics', image_url: ''
  });
  const [message, setMessage] = useState({ text: '', type: '' });

  // Security Check: Kick out non-admins immediately when the page loads
  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      navigate('/login');
      return;
    }
    const user = JSON.parse(userStr);
    if (user.role !== 'admin') {
      alert('Access Denied: You do not have admin privileges.');
      navigate('/');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });
    const token = localStorage.getItem('token');

    try {
      const response = await fetch('http://localhost:5000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to add product');
      }

      setMessage({ text: '✅ Product successfully added to inventory!', type: 'success' });
      
      // Clear the form for the next product
      setFormData({ name: '', description: '', price: '', stock_quantity: '', category: 'Electronics', image_url: '' });

    } catch (err) {
      setMessage({ text: `❌ Error: ${err.message}`, type: 'error' });
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-8 bg-white p-8 border rounded-xl shadow-sm">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-6 border-b pb-4">Admin Dashboard: Add Product</h2>
      
      {message.text && (
        <div className={`p-4 rounded mb-6 font-medium ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <label className="block text-gray-700 font-medium mb-1">Product Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full border p-3 rounded-lg focus:ring focus:ring-blue-200 outline-none" placeholder="e.g., Gaming Mouse" />
          </div>
          
          <div>
            <label className="block text-gray-700 font-medium mb-1">Price ($)</label>
            <input type="number" step="0.01" name="price" value={formData.price} onChange={handleChange} required className="w-full border p-3 rounded-lg focus:ring focus:ring-blue-200 outline-none" placeholder="49.99" />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Initial Stock Quantity</label>
            <input type="number" name="stock_quantity" value={formData.stock_quantity} onChange={handleChange} required className="w-full border p-3 rounded-lg focus:ring focus:ring-blue-200 outline-none" placeholder="100" />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Category</label>
            <select name="category" value={formData.category} onChange={handleChange} className="w-full border p-3 rounded-lg focus:ring focus:ring-blue-200 outline-none">
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Image URL (Optional)</label>
            <input type="text" name="image_url" value={formData.image_url} onChange={handleChange} className="w-full border p-3 rounded-lg focus:ring focus:ring-blue-200 outline-none" placeholder="https://..." />
          </div>

          <div className="md:col-span-2">
            <label className="block text-gray-700 font-medium mb-1">Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} required rows="3" className="w-full border p-3 rounded-lg focus:ring focus:ring-blue-200 outline-none" placeholder="Describe the product..."></textarea>
          </div>
        </div>
        
        <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-lg transition mt-4">
          Add Product to Database
        </button>
      </form>
    </div>
  );
}