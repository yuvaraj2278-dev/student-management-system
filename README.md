# Student Management System

A Full Stack Student Management System built using React, Node.js, Express.js, and MongoDB. This application provides REST API endpoints to manage student records, including creating, viewing, updating, and deleting student details with profile image upload functionality.

## 🚀 Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API
- Cloudinary (Image Storage)

### Tools
- Visual Studio Code
- Postman
- Git & GitHub

## 📁 Project Structure

```text
newFSD/
│
├── student_api/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── student_frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

## ✨ Features

- Create new student records.
- View all registered students.
- View individual student details.
- Update student information.
- Partially update student details.
- Delete student records.
- Upload student profile images.
- Store profile images using Cloudinary.
- MongoDB database integration.
- RESTful API architecture.
- Request validation and error handling.

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd newFSD
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd student_api
```

Install dependencies:

```bash
npm install
```

Configure environment variables by creating a `.env` file.

Example:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:3000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd student_frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🔗 API Endpoints

Base URL:

```text
http://localhost:3000/api/students
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| POST | `/api/students` | Create a student |
| PUT | `/api/students/:id` | Update student |
| PATCH | `/api/students/:id` | Partially update student |
| DELETE | `/api/students/:id` | Delete student |

### Student Data Fields

| Field | Type | Description |
|---|---|---|
| name | String | Student name |
| course | String | Student course |
| year | Number | Academic year |
| profile_image | String | Profile image URL |
| image_public_id | String | Cloudinary image identifier |

## 🧪 API Testing

The backend REST API can be tested using Postman.

Supported operations:
- GET – Retrieve student records.
- POST – Create student records.
- PUT – Replace/update student information.
- PATCH – Partially update student information.
- DELETE – Remove student records.

For image uploads, use `multipart/form-data` with the field name `profileImage`.

## 🔒 Security

- Environment variables are excluded from Git using `.gitignore`.
- API requests use CORS configuration.
- Helmet middleware provides HTTP security headers.
- Request validation and error-handling middleware are implemented.

## 👨‍💻 Developer

**Yuvaraj C**

B.E. Computer Science and Engineering (AI & ML)

Sri Eshwar College of Engineering

## 📄 License

This project is developed for educational and learning purposes.
