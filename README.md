# 🎒 FoundIt — Smart Campus Lost & Found Portal

A full-stack MERN web application designed to help college students report lost belongings, discover found items, and reconnect items with their owners through a centralized campus platform.



🌐 **Live Demo:** [https://1-found-it.vercel.app](https://1-found-it.vercel.app)\
⚙️ **Backend API:** [https://foundit-backend-dmqk.onrender.com](https://foundit-backend-dmqk.onrender.com)\
📦 **GitHub Repository:** [https://github.com/arpittayal01/1.-FoundIt](https://github.com/arpittayal01/1.-FoundIt)

---

## ✨ Features

### Core Functionality

- 🔍 Browse and search reported lost and found items.
- 📋 Report lost or found belongings.
- 🖼️ Upload item images using Cloudinary.
- 🙋 Submit claims for found items.
- ✅ Item owners can approve or reject claims.
- 📌 Track item and claim status.

### User Features

- 🔐 User registration and login.
- 👤 Personal dashboard.
- 🗂️ Manage posted items.
- 📬 Track submitted claims.
- 🔎 Filter items by type and category.
- 📊 View platform statistics.

### Security

- JWT-based authentication.
- Protected routes.
- Password hashing.
- API rate limiting.
- NoSQL injection protection.
- Ownership verification.

### User Experience

- 📱 Responsive design for desktop, tablet, and mobile.
- 🎨 Modern interface with dark and light themes.
- 🔔 Toast notifications.
- 🖼️ Item image preview.

---

## 🛠️ Technology Stack

| Layer          | Technologies              |
| -------------- | ------------------------- |
| Frontend       | React, Vite, Tailwind CSS |
| Backend        | Node.js, Express.js       |
| Database       | MongoDB Atlas, Mongoose   |
| Authentication | JWT, bcryptjs             |
| API Requests   | Axios                     |
| Image Storage  | Cloudinary                |
| Deployment     | Vercel, Render            |

---

## 📁 Project Structure
```
FoundIt/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── services/
│           └── api.js
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
│
├── .gitignore
└── README.md
```

---

## ⚙️ Run Locally

### Prerequisites

- Node.js
- MongoDB Atlas account
- Cloudinary account

### 1. Clone the repository
```
git clone https://github.com/arpittayal01/1.-FoundIt.git
cd 1.-FoundIt
```

### 2. Backend Setup
```
cd server
npm install
```

Create a `.env` file inside the server folder:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend:
```
node server.js
```

Backend runs at `http://localhost:5000`.

### 3. Frontend Setup

Open another terminal:
```
cd client
npm install
```

Create a `.env` file inside the client folder:
```
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:
```
npm run dev
```

Frontend runs at `http://localhost:5173`.

---

## 🚀 Deployment

| Component     | Platform      |
| ------------- | ------------- |
| Frontend      | Vercel        |
| Backend       | Render        |
| Database      | MongoDB Atlas |
| Image Storage | Cloudinary    |

The frontend uses `VITE_API_URL` to communicate with the backend API.



The backend uses `CLIENT_URL` to allow requests from the deployed frontend.

---

## 🔌 Main API Routes

| Method | Endpoint              | Purpose                   |
| ------ | --------------------- | ------------------------- |
| POST   | `/api/auth/register`  | Register a user           |
| POST   | `/api/auth/login`     | User login                |
| GET    | `/api/items`          | Fetch items               |
| GET    | `/api/items/stats`    | Fetch platform statistics |
| POST   | `/api/items`          | Report an item            |
| GET    | `/api/items/my`       | Fetch user's posts        |
| POST   | `/api/claims/:itemId` | Submit a claim            |
| GET    | `/api/claims/my/all`  | Fetch user's claims       |

---

## 🎯 Project Objective

The main objective of FoundIt is to simplify the lost and found process within college campuses.



Instead of relying on notice boards or word of mouth, students can use one centralized platform to report belongings, search listings, and claim items.

---

## 👨‍💻 Author

**Arpit Tayal**



Project: FoundIt — Smart Campus Lost & Found Portal



**Designed & Customized by Arpit Tayal**

---

*Built using the MERN stack to solve a practical campus problem through a modern web application.*