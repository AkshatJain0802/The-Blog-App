import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/posts";

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });

function PostCard({ post, onDelete }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm("Delete this post?")) return;
    setDeleting(true);
    await onDelete(post._id);
    setDeleting(false);
  };

  return (
    <div className="post-card">
      {post.imageUrl ? (
        <img src={post.imageUrl} alt={post.title} className="post-card-image" />
      ) : (
        <div className="post-card-image-placeholder">✍️</div>
      )}
      <div className="post-card-body">
        <p className="post-date">{formatDate(post.createdAt)}</p>
        <h2 className="post-card-title">{post.title}</h2>
        <p className="post-card-content">{post.content}</p>
      </div>
      <div className="post-card-footer">
        <button className="btn-delete" onClick={handleDelete} disabled={deleting}>
          {deleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  );
}

function CreatePostForm({ onCreated, onClose }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError("Title and content are required.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      if (image) formData.append("image", image);

      const res = await axios.post(API, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      onCreated(res.data.post);
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to create post. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-wrapper">
      <h2 className="form-title">New Post</h2>

      {error && <div className="error-bar">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            placeholder="Enter post title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Content</label>
          <textarea
            placeholder="Write your post content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Thumbnail Image (optional)</label>
          <div className="image-upload-area">
            <input type="file" accept="image/*" onChange={handleImageChange} />
            <div className="upload-icon">📷</div>
            <p>Click to upload an image</p>
            {image && <p className="file-name">✅ {image.name}</p>}
            {preview && <img src={preview} alt="Preview" className="preview-img" />}
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn-new cancel" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? "Publishing..." : "Publish Post"}
          </button>
        </div>
      </form>
    </div>
  );
}


export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(API);
      setPosts(res.data.posts);
    } catch (err) {
      setError("⚠️ Could not connect to the server. Make sure your backend is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreated = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      setPosts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      alert("Failed to delete post. Please try again.");
    }
  };

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-inner">
            <div className="logo">The<span>Blog</span></div>
            <button
              className={`btn-new ${showForm ? "cancel" : ""}`}
              onClick={() => setShowForm((v) => !v)}
            >
              {showForm ? "✕ Cancel" : "+ New Post"}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container">

        {/* Create Form */}
        {showForm && (
          <CreatePostForm
            onCreated={handleCreated}
            onClose={() => setShowForm(false)}
          />
        )}

        {/* Error State */}
        {error && <div className="error-bar">{error}</div>}

        {/* Loading State */}
        {loading && (
          <div className="status-bar">
            <div className="spinner"></div>
            Loading posts...
          </div>
        )}

        {/* Posts */}
        {!loading && !error && (
          <>
            <div className="section-header">
              <h1 className="section-title">Latest Stories</h1>
              <span className="section-count">{posts.length} post{posts.length !== 1 ? "s" : ""}</span>
            </div>

            {posts.length === 0 ? (
              <div className="status-bar">
                No posts yet. Click <strong>+ New Post</strong> to write your first one!
              </div>
            ) : (
              <div className="posts-grid">
                {posts.map((post) => (
                  <PostCard key={post._id} post={post} onDelete={handleDelete} />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </>
  );
}
