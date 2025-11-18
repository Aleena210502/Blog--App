import React, { useEffect, useState } from 'react';
import axios from 'axios';
import NavBar from './NavBar';
import './Posts.css';

const ViewMyPost = () => {
  const token = sessionStorage.getItem("token");
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState({});

  const fetchPosts = () => {
    axios.post("http://localhost:3030/viewmypost", {}, { headers: { token } })
      .then(res => setPosts(res.data));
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
      .then(() => { setComments({...comments, [id]:""}); fetchPosts(); });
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
                  <p className="card-text"><small>Posted on {new Date(post.postedDate).toLocaleString()}</small></p>
                  <p>Likes: {post.likes?.length || 0}</p>
                  <div className="mb-2">
                    <button className="btn btn-like me-2" onClick={() => likePost(post._id)}>👍 Like</button>
                    <button className="btn btn-delete me-2" onClick={() => deletePost(post._id)}>Delete</button>
                  </div>
                  <div>
                    <input className="comment-input" placeholder="Add a comment..." value={comments[post._id] || ""} onChange={e => setComments({...comments, [post._id]: e.target.value})} />
                    <button className="btn btn-comment mb-2" onClick={() => addComment(post._id)}>Comment</button>
                    <ul className="comments-list">
                      {post.comments?.map(c => (
                        <li key={c._id}><b>{c.userId?.name}:</b> {c.comment}</li>
                      ))}
                    </ul>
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

export default ViewMyPost;
