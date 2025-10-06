// import React from "react";
// import "./SignUp.css";

// import { Button, Col, Container, Form, Row } from "react-bootstrap";
// import * as formik from "formik";
// import * as yup from "yup";
// import { addSignUP, getSignUp } from "../redux/SignUp";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";

// function SignUp() {
//   const navigate = useNavigate();
//   const { Formik } = formik;
//   const dispatch = useDispatch();
  
//   const schema = yup.object().shape({
//     phone: yup.string().required("enter your phone"),
//     username: yup.string().required("enter your username"),
//     password: yup.string().required("enter your password"),
//     terms: yup.bool().required().oneOf([true], "Terms must be accepted"),
//   });
  
//   const submitUserSignUp = (data) => {
//     console.log("hgghsd", data);
//     data.id = Date.now();
//     dispatch(addSignUP(data));
//     dispatch(getSignUp());
//     navigate("/login");
//     toast.success("Account Signed up");
//   };

//   return (
//     <div className="signup-wrapper">
//       <Container>
//         <div className="signup-container">
//           <div className="signup-header">
//             <h1 className="signup-title">Create Account</h1>
//             <p className="signup-subtitle">Join us and start your journey today</p>
//           </div>
          
//           <Formik
//             validationSchema={schema}
//             onSubmit={submitUserSignUp}
//             initialValues={{
//               phone: "",
//               username: "",
//               password: "",
//               terms: false,
//               role: "user",
//               isActive: true,
//             }}
//           >
//             {({ handleSubmit, handleChange, values, touched, errors }) => (
//               <Form noValidate onSubmit={handleSubmit} className="signup-form">
//                 <Row className="mb-4">
//                   <Form.Group
//                     as={Col}
//                     md="12"
//                     controlId="validationFormikPhone"
//                   >
//                     <Form.Label className="form-label-custom">
//                       <i className="icon-phone"></i> Email or Phone
//                     </Form.Label>
//                     <Form.Control
//                       type="text"
//                       name="phone"
//                       className="form-control-custom"
//                       placeholder="Enter your email or phone"
//                       value={values.phone}
//                       onChange={handleChange}
//                       isValid={touched.phone && !errors.phone}
//                       isInvalid={!!errors.phone}
//                     />
//                     <Form.Control.Feedback type="invalid">
//                       {errors.phone}
//                     </Form.Control.Feedback>
//                   </Form.Group>
//                 </Row>
                
//                 <Row className="mb-4">
//                   <Form.Group
//                     as={Col}
//                     md="12"
//                     controlId="validationFormikUsername"
//                   >
//                     <Form.Label className="form-label-custom">
//                       <i className="icon-user"></i> Username
//                     </Form.Label>
//                     <Form.Control
//                       type="text"
//                       name="username"
//                       className="form-control-custom"
//                       placeholder="Choose a username"
//                       value={values.username}
//                       onChange={handleChange}
//                       isValid={touched.username && !errors.username}
//                       isInvalid={!!errors.username}
//                     />
//                     <Form.Control.Feedback type="invalid">
//                       {errors.username}
//                     </Form.Control.Feedback>
//                   </Form.Group>
//                 </Row>
                
//                 <Row className="mb-4">
//                   <Form.Group
//                     as={Col}
//                     md="12"
//                     controlId="validationFormikPassword"
//                   >
//                     <Form.Label className="form-label-custom">
//                       <i className="icon-lock"></i> Password
//                     </Form.Label>
//                     <Form.Control
//                       type="password"
//                       name="password"
//                       className="form-control-custom"
//                       placeholder="Create a strong password"
//                       value={values.password}
//                       onChange={handleChange}
//                       isInvalid={!!errors.password}
//                     />
//                     <Form.Control.Feedback type="invalid">
//                       {errors.password}
//                     </Form.Control.Feedback>
//                   </Form.Group>
//                 </Row>
                
//                 <Row className="mb-4">
//                   <Form.Group as={Col} md="12">
//                     <Form.Check
//                       required
//                       name="terms"
//                       className="custom-checkbox"
//                       label="I agree to the terms and conditions"
//                       onChange={handleChange}
//                       isInvalid={!!errors.terms}
//                       feedback={errors.terms}
//                       feedbackType="invalid"
//                       id="validationFormikTerms"
//                     />
//                   </Form.Group>
//                 </Row>
                
//                 <div className="d-grid">
//                   <Button className="signup-button" type="submit" size="lg">
//                     Sign Up
//                   </Button>
//                 </div>
                
//                 <div className="signup-footer">
//                   <p>Already have an account? <a href="/login" className="login-link">Log In</a></p>
//                 </div>
//               </Form>
//             )}
//           </Formik>
//         </div>
//       </Container>
//     </div>
//   );
// }

// export default SignUp;
import React from "react";
import "./SignUp.css";

import { Button, Col, Container, Form, Row } from "react-bootstrap";
import * as formik from "formik";
import * as yup from "yup";
import { addSignUP, getSignUp } from "../redux/SignUp";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function SignUp() {
  const navigate = useNavigate();
  const { Formik } = formik;
  const dispatch = useDispatch();
  
  const schema = yup.object().shape({
    phone: yup.string().required("enter your phone"),
    username: yup.string().required("enter your username"),
    password: yup.string().required("enter your password"),
    terms: yup.bool().required().oneOf([true], "Terms must be accepted"),
  });
  
  const submitUserSignUp = (data) => {
    console.log("hgghsd", data);
    data.id = Date.now();
    dispatch(addSignUP(data));
    dispatch(getSignUp());
    navigate("/login");
    toast.success("Account Signed up");
  };

  return (
    <div className="signup-page">
      <div className="signup-split-container">
        {/* Left Side - Visual */}
        <div className="signup-visual-side">
          <div className="visual-content">
         
            <div className="visual-text">
              <h1 className="visual-title">Welcome to CineScope</h1>
              <p className="visual-description">
                Join our growing community of movie lovers and start sharing your thoughts today.
              </p>
              <div className="visual-features">
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <span>Write & Share Reviews</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <span>Easy to Use</span>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">✓</div>
                  <span>Discover Movies</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="signup-form-side">
          <div className="form-content">
            <div className="form-header">
              <h2 className="form-title">Create Account</h2>
              <p className="form-subtitle">Fill in your details to get started</p>
            </div>

            <Formik
              validationSchema={schema}
              onSubmit={submitUserSignUp}
              initialValues={{
                phone: "",
                username: "",
                password: "",
                terms: false,
                role: "user",
                isActive: true,
              }}
            >
              {({ handleSubmit, handleChange, values, touched, errors }) => (
                <Form noValidate onSubmit={handleSubmit} className="signup-form">
                  <Form.Group className="mb-4" controlId="validationFormikPhone">
                    <Form.Label className="custom-label">
                      Email or Phone
                    </Form.Label>
                    <div className="input-wrapper">
                      <span className="input-icon">📧</span>
                      <Form.Control
                        type="text"
                        name="phone"
                        className="custom-input"
                        placeholder="Enter your email or phone"
                        value={values.phone}
                        onChange={handleChange}
                        isValid={touched.phone && !errors.phone}
                        isInvalid={!!errors.phone}
                      />
                    </div>
                    <Form.Control.Feedback type="invalid">
                      {errors.phone}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="validationFormikUsername">
                    <Form.Label className="custom-label">
                      Username
                    </Form.Label>
                    <div className="input-wrapper">
                      <span className="input-icon">👤</span>
                      <Form.Control
                        type="text"
                        name="username"
                        className="custom-input"
                        placeholder="Choose a unique username"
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
                    <Form.Label className="custom-label">
                      Password
                    </Form.Label>
                    <div className="input-wrapper">
                      <span className="input-icon">🔒</span>
                      <Form.Control
                        type="password"
                        name="password"
                        className="custom-input"
                        placeholder="Create a strong password"
                        value={values.password}
                        onChange={handleChange}
                        isInvalid={!!errors.password}
                      />
                    </div>
                    <Form.Control.Feedback type="invalid">
                      {errors.password}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Check
                      required
                      name="terms"
                      className="custom-check"
                      label="I agree to the terms and conditions"
                      onChange={handleChange}
                      isInvalid={!!errors.terms}
                      feedback={errors.terms}
                      feedbackType="invalid"
                      id="validationFormikTerms"
                    />
                  </Form.Group>

                  <Button className="submit-btn" type="submit" size="lg">
                    Create Account
                    <span className="btn-arrow">→</span>
                  </Button>

                  <div className="form-footer">
                    <p>Already have an account? <a href="/login" className="login-link">Log In</a></p>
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

export default SignUp;