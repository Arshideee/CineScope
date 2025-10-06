import React from "react";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import * as formik from "formik";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { addMovie, getAllMovies } from "../redux/movieSlice";
import "./Movie.css";
import { Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Header from "../components/Header";
import Footer from "../components/Footer";

function Movie() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { Formik } = formik;
  const user = useSelector((state) => state.users.data);
  
  const schema = yup.object().shape({
    imageLink: yup.string().required("Enter image link"),
    name: yup
      .string()
      .required()
      .min(3, "Movie name should contain minimum 3 characters"),
    language: yup.string().required("Enter movie language"),
    description: yup.string().required("Enter description"),
  });

  const submitMovies = (data) => {
    dispatch(addMovie(data));
    navigate("/");
    toast.success("Movie Added Successfully! 🎬");
  };

  return (
   <div>
    <Header />
     <div className="movie-bg">
      
      <Container className="form-bg p-5">
        <h1 className="form-title">Add New Movie</h1>
        <p className="form-subtitle">Fill in the details to add a movie to your collection</p>
        
        <Formik
          validationSchema={schema}
          onSubmit={submitMovies}
          initialValues={{
            imageLink: "",
            name: "",
            language: "",
            description: "",
            username: user.username,
          }}
        >
          {({ handleSubmit, handleChange, values, touched, errors }) => (
            <Form noValidate onSubmit={handleSubmit}>
              <Form.Group className="movie-form-group">
                <Form.Label className="movie-form-label">🎬 Movie Poster URL</Form.Label>
                <Form.Control
                  type="text"
                  name="imageLink"
                  placeholder="https://example.com/poster.jpg"
                  value={values.imageLink}
                  onChange={handleChange}
                  isValid={touched.imageLink && !errors.imageLink}
                  isInvalid={!!errors.imageLink}
                  className="movie-form-control"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.imageLink}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="movie-form-group">
                <Form.Label className="movie-form-label">🎥 Movie Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Enter movie title"
                  value={values.name}
                  onChange={handleChange}
                  isValid={touched.name && !errors.name}
                  isInvalid={!!errors.name}
                  className="movie-form-control"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.name}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="movie-form-group">
                <Form.Label className="movie-form-label">🌐 Language</Form.Label>
                <Form.Control
                  type="text"
                  name="language"
                  placeholder="e.g., English, Hindi, Spanish"
                  value={values.language}
                  onChange={handleChange}
                  isValid={touched.language && !errors.language}
                  isInvalid={!!errors.language}
                  className="movie-form-control"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.language}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="movie-form-group">
                <Form.Label className="movie-form-label">📝 Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  name="description"
                  placeholder="Enter movie description..."
                  value={values.description}
                  onChange={handleChange}
                  isValid={touched.description && !errors.description}
                  isInvalid={!!errors.description}
                  className="movie-form-control"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.description}
                </Form.Control.Feedback>
              </Form.Group>

              <div className="d-flex justify-content-center">
                <Button className="movie-submit-btn" type="submit">
                  Add Movie
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Container>
    </div>
       <Footer />
   </div>
  );
}

export default Movie;