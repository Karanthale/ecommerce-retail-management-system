import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
    const [formData, setFormData] = useState({ email: '', password: ''});
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('http://localhost:5000/api/auth/login',{
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Login failed');
            }

            // Save token to the browser's local storage.
            localStorage.setItem('token', data.token);

            // Save user details to the browser local storage.
            localStorage.setItem('user',JSON.stringify(data.user));

            // send user to home page.
            navigate('/');

        } catch (err) {
            setError(err.message);
        }
    };


    return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 border rounded-xl shadow-sm">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">Welcome Back</h2>
      
      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-center">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-gray-700 font-medium mb-1">Email Address</label>
          <input 
            type="email" name="email" required
            className="w-full border-gray-300 border p-3 rounded-lg focus:ring focus:ring-blue-200 outline-none" 
            placeholder="you@example.com"
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-1">Password</label>
          <input 
            type="password" name="password" required
            className="w-full border-gray-300 border p-3 rounded-lg focus:ring focus:ring-blue-200 outline-none" 
            placeholder="••••••••"
            onChange={handleChange}
          />
        </div>
        
        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition">
          Log In
        </button>
      </form>

      <p className="mt-6 text-center text-gray-600">
        Don't have an account? <Link to="/signup" className="text-blue-600 hover:underline font-semibold">Sign up</Link>
      </p>
    </div>
  );
}
