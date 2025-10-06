import React from "react";
import "./SignUp.css";

import { Button, Col, Container, Form, Row } from "react-bootstrap";
import * as formik from "formik";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { addLogin, getUser } from "../redux/loginSlice";
import { toast } from "react-toastify";
import { Link, Navigate, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { Formik } = formik;
  const users = JSON.parse(localStorage.getItem("signedUPUser")) || [];

  const schema = yup.object().shape({
    username: yup.string().required("Enter your username"),
    password: yup.string().required("Enter your password"),
  });

  const submitUserLogin = (data) => {
    const user = users.find(
      (u) =>
        u.username === data.username &&
        u.password === data.password &&
        u.isActive === true
    );

    if (!user) {
      toast.error("Invalid credentials");
      return navigate("/signup");
    }

    dispatch(addLogin(user));
    navigate("/");
    toast.success("Logged in successfully!");
  };

  const { isAuthenticate } = useSelector((state) => state.users);
  if (isAuthenticate) return <Navigate to="/" />;

  return (
    <div className="signup-page">
      <div className="signup-split-container">
        {/* Left Side - Visual */}
        <div className="signup-visual-side">
          <div className="visual-content">
            <div className="visual-text">
              <h1 className="visual-title">Welcome Back to CineScope</h1>
              <p className="visual-description">
                Log in to continue discovering, reviewing, and sharing movies
                with our vibrant community.
              </p>
              <div className="visual-features">
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <span>Access Your Reviews</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <span>Track Favorite Movies</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <span>Join Community Discussions</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="signup-form-side">
          <div className="form-content">
            <div className="form-header">
              <h2 className="form-title">Log In</h2>
              <p className="form-subtitle">Enter your credentials to continue</p>
            </div>

            <Formik
              validationSchema={schema}
              onSubmit={submitUserLogin}
              initialValues={{
                username: "",
                password: "",
              }}
            >
              {({ handleSubmit, handleChange, values, touched, errors }) => (
                <Form noValidate onSubmit={handleSubmit} className="signup-form">
                  <Form.Group className="mb-4" controlId="validationFormikUsername">
                    <Form.Label className="custom-label">Username</Form.Label>
                    <div className="input-wrapper">
                      <span className="input-icon">👤</span>
                      <Form.Control
                        type="text"
                        name="username"
                        className="custom-input"
                        placeholder="Enter your username"
                        value={values.username}
                        onChange={handleChange}
                        isValid={touched.username && !errors.username}
                        isInvalid={!!errors.username}
                      />
                    </div>
                    <Form.Control.Feedback type="invalid">
                      {errors.username}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="validationFormikPassword">
                    <Form.Label className="custom-label">Password</Form.Label>
                    <div className="input-wrapper">
                      <span className="input-icon">🔒</span>
                      <Form.Control
                        type="password"
                        name="password"
                        className="custom-input"
                        placeholder="Enter your password"
                        value={values.password}
                        onChange={handleChange}
                        isInvalid={!!errors.password}
                      />
                    </div>
                    <Form.Control.Feedback type="invalid">
                      {errors.password}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Button className="submit-btn" type="submit" size="lg">
                    Log In <span className="btn-arrow">→</span>
                  </Button>

                  <div className="form-footer mt-3">
                    <p>
                      Don't have an account? <Link to="/signup" className="login-link">Sign Up</Link>
                    </p>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
