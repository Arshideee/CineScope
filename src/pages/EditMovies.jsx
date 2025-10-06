import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import * as formik from "formik";
import { toast } from "react-toastify";
import * as yup from "yup";
import { Container } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { editMovie } from "../redux/movieSlice";
import { useNavigate, useParams } from "react-router-dom";

function EditMovies() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const dispatch = useDispatch();
  const user = useSelector((state) => state.users.data);
  const movies = useSelector((state) => state.movies.data);
  useEffect(() => {
    setMovie(movies.find((pr) => pr.id === Number(id)));
  }, []);

  const { Formik } = formik;

  const schema = yup.object().shape({
    imageLink: yup.string().required("Enter image link"),
    name: yup
      .string()
      .required()
      .min(3, "Movie name should contain minimum 3 characters"),
    language: yup.string().required("Enter movie language"),
    description: yup.string().required("Enter description"),
  });
  const handleEditMovie = (updatemovie) => {
    updatemovie.id = Number(id);
   
    if (movie.username !== user.username) {
      return toast.error("you cant edit this movie");
    }
    console.log("ugu", updatemovie);
    dispatch(editMovie(updatemovie));
    navigate("/");
    toast.success("Movie edited");
  };
  return (
    <div>
      {movie && (
        <div className="movie-bg">
          <Container className="form-bg p-4">
            <Formik
              validationSchema={schema}
              onSubmit={handleEditMovie}
              initialValues={{
                imageLink: movie.imageLink,
                name: movie.name,
                language: movie.language,
                description: movie.description,
                reviews: movie.reviews,
                username:movie.username,
              }}
            >
              {({ handleSubmit, handleChange, values, touched, errors }) => (
                <Form noValidate onSubmit={handleSubmit}>
                  <Row className="mb-3">
                    <Row>
                      <Form.Group
                        as={Col}
                        md="4"
                        controlId="validationFormik01"
                        className="position-relative mx-auto"
                      >
                        <Form.Label>imageLink </Form.Label>
                        <Form.Control
                          type="text"
                          name="imageLink"
                          value={values.imageLink}
                          onChange={handleChange}
                          isValid={touched.imageLink && !errors.imageLink}
                          isInvalid={!!errors.imageLink}
                        />
                        <Form.Control.Feedback tooltip>
                          Looks good!
                        </Form.Control.Feedback>
                        <Form.Control.Feedback type="invalid" tooltip>
                          {errors.imageLink}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Row>
                    <Row>
                      <Form.Group
                        as={Col}
                        md="4"
                        controlId="validationFormik02"
                        className="position-relative mx-auto"
                      >
                        <Form.Label>name</Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          value={values.name}
                          onChange={handleChange}
                          isValid={touched.name && !errors.name}
                          isInvalid={!!errors.name}
                        />

                        <Form.Control.Feedback>
                          Looks good!
                        </Form.Control.Feedback>
                        <Form.Control.Feedback type="invalid" tooltip>
                          {errors.name}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Row>
                    <Row>
                      <Form.Group
                        as={Col}
                        md="4"
                        controlId="validationFormik02"
                        className="position-relative mx-auto"
                      >
                        <Form.Label>language</Form.Label>
                        <Form.Control
                          type="text"
                          name="language"
                          value={values.language}
                          onChange={handleChange}
                          isValid={touched.language && !errors.language}
                          isInvalid={!!errors.language}
                        />

                        <Form.Control.Feedback>
                          Looks good!
                        </Form.Control.Feedback>
                        <Form.Control.Feedback type="invalid" tooltip>
                          {errors.language}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Row>
                    <Row>
                      <Form.Group
                        as={Col}
                        md="4"
                        controlId="validationFormik01"
                        className="position-relative mx-auto"
                      >
                        <Form.Label>description </Form.Label>
                        <Form.Control
                          type="text"
                          name="description"
                          value={values.description}
                          onChange={handleChange}
                          isValid={touched.description && !errors.description}
                          isInvalid={!!errors.description}
                        />
                        <Form.Control.Feedback tooltip>
                          Looks good!
                        </Form.Control.Feedback>
                        <Form.Control.Feedback type="invalid" tooltip>
                          {errors.description}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Row>
                  </Row>

                  <div className="d-flex justify-content-center">
                    <Button className="text-center" type="submit">
                      edit Movie
                    </Button>
                  </div>
                </Form>
              )}
            </Formik>
          </Container>
        </div>
      )}
    </div>
  );
}

export default EditMovies;
