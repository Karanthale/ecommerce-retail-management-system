const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./db'); 
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// A test route to verify the server is running
app.get('/', (req, res) => {
    res.send('E-Commerce Backend is running!');
});

// Route to fetch all products from the database
app.get('/api/products', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Products');
        res.status(200).json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while fetching products' });
    }
});


// --- USER REGISTRATION ROUTE ---
app.post('/api/auth/register',async (req,res) => {
    try {
        const {name, email, password } = req.body;

        // 1. Check if the user already exist in the database
        const[existingUser] = await db.query('SELECT * FROM Users WHERE email = ?',[email]);
        if (existingUser.length > 0){
            return res.status(400).json({message: 'A user with this email already exists'});
        }

        // 2. Encrypt the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);

        // 3. Save new user to the database
        const [result] = await db.query(
            'INSERT INTO Users (name, email, password_hash) VALUES (?, ?, ?)',
            [name,email,hashedPassword]
        );

        res.status(201).json({ message: 'User regestered successfully!'});

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during registration.'});
    }    
});

// --USER LOGIN ROUTE--
app.post('/api/auth/login',async (req,res)=> {
    try {
        const { email,password } = req.body;
        
        // 1. find the user by email
        const [users] = await db.query('SELECT * FROM Users WHERE email = ?',[email]);
        if (users.length === 0) {
            return res.status(400).json({ message: 'Invalid email or password'});
        }
        const user = users[0];

        // 2. Compare the entered password with the hashed password in the database
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if(!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password'});
        }

        // 3. Generate a JWT Token 
        const token = jwt.sign(
            { user_id: user.user_id, role: user.role},
            process.env.JWT_SECRET,
            { expiresIn: '2h' } // Token expires in 2 hours
        );

        res.status(200).json({
            message: 'Login Successful!',
            token: token,
            user: { id: user.user_id, name: user.name, role: user.role }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during login.'});
    }
});

// ---AUTHENTICATION MIDDLEWARE ---
// This protects routes so only logged-in users can access them
const authenticateToken = (req, res, next) => {
    // Look for tokens in headers
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
            return res.status(401).json({ message: 'Access Denied: No token provided!'});
    }

    // Verify the token using secret key
    jwt.verify(token, process.env.JWT_SECRET, (err, decodedUser) => {
        if (err){
            return res.status(403).json({ message: 'Invalid or expired token1'});
        }
        req.user = decodedUser;
        next();
    });
};

// --- ADD NEW PRODUCT ROUTE (Admin Only) ---
app.post('/api/products', authenticateToken, async (req, res) => {
    try {
        // 1. Check if the logged-in user is an admin
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Access Denied: Admin privileges required.' });
        }

        // 2. Grab the product details from the request
        const { name, description, price, stock_quantity, category, image_url } = req.body;

        // 3. Insert into the database
        const [result] = await db.query(
            'INSERT INTO Products (name, description, price, stock_quantity, category, image_url) VALUES (?, ?, ?, ?, ?, ?)',
            [name, description, price, stock_quantity, category, image_url || 'https://via.placeholder.com/150']
        );

        res.status(201).json({ 
            message: 'Product added successfully!', 
            productId: result.insertId 
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while adding product.' });
    }
});

// --- PLACE AN ORDER ROUTE (Protected) ---
app.post('/api/orders', authenticateToken, async (req, res) => {
    try {
        // We get the user_id from the verified token, NOT from the frontend (for security)
        const userId = req.user.user_id; 
        const { cartItems, totalAmount } = req.body;

        if (!cartItems || cartItems.length === 0) {
            return res.status(400).json({ message: 'Your cart is empty.' });
        }

        // 1. Generate a mock tracking ID
        const trackingId = 'TRK-' + Math.floor(Math.random() * 1000000);

        // 2. Insert the main order into the Orders table
        const [orderResult] = await db.query(
            'INSERT INTO Orders (user_id, total_amount, tracking_id) VALUES (?, ?, ?)',
            [userId, totalAmount, trackingId]
        );
        const newOrderId = orderResult.insertId;

        // 3. Insert each cart item into the Order_Items table
        for (let item of cartItems) {
            await db.query(
                'INSERT INTO Order_Items (order_id, product_id, quantity, price_at_purchase) VALUES (?, ?, ?, ?)',
                [newOrderId, item.product_id, item.quantity, item.price]
            );

            // Optional Bonus: Deduct stock from the Products table!
            await db.query(
                'UPDATE Products SET stock_quantity = stock_quantity - ? WHERE product_id = ?',
                [item.quantity, item.product_id]
            );
        }

        res.status(201).json({ 
            message: 'Order placed successfully!', 
            orderId: newOrderId,
            trackingId: trackingId
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while placing the order.' });
    }
});

// --- GET USER ORDERS ROUTE (Protected) ---
app.get('/api/orders/my-orders', authenticateToken, async (req, res) => {
    try {
        const userId = req.user.user_id;
        const [orders] = await db.query(
            'SELECT order_id, total_amount, status, tracking_id, created_at FROM Orders WHERE user_id = ? ORDER BY created_at DESC',
            [userId]
        );
        
        res.status(200).json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while fetching orders.' });
    }
});


// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});