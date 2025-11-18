import React from 'react';
import { useNavigate } from 'react-router-dom';

const NavBar = ({ loggedIn }) => {
  const navigate = useNavigate();

  const Logout = () => {
    sessionStorage.clear();
    navigate("/signin");
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <a className="navbar-brand" href="/">ThoughtHub</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {!loggedIn && <>
              <li className="nav-item"><button className="btn btn-outline-light me-2" onClick={() => navigate("/signin")}>Sign In</button></li>
              <li className="nav-item"><button className="btn btn-outline-light" onClick={() => navigate("/signup")}>Sign Up</button></li>
            </>}
            {loggedIn && <>
              <li className="nav-item"><button className="btn btn-outline-light me-2" onClick={() => navigate("/create")}>Create Post</button></li>
              <li className="nav-item"><button className="btn btn-outline-light me-2" onClick={() => navigate("/viewall")}>View All</button></li>
              <li className="nav-item"><button className="btn btn-outline-light me-2" onClick={() => navigate("/viewmypost")}>My Posts</button></li>
              <li className="nav-item"><button className="btn btn-danger" onClick={Logout}>Logout</button></li>
            </>}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
