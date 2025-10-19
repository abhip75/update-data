import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdatePost = () => {
  const [posts, setPosts] = useState([]);
  const [formData, setFormData] = useState({ title: "", body: "", userId: "" });
  const [selectedPost, setSelectedPost] = useState(null);

  // ✅ Fetch posts only once
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        setPosts(response.data);
      })
      .catch((error) => {
        console.log("Error fetching the data", error);
      });
  }, []);

  // ✅ When clicking "Edit", fill modal form
  const handleEdit = (post) => {
    setSelectedPost(post);
    setFormData({
      title: post.title,
      body: post.body,
      userId: post.userId || "",
    });
  };

  // ✅ Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Update post via API
  const handlePostUpdate = async () => {
    if (!selectedPost) return;

    try {
      const payload = {
        title: formData.title,
        body: formData.body,
        userId: Number(formData.userId) || selectedPost.userId,
      };

      const response = await axios.put(
        `https://jsonplaceholder.typicode.com/posts/${selectedPost.id}`,
        payload
      );

      // Update local state (UI)
      setPosts((prev) =>
        prev.map((p) => (p.id === selectedPost.id ? response.data : p))
      );

      alert("✅ Post updated successfully!");
      setSelectedPost(null);
      setFormData({ title: "", body: "", userId: "" });
    } catch (error) {
      console.log("Error updating the post data", error);
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Posts Table</h3>
      <table className="table table-striped">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Title</th>
            <th scope="col">Body</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {posts.slice(0, 10).map((post) => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>
                <button
                  className="btn btn-success"
                  onClick={() => handleEdit(post)}
                  data-bs-toggle="modal"
                  data-bs-target="#editModal"
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ Bootstrap Modal */}
      <div
        className="modal fade"
        id="editModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                Edit Post
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={() => setSelectedPost(null)}
              ></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Title"
                  className="form-control"
                />
              </div>
              <div className="mb-3">
                <input
                  type="text"
                  name="body"
                  value={formData.body}
                  onChange={handleChange}
                  placeholder="Body"
                  className="form-control"
                />
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
                onClick={() => setSelectedPost(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="btn btn-primary"
                data-bs-dismiss="modal"
                onClick={handlePostUpdate}
              >
                Save changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdatePost;
