# 🏡 Wanderlust - Vacation Rental Platform

## 📖 Project Overview

**Wanderlust** is a full-stack vacation rental platform inspired by Airbnb, built using **Node.js**, **Express.js**, **MongoDB**, and **EJS**. The application allows users to explore vacation listings, create and manage their own properties, upload images, and share reviews with other travelers through a secure and responsive web application.

The backend follows the **MVC (Model-View-Controller)** architecture to ensure clean code organization, scalability, and maintainability. The project demonstrates industry-standard full-stack development concepts including authentication, authorization, CRUD operations, cloud image storage, server-side validation, interactive maps, and database integration.

---

# ✨ Project Highlights

* ✅ Full-Stack Web Application
* ✅ MVC (Model-View-Controller) Backend Architecture
* ✅ User Authentication & Authorization
* ✅ Passport.js Authentication
* ✅ Express Session Management
* ✅ MongoDB Atlas Database Integration
* ✅ RESTful Routing
* ✅ Cloudinary Image Storage
* ✅ Mapbox Integration
* ✅ Server-Side Validation using Joi
* ✅ Responsive User Interface
* ✅ Complete CRUD Functionality

---

# 🚀 Features

## 🔐 User Authentication

* User Registration
* User Login
* User Logout
* Secure Password Hashing
* Session-Based Authentication
* Protected Routes
* Authorization Middleware

---

## 🏡 Property Listings

* Create New Listings
* View All Listings
* View Listing Details
* Edit Listings
* Delete Listings
* Upload Listing Images
* Display Property Location on Map

---

## ⭐ Reviews

* Add Reviews
* Delete Reviews
* Rating System
* User-Specific Reviews

---

## 👤 User Experience

* Responsive Design
* Interactive UI
* Flash Messages
* Error Handling
* Image Preview
* Mobile-Friendly Layout

---

## 🗄️ Database Integration

* MongoDB Atlas Cloud Database
* Users Collection
* Listings Collection
* Reviews Collection
* Secure Data Storage

---

# 🛠️ Tech Stack

## 💻 Frontend

* HTML5
* CSS3
* Bootstrap
* JavaScript
* EJS

---

## ⚙️ Backend

* Node.js
* Express.js

---

## 🗃️ Database

* MongoDB Atlas
* Mongoose

---

## 🔑 Authentication

* Passport.js
* Express Session
* bcrypt

---

## ☁️ Cloud Services

* Cloudinary (Image Uploads)
* Mapbox (Location Maps)

---

## ✅ Validation

* Joi

---

# 🏗️ Project Architecture

```text
Wanderlust
│
├── public
│   ├── css
│   ├── js
│   ├── images
│   └── assets
│
├── views
│   ├── listings
│   ├── reviews
│   ├── users
│   ├── layouts
│   └── partials
│
├── controllers
├── models
├── routes
├── middleware
├── utils
├── schema.js
├── app.js
└── cloudConfig.js
```

---

# ⚙️ Installation Guide

## 📋 Prerequisites

* Node.js
* npm
* MongoDB Atlas Account
* Cloudinary Account
* Mapbox Account
* Git

---

## 📥 Clone Repository

```bash
git clone https://github.com/your-username/Wanderlust.git

cd wanderlust
```

---

## 📦 Install Dependencies

```bash
npm install
```

---

# 🔐 Environment Variables

Create a `.env` file in the project root.

```env
PORT=3000

MONGO_URI=your_mongodb_connection_string

SECRET=your_session_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

MAP_TOKEN=your_mapbox_access_token
```

---

# ▶️ Run the Application

```bash
npm start
```

Application runs on:

```text
http://localhost:3000
```

---

# 🔌 Routes Overview

## 🔐 Authentication

| Method | Route     | Description       |
| ------ | --------- | ----------------- |
| GET    | `/signup` | Registration Page |
| POST   | `/signup` | Register User     |
| GET    | `/login`  | Login Page        |
| POST   | `/login`  | Login User        |
| GET    | `/logout` | Logout User       |

---

## 🏡 Listings

| Method | Route                | Description         |
| ------ | -------------------- | ------------------- |
| GET    | `/listings`          | View All Listings   |
| GET    | `/listings/new`      | Create Listing Page |
| POST   | `/listings`          | Create Listing      |
| GET    | `/listings/:id`      | View Listing        |
| GET    | `/listings/:id/edit` | Edit Listing        |
| PUT    | `/listings/:id`      | Update Listing      |
| DELETE | `/listings/:id`      | Delete Listing      |

---

## ⭐ Reviews

| Method | Route                             | Description   |
| ------ | --------------------------------- | ------------- |
| POST   | `/listings/:id/reviews`           | Add Review    |
| DELETE | `/listings/:id/reviews/:reviewId` | Delete Review |

---

# 📚 Learning Outcomes

This project helped in understanding:

* Full-Stack Web Development
* MVC Architecture
* RESTful Routing
* MongoDB Database Integration
* Passport.js Authentication
* Authorization & Session Management
* CRUD Operations
* Cloudinary Image Uploads
* Mapbox API Integration
* Server-Side Validation with Joi
* Error Handling
* Git & GitHub Workflow

---

# 🚀 Future Enhancements

* ❤️ Wishlist Feature
* 🔍 Advanced Search & Filters
* 📅 Booking System
* 💳 Online Payment Integration
* 📧 Email Verification
* 🔔 Notifications
* 🌙 Dark Mode
* 💬 User Messaging
* 📱 Progressive Web App (PWA)
* 🌍 Multi-Language Support

---

# 👨‍💻 Author

**Manchukonda Sidhardha**

GitHub: https://github.com/sidhardh55

---

# 📄 License

This project is developed for educational, learning, and portfolio purposes.

© 2026 Manchukonda Sidhardha
