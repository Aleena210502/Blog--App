# 🌟 ThoughtHub – MERN Stack Blog Application

A full-stack blog publishing platform built using the **MERN Stack** during an **8-Day MERN Bootcamp at FISAT**.
Users can create, upload, edit, and delete blog posts with images. The application includes secure login, image upload support, and a clean responsive UI.

---

## 🚀 Tech Stack

### **Frontend**

* React.js
* Axios
* Bootstrap

### **Backend**

* Node.js
* Express.js
* MongoDB
* Mongoose
* Multer (Image Upload)
* JWT Authentication

### **Database**

* MongoDB Atlas (Cloud Database)

---

## 🔥 Features

### 🧑‍💻 User Module

* User Registration (Name, Email, Phone, Password)
* User Login (JWT Authentication)
* Protected Routes & Token Storage

### 📝 Blog Module

* Create a new blog post
* Upload blog image (File Upload)
* View all blogs
* View single blog by ID
* Edit and update blog content
* Delete own blogs
* Show author details

### 🎨 UI/UX

* Responsive UI using Bootstrap
* Blog cards layout
* Image preview & display
* Clean, modern blog view page

### 📦 Backend API

REST API Routes:

```
POST   /api/users/register
POST   /api/users/login

POST   /api/blogs/       (Create)
GET    /api/blogs/       (All blogs)
GET    /api/blogs/:id    (Single blog)
PUT    /api/blogs/:id    (Update)
DELETE /api/blogs/:id    (Delete)
```

---

## 📂 Folder Structure

```
ThoughtHub/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── uploads/   (Images stored here)
│   ├── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── App.js
    │   ├── index.js
    └── public/
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/thought-hub.git
cd thought-hub
```

---

## 📌 Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
```

Start backend:

```bash
npm start
```

---

## 📌 Frontend Setup

```bash
cd frontend
npm install
npm start
```

The app runs at:
👉 **Frontend:** [http://localhost:3000](http://localhost:3000)
👉 **Backend:** [http://localhost:5000](http://localhost:5000)

---

## 🖼️ Image Upload Path

Images uploaded using Multer are stored in:

```
/backend/uploads/
```

They are served publicly through Express:

```
http://localhost:5000/uploads/<image-name>
```

---

## 🎯 What I Learned

* MERN Stack architecture
* JWT Authentication
* Multer file handling
* REST API development
* CRUD operations
* Handling forms & file uploads in React
* Connecting frontend & backend with Axios

---

## 📽️ Demo Video

📌 *I have recorded a working demo video of this application and uploaded it on LinkedIn showcasing the full workflow.*

---

## ✨ Author

**Aleena Joshy**
MCA Student, FISAT College
Full-Stack Developer (MERN)

