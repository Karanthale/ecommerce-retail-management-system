import { useState,useEffect } from "react";
import { useCart } from "../context/CartContext";

export default function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [category, setCategory] = useState('');  // for category filter.
    
    const { addToCart } = useCart();

    // Fetch products from backend 
    useEffect(()=>{
        const fetchProducts = async () => {
            try {
                // we hit the backend api running on port 5000
                const response = await fetch('http://localhost:5000/api/products');
                if(!response.ok) {
                    throw new Error('Failed to fetch products');
                }
                const data = await response.json();
                setProducts(data);
                setLoading(false);

            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    // Filter products based on the selected categories.
    const filteredProducts = category
        ? products.filter(product => product.category === category)
        : products;

    if (loading) return <div className="text-center mt-10 text-xl font-semibold">Loading products...</div>;
    if (error) return <div className="text-center mt-10 text-red-600 font-semibold">Error: {error}</div>;

    return (
        <div>
            {/* Hero Section */}
            <div className="bg-blue-50 py-12 text-center rounded-lg mb-8">
                <h1 className="text-4xl font-extrabold text-blue-900 mb-4">Welcome to E-Com Store</h1>
                <p className="text-lg text-gray-600">Browse our latest collection of premium products.</p>
            </div>

            {/* Filter Section */}
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Featured Products</h2>
                <div>
                <label htmlFor="category" className="mr-2 font-medium text-gray-700">Filter by:</label>
                <select
                    id="category"
                    className="border-gray-300 border p-2 rounded-md bg-white shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="">All Category</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Accessories">Accessories</option>
                </select>
                </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                    <div key={product.product_id} className="bg-white border rounded-xl shadow-sm hower:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col">
                        {/* Product Image */}
                        {product.image_url ? (
                            <img 
                                src={product.image_url} 
                                alt={product.name} 
                                className="h-48 w-full object-cover"
                            />
                        ) : (
                            <div className="h-48 bg-gray-200 flex items-center justify-center text-center p-4">
                                <span className="text-gray-400 text-sm">No Image Available for:<br/>{product.name}</span>
                            </div>
                        )}

                        <div className="p-4 flex flex-col grow">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-lg font-semibold text-gray-900 leading-tight">{product.name}</h3>
                                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded font-medium">{product.category}</span>
                            </div>

                            <p className="text-gray-500 text-sm mb-4 line-clamp-2 grow">{product.description}</p>

                            <div className="flex justify-between items-center mt-auto">
                                <span className="text-xl font-bold text-gray-900">${product.price}</span>
                                <button 
                                    onClick={() => {
                                        addToCart(product);
                                        alert(`Added ${product.name} to cart!`);
                                    }}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                                >
                                  Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}