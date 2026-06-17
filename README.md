# 🛒 Namita Store - MERN E-Commerce App

A modern, full-stack e-commerce web application built using the MongoDB, Express.js, React, and Node.js (MERN) stack. It features a clean, responsive product catalog layout, search filters, user authentication, and a complete checkout workflow.

---

## 🚀 Features

* **Elegant Product Grid:** Clean UI displaying product cards with titles, prices, high-quality images, and instant action items.
* **Search & Filter:** Global search bar to dynamically find products along with category-based filtering.
* **User Authentication:** Secure signup and login functionality for personalized user experiences.
* **Shopping Cart:** Seamlessly add items to your cart directly from the storefront dashboard.
* **Responsive Layout:** Optimized to look great across mobile devices, tablets, and desktop displays.

---

## 🛠️ Tech Stack

**Client:** React (Vite), Tailwind CSS, Axios  
**Server:** Node.js, Express.js  
**Database:** MongoDB (using Mongoose ODM)  
**Authentication:** JWT (JSON Web Tokens) & bcrypt  

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your local machine:
* [Node.js](https://nodejs.org/) (v16.x or higher)
* [MongoDB](https://www.mongodb.com/) (Local instance or a MongoDB Atlas cloud account)
* A package manager like `npm` or `yarn`

---

## ⚙️ Getting Started

Follow these steps to get your project up and running. 

### 🛠️ Installation & Setup

```bash
# 1. Clone the repository and enter the project folder
git clone [https://github.com/Namitakumari1/Ecommerce-Website.git](https://github.com/Namitakumari1/Ecommerce-Website.git)
cd Ecommerce-Website

# 2. Setup the Backend
cd backend
npm install

# [CRITICAL STEP] Stop here and create a file named .env inside the 'backend' folder:
# Add these lines into your backend .env file:
# PORT=3300
# MONGO_URI=your_mongodb_connection_string
# JWT_SECRET=your_jwt_secret_key

# Start the backend server
npm run dev

# 3. Setup the Frontend (Run this in a NEW terminal window inside the main 'Ecommerce-Website' root folder)
cd frontend
npm install

# [CRITICAL STEP] Stop here and create a file named .env inside the 'frontend' folder:
# Add this line into your frontend .env file:
# VITE_API_URL=http://localhost:3300/api

# Start the frontend dev server
npm run dev
```
Once both servers are running, open http://localhost:5175 in your browser to view Namita Store.
---
