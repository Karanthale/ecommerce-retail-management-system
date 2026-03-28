# E-Commerce Retail Management System

A comprehensive, full-stack web application designed to handle online retail operations, user authentication, inventory management, and secure checkout processes. 

## 🚀 Project Overview
This project is a fully functional E-commerce platform built with a modern React frontend and a secure Node.js/Express backend. It features Role-Based Access Control (RBAC), a dynamic global shopping cart, and a relational database architecture designed to manage users, products, and complex order histories.

### Academic Context
* **Author:** Karan Thale
* **Program:** Third Year, Computer Engineering
* **Institution:** MGM College of Engineering and Technology
* **Project Type:** Major Project

## 🛠️ Tech Stack
**Frontend:**
* React.js (Vite)
* Tailwind CSS (Styling & Responsive UI)
* React Router DOM (Client-side routing)
* Context API (Global state management for the Cart)

**Backend:**
* Node.js & Express.js
* JSON Web Tokens (JWT) for stateless authentication
* bcryptjs for secure password hashing
* CORS & dotenv for environment management

**Database:**
* MySQL (Relational data modeling for Users, Products, Orders, and Order Items)

## ✨ Core Features
* **User Authentication:** Secure Sign-Up and Login pipelines with encrypted passwords and JWT session handling.
* **Role-Based Access Control (RBAC):** Distinct privileges for standard users and administrators.
* **Admin Dashboard:** A protected route allowing administrators to add new products to the MySQL database directly from the UI.
* **Dynamic Shopping Cart:** Global cart state managed via React Context, allowing real-time quantity updates and pricing calculations.
* **Secure Checkout System:** Authenticated checkout pipeline that processes cart data and securely logs orders to the database.
* **Order Tracking:** Personalized user dashboard to view past orders, total amounts, and generated tracking IDs.

## ⚙️ Local Setup & Installation Instructions

Follow these steps to run the project on your local machine.

### 1. Prerequisites
Ensure you have the following installed:
* [Node.js](https://nodejs.org/) (v16 or higher)
* [MySQL Server & MySQL Workbench](https://dev.mysql.com/downloads/)

### 2. Database Configuration
1. Open MySQL Workbench.
2. Import the provided database Schema.sql file (`ecommerce_retail_management.sql`) via the **Administration > Data Import/Restore** tab.
3. This will automatically create the schema, tables, and populate the initial product inventory.

### 3. Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend

2. Install the required dependencies:
    npm install

3. Create a .env file in the root of the backend folder and add your database credentials and a secure secret key:
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=your_mysql_password
    DB_NAME=ecommerce_retail_management
    JWT_SECRET=your_super_secret_key
    PORT=5000

4. Start the backend server:
    npm run dev
    # Server should start on http://localhost:5000

### 4. Frontend Setup
1. Open a second, separate terminal and navigate to the frontend directory:
    cd frontend

2. Install the required dependencies:
    npm install

3. Start the Vite development server:
    npm run dev
    # Application should be live at http://localhost:5173