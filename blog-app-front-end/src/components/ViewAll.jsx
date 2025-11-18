import React, { useEffect, useState } from 'react';
import axios from 'axios';
import NavBar from './NavBar';
import './Posts.css';

const ViewAll = () => {
  const token = sessionStorage.getItem("token");
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState({});
  const [showComments, setShowComments] = useState({}); // Track which post's comments are open

  const fetchPosts = () => {
    axios.post("http://localhost:3030/viewall", {}, { headers: { token } })
      .then(res => setPosts(res.data))
      .catch(err => console.log(err));
  }

  const deletePost = (id) => {
    axios.delete(`http://localhost:3030/deletepost/${id}`, { headers: { token } })
      .then(res => { alert(res.data.status); fetchPosts(); });
  }

  const likePost = (id) => {
    axios.post(`http://localhost:3030/like/${id}`, {}, { headers: { token } })
      .then(() => fetchPosts());
  }

  const addComment = (id) => {
    if (!comments[id]) return;
    axios.post(`http://localhost:3030/comment/${id}`, { comment: comments[id] }, { headers: { token } })
      .then(() => { 
        setComments({...comments, [id]: ""}); 
        fetchPosts(); 
      });
  }

  const toggleComments = (id) => {
    setShowComments({...showComments, [id]: !showComments[id]});
  }

  useEffect(() => { fetchPosts(); }, []);

  return (
    <div>
      <NavBar loggedIn={true} />
      <div className="posts-container">
        {posts.map((post, index) => (
          <div key={post._id} className="card post-card mb-4 shadow">
            <div className={`row g-0 ${index % 2 === 0 ? '' : 'flex-row-reverse'}`}>
              {post.image && (
                <div className="col-md-5">
                  <img src={`http://localhost:3030/uploads/${post.image}`} className="img-fluid rounded-start" alt="" />
                </div>
              )}
              <div className="col-md-7 d-flex flex-column justify-content-center">
                <div className="card-body">
                  <h5 className="card-title">{post.Message}</h5>
                  <p className="card-text"><small>By {post.userId?.name} on {new Date(post.postedDate).toLocaleString()}</small></p>
                  <p>Likes: {post.likes?.length || 0}</p>
                  <div className="mb-2">
                    <button className="btn btn-like me-2" onClick={() => likePost(post._id)}>👍 Like</button>
                    <button className="btn btn-delete me-2" onClick={() => deletePost(post._id)}>Delete</button>
                  </div>

                  {/* Comment Section */}
                  <div>
                    <button 
                      className="btn btn-comment mb-2" 
                      onClick={() => toggleComments(post._id)}
                    >
                      {showComments[post._id] ? "Hide Comments" : `View Comments (${post.comments?.length || 0})`}
                    </button>

                    {showComments[post._id] && (
                      <div className="comment-section">
                        <input 
                          className="comment-input mb-1" 
                          placeholder="Add a comment..." 
                          value={comments[post._id] || ""} 
                          onChange={e => setComments({...comments, [post._id]: e.target.value})} 
                        />
                        <button className="btn btn-add-comment mb-2" onClick={() => addComment(post._id)}>Add Comment</button>
                        <ul className="comments-list">
                          {post.comments?.map(c => (
                            <li key={c._id}><b>{c.userId?.name}:</b> {c.comment}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ViewAll;
