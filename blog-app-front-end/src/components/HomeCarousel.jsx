import React from 'react';
import NavBar from './NavBar';
import './HomeCarousel.css'; // We'll create this CSS file

const HomeCarousel = () => {
  return (
    <div>
      <NavBar loggedIn={false} />
      <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2"></button>
        </div>
        <div className="carousel-inner">

          <div className="carousel-item active">
            <img 
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80" 
              className="d-block w-100 carousel-img" 
              alt="Welcome to BlogApp" 
            />
            <div className="carousel-overlay">
              <h2 className="carousel-title">Welcome to ThoughtHub</h2>
              <p className="carousel-text">Share your stories, thoughts, and ideas with the world.</p>
            </div>
          </div>

          <div className="carousel-item">
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80" 
              className="d-block w-100 carousel-img" 
              alt="Share Your Thoughts" 
            />
            <div className="carousel-overlay">
              <h2 className="carousel-title">Express Yourself</h2>
              <p className="carousel-text">Your words have the power to inspire, connect, and transform.</p>
            </div>
          </div>

          <div className="carousel-item">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80" 
              className="d-block w-100 carousel-img" 
              alt="Connect With People" 
            />
            <div className="carousel-overlay">
              <h2 className="carousel-title">Connect With Others</h2>
              <p className="carousel-text">Meet like-minded people and discover a world of ideas.</p>
            </div>
          </div>

        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
  )
}

export default HomeCarousel;
