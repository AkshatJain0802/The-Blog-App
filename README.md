# Fullstack Blog — MERN Stack

A fullstack blog application where users can create, edit, delete, and view blog posts with optional image thumbnails.

---

## Technologies Used

**Backend**
- **Node.js** — runs the server
- **Express.js** — handles API routes
- **MongoDB Atlas** — cloud database that stores posts
- **Mongoose** — connects Node.js to MongoDB and defines data structure
- **Multer** — handles image file uploads
- **Cloudinary** — cloud storage for images
- **CORS** — allows the React frontend to talk to the backend
- **dotenv** — keeps API keys and secrets safe

**Frontend**
- **React** — builds the UI using components
- **Vite** — runs the React app in development
- **Axios** — sends HTTP requests from React to the backend

---

## How It Works

1. The React app runs on `localhost:5173` and the Express server runs on `localhost:5000`
2. When the page loads, React fetches all posts from the backend using `useEffect`
3. Posts are displayed in a grid, newest first
4. When a user creates a post, React sends the data to Express using axios
5. If an image is attached, Multer uploads it to Cloudinary and saves the URL to MongoDB
6. When a user edits a post, the form pre-fills with existing data and sends a PUT request
7. When a user deletes a post, the image is removed from Cloudinary and the post is removed from MongoDB

---

## Components

### Backend

| File | What it does |
|------|-------------|
| `server.js` | Entry point — starts Express, connects middleware and routes |
| `db.js` | Connects to MongoDB Atlas |
| `cloudinary.js` | Configures Multer and Cloudinary for image uploads |
| `models/Post.js` | Defines the Post schema — title, content, imageUrl, createdAt |
| `routes/posts.js` | All API routes — GET, POST, PUT, DELETE |

### Frontend

| File | What it does |
|------|-------------|
| `main.jsx` | Entry point — mounts the React app |
| `App.jsx` | Main component — manages all state and renders everything |
| `PostCard` | Displays a single blog post with Edit and Delete buttons |
| `PostForm` | Form used for both creating and editing posts |
| `index.css` | All styles for the app |

---

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/posts | Get all posts |
| POST | /api/posts | Create a new post |
| GET | /api/posts/:id | Get a single post |
| PUT | /api/posts/:id | Edit a post |
| DELETE | /api/posts/:id | Delete a post and its image |

---

## Setup

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

Add a `.env` file in the backend folder:
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```
