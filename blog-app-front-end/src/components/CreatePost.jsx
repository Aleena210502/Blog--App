import React, { useState } from 'react';
import axios from 'axios';
import NavBar from './NavBar';
import './Auth.css'; // Reuse the same styles for consistency

const CreatePost = () => {
  const token = sessionStorage.getItem("token");
  const [Message, setMessage] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = () => {
    if (!Message) { alert("Write something!"); return; }
    const formData = new FormData();
    formData.append("Message", Message);
    if (image) formData.append("image", image);

    axios.post("http://localhost:3030/create", formData, {
      headers: { token, "Content-Type": "multipart/form-data" }
    })
      .then(res => { 
        alert(res.data.status); 
        setMessage(""); 
        setImage(null); 
      })
      .catch(err => { 
        console.log(err); 
        alert("Failed to post"); 
      });
  }

  return (
    <div className="auth-page">
      <NavBar loggedIn={true} />
      <div className="auth-container d-flex justify-content-center align-items-start pt-5">
        <div className="auth-card p-4" style={{ width: "600px" }}>
          <h3 className="text-center mb-4">Create a Post</h3>
          <textarea 
            className="form-control mb-3" 
            placeholder="What's on your mind?" 
            value={Message} 
            onChange={e => setMessage(e.target.value)} 
            style={{ minHeight: "120px", background: "rgba(255,255,255,0.25)", color: "#000" }}
          />
          <input 
            type="file" 
            className="form-control mb-3" 
            onChange={e => setImage(e.target.files[0])} 
          />
          <button className="btn btn-primary w-100" onClick={handleSubmit}>Post</button>
        </div>
      </div>
    </div>
  )
}

export default CreatePost;
