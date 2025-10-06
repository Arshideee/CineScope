import React from "react";
import { Card, Col, Container, Row, Badge } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "./Home.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Home() {
  const movies = useSelector((state) => state.movies.data);

  return (
    <div className="home-wrapper">
      <Header />
      <Container className="py-5">
        <div className="text-center mb-5">
          <h1 className="page-title">Featured Movies</h1>
          <p className="page-subtitle">Discover and review your favorite films</p>
        </div>
        
        <Row className="g-4">
          {movies && movies.length > 0 ? (
            movies.map((movie, i) => (
              <Col xs={12} sm={6} md={6} lg={4} xl={3} key={i}>
                <Card className="movie-card h-100">
                  <div className="movie-image-wrapper w-100">
                    <Card.Img 
                      className="movie-image " 
                      variant="top" 
                      src={movie.imageLink} 
                      alt={movie.name}
                    />
                    <div className="movie-overlay">
                      <div className="overlay-content">
                        <i className="fas fa-play-circle play-icon"></i>
                      </div>
                    </div>
                  </div>

                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="movie-title">
                      {movie.name}
                    </Card.Title>
                    
                    <Badge bg="secondary" className="language-badge mb-2 align-self-start">
                      {movie.language}
                    </Badge>
                    
                    {/* <Card.Text className="movie-description flex-grow-1">
                      {movie.description}
                    </Card.Text> */}
                    
                    <Link className="review-button" to={`/movie/${movie.id}`}>
                      <span>Add Review</span>
                      <i className="fas fa-arrow-right ms-2"></i>
                    </Link>
                  </Card.Body>
                </Card>
              </Col>
            ))
          ) : (
            <Col xs={12}>
              <div className="no-movies-message">
                <i className="fas fa-film mb-3"></i>
                <h3>No Movies Available</h3>
                <p>Check back later for new releases!</p>
              </div>
            </Col>
          )}
        </Row>
      </Container>
        <Footer />
    </div>
  );
}

export default Home;