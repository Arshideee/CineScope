// import React, { useState } from "react";
// import {
//   Button,
//   Card,
//   Col,
//   Container,
//   Form,
//   ListGroup,
//   Modal,
//   Row,
// } from "react-bootstrap";
// import { useDispatch, useSelector } from "react-redux";
// import { useParams } from "react-router-dom";
// import "./Review.css";
// import * as formik from "formik";
// import * as yup from "yup";
// import { addReview, getAllMovies } from "../redux/movieSlice";
// import { toast } from "react-toastify";

// function Review() {
//   const user = useSelector((state) => state.users.data);
//   const [rvs, setRvs] = useState([]);
//   const [currentRevie, setCureentRvs] = useState([]);
//   const { Formik } = formik;
//   const dispatch = useDispatch();
//   const schema = yup.object().shape({
//     review: yup.string().required(),
//   });
//   const { id } = useParams();
//   const [show, setShow] = useState(false);
//   const [editShow, setEditShow] = useState(false);
//   const [cdlt, setCdlt] = useState(false);

//   const movies = useSelector((state) => state.movies.data);
//   const movie = movies.find((mv) => mv.id === Number(id));

//   const handlecdltClose = () => setCdlt(false);
//   const handlecdltShow = (data) => {
//     const mv = movie.reviews.find((rvw) => rvw.id === data.id);
//     if (mv.username !== user.username) {
//       return toast.error("You can't delete this review");
//     }
//     setCdlt(true);
//   };

//   const handleClose = () => {
//     setShow(false);
//   };

//   const handleShow = () => {
//     setShow(true);
//   };

//   const handlEditeClose = () => {
//     setEditShow(false);
//   };

//   const handleEditShow = (data) => {
//     setRvs(data.id);
//     setCureentRvs(data);
//     const mv = movie.reviews.find((rvw) => rvw.id === data.id);
//     if (mv.username !== user.username) {
//       return toast.error("You can't edit this review");
//     }
//     setEditShow(true);
//   };

//   const submitReview = (data) => {
//     const mv = movie.reviews.filter((rvw) => rvw.username === user.username);
//     if (mv && mv.length > 0) {
//       toast.error("You cannot add more than 1 review");
//       handleClose();
//       return;
//     }
//     data.id = Number(id);
//     dispatch(addReview(data));
//     toast.success("Review Added Successfully! 🎬");
//     handleClose();
//   };

//   const submitEditReview = (data) => {
//     data.id = rvs;
//     const reviewText = data.review || "";
//     const movieIndex = movies.findIndex((pr) => pr.id === Number(id));

//     if (movieIndex !== -1) {
//       const rvwIndx = movie.reviews.findIndex((pr) => pr.id === rvs);

//       if (rvwIndx !== -1) {
//         let newMvRw = [...movie.reviews];
//         newMvRw[rvwIndx] = {
//           ...newMvRw[rvwIndx],
//           review: reviewText,
//         };

//         const updatedMovie = { ...movie, reviews: newMvRw };
//         const newMovies = [...movies];
//         newMovies[movieIndex] = updatedMovie;

//         localStorage.setItem("movies", JSON.stringify(newMovies));
//         toast.success("Review Updated Successfully! ✏️");
//         handlEditeClose();
//       }
//     }
//     dispatch(getAllMovies());
//   };

//   const deleteReview = (iid) => {
//     const newMovies = movies.filter((mv) => mv.id !== Number(id));
//     newMovies.push({
//       ...movie,
//       reviews: movie.reviews.filter((rvw) => rvw.id !== iid),
//     });
//     localStorage.setItem("movies", JSON.stringify(newMovies));
//     dispatch(getAllMovies());
//     toast.success("Review Deleted Successfully! 🗑️");
//     handlecdltClose();
//   };

//   return (
//     <div className="review-page">
//       <Container>
//         {movie ? (
//           <>
//             <Row className="mt-4 movie-detail-card p-4">
//               <Col md={6} className="mb-4 mb-md-0">
//                 <img className="movie-poster" src={movie.imageLink} alt={movie.name} />
//               </Col>
//               <Col md={6}>
//                 <Card className="movie-info-card">
//                   <ListGroup variant="flush">
//                     <ListGroup.Item>
//                       <h2>🎬 {movie.name}</h2>
//                     </ListGroup.Item>
//                     <ListGroup.Item>
//                       <strong>🌐 Language:</strong> {movie.language}
//                     </ListGroup.Item>
//                     <ListGroup.Item>
//                       <strong>📝 Description:</strong>
//                       <p className="mt-2">{movie.description}</p>
//                     </ListGroup.Item>
//                     <ListGroup.Item>
//                       <div className="d-grid">
//                         <Button
//                           className="add-review-btn"
//                           size="lg"
//                           onClick={handleShow}
//                         >
//                           ✍️ Add Review
//                         </Button>
//                       </div>
//                     </ListGroup.Item>
//                   </ListGroup>
//                 </Card>
//               </Col>
//             </Row>

//             {/* Add Review Modal */}
//             <Modal className="modal-color" show={show} onHide={handleClose}>
//               <Modal.Header closeButton>
//                 <Modal.Title>✍️ Add Your Review</Modal.Title>
//               </Modal.Header>
//               <Modal.Body>
//                 <p>Share your honest thoughts about <strong>{movie.name}</strong></p>
//                 <Formik
//                   validationSchema={schema}
//                   onSubmit={submitReview}
//                   initialValues={{
//                     review: "",
//                     username: user.username,
//                   }}
//                 >
//                   {({ handleSubmit, handleChange, values, touched, errors }) => (
//                     <Form noValidate onSubmit={handleSubmit}>
//                       <Form.Group className="mb-3">
//                         <Form.Label>Your Review</Form.Label>
//                         <Form.Control
//                           as="textarea"
//                           rows={4}
//                           name="review"
//                           placeholder="Write your review here..."
//                           value={values.review}
//                           onChange={handleChange}
//                           isValid={touched.review && !errors.review}
//                         />
//                       </Form.Group>
//                       <Button variant="success" type="submit">
//                         Submit Review
//                       </Button>
//                     </Form>
//                   )}
//                 </Formik>
//               </Modal.Body>
//               <Modal.Footer>
//                 <Button variant="danger" onClick={handleClose}>
//                   Close
//                 </Button>
//               </Modal.Footer>
//             </Modal>

//             {/* Reviews Section */}
//             <Row className="reviews-section">
//               <Col>
//                 <h3 className="reviews-title">💬 User Reviews</h3>
//                 {movie.reviews && movie.reviews.length > 0 ? (
//                   <div>
//                     {movie.reviews.map((review, index) => (
//                       <div key={index} className="rviw">
//                         <div className="d-flex justify-content-between align-items-start">
//                           <div className="flex-grow-1">
//                             <p className="review-username">@{review.username}</p>
//                             <p className="review-text">{review.review}</p>
//                           </div>
//                           {review.username === user.username && (
//                             <div className="review-actions">
//                               <div onClick={() => handleEditShow(review)} className="ssvg">
//                                 <svg
//                                   xmlns="http://www.w3.org/2000/svg"
//                                   width="16"
//                                   height="16"
//                                   fill="currentColor"
//                                   viewBox="0 0 16 16"
//                                 >
//                                   <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325" />
//                                 </svg>
//                               </div>
//                               <div className="ssvg" onClick={() => handlecdltShow(review)}>
//                                 <svg
//                                   xmlns="http://www.w3.org/2000/svg"
//                                   width="16"
//                                   height="16"
//                                   fill="currentColor"
//                                   viewBox="0 0 16 16"
//                                 >
//                                   <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
//                                   <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
//                                 </svg>
//                               </div>
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 ) : (
//                   <div className="no-reviews">
//                     <p>No reviews yet. Be the first to review this movie! 🎬</p>
//                   </div>
//                 )}
//               </Col>
//             </Row>

//             {/* Edit Review Modal */}
//             <Modal className="modal-color" show={editShow} onHide={handlEditeClose}>
//               <Modal.Header closeButton>
//                 <Modal.Title>✏️ Edit Your Review</Modal.Title>
//               </Modal.Header>
//               <Modal.Body>
//                 <p>Update your review for <strong>{movie.name}</strong></p>
//                 <Formik
//                   validationSchema={schema}
//                   onSubmit={submitEditReview}
//                   initialValues={{
//                     review: currentRevie.review,
//                   }}
//                 >
//                   {({ handleSubmit, handleChange, values, touched, errors }) => (
//                     <Form noValidate onSubmit={handleSubmit}>
//                       <Form.Group className="mb-3">
//                         <Form.Label>Edit Review</Form.Label>
//                         <Form.Control
//                           as="textarea"
//                           rows={4}
//                           name="review"
//                           value={values.review}
//                           onChange={handleChange}
//                           isValid={touched.review && !errors.review}
//                         />
//                       </Form.Group>
//                       <Button variant="success" type="submit">
//                         Update Review
//                       </Button>
//                     </Form>
//                   )}
//                 </Formik>
//               </Modal.Body>
//               <Modal.Footer>
//                 <Button variant="danger" onClick={handlEditeClose}>
//                   Close
//                 </Button>
//               </Modal.Footer>
//             </Modal>

//             {/* Delete Confirmation Modal */}
//             <Modal className="modal-color" show={cdlt} onHide={handlecdltClose}>
//               <Modal.Header closeButton>
//                 <Modal.Title>🗑️ Delete Review</Modal.Title>
//               </Modal.Header>
//               <Modal.Body>
//                 <p>Are you sure you want to delete this review? This action cannot be undone.</p>
//               </Modal.Body>
//               <Modal.Footer>
//                 <Button variant="secondary" onClick={handlecdltClose}>
//                   Cancel
//                 </Button>
//                 <Button variant="danger" onClick={() => deleteReview(currentRevie.id)}>
//                   Delete
//                 </Button>
//               </Modal.Footer>
//             </Modal>
//           </>
//         ) : (
//           <Row>
//             <Col className="mt-4">
//               <div className="movie-not-found">
//                 <h2>🎬 Movie Not Found!</h2>
//                 <p>The movie you're looking for doesn't exist.</p>
//               </div>
//             </Col>
//           </Row>
//         )}
//       </Container>
//     </div>
//   );
// }

// export default Review;
import React, { useState } from "react";
import {
  Button,
  Card,
  Col,
  Container,
  Form,
  ListGroup,
  Modal,
  Row,
} from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import "./Review.css";
import * as formik from "formik";
import * as yup from "yup";
import { addReview, getAllMovies } from "../redux/movieSlice";
import { toast } from "react-toastify";

function Review() {
  const user = useSelector((state) => state.users.data);
  const [rvs, setRvs] = useState([]);
  const [currentRevie, setCureentRvs] = useState([]);
  const { Formik } = formik;
  const dispatch = useDispatch();
  const schema = yup.object().shape({
    review: yup.string().required(),
  });
  const { id } = useParams();
  const [show, setShow] = useState(false);
  const [editShow, setEditShow] = useState(false);
  const [cdlt, setCdlt] = useState(false);

  const movies = useSelector((state) => state.movies.data);
  const movie = movies.find((mv) => mv.id === Number(id));

  const handlecdltClose = () => setCdlt(false);
  const handlecdltShow = (data) => {
    const mv = movie.reviews.find((rvw) => rvw.id === data.id);
    if (mv.username !== user.username) {
      return toast.error("You can't delete this review");
    }
    setCureentRvs(data);
    setCdlt(true);
  };

  const handleClose = () => {
    setShow(false);
  };

  const handleShow = () => {
    setShow(true);
  };

  const handlEditeClose = () => {
    setEditShow(false);
  };

  const handleEditShow = (data) => {
    setRvs(data.id);
    setCureentRvs(data);
    const mv = movie.reviews.find((rvw) => rvw.id === data.id);
    if (mv.username !== user.username) {
      return toast.error("You can't edit this review");
    }
    setEditShow(true);
  };

  const submitReview = (data) => {
    const mv = movie.reviews.filter((rvw) => rvw.username === user.username);
    if (mv && mv.length > 0) {
      toast.error("You cannot add more than 1 review");
      handleClose();
      return;
    }
    data.id = Number(id);
    dispatch(addReview(data));
    toast.success("Review Added Successfully! 🎬");
    handleClose();
  };

  const submitEditReview = (data) => {
    data.id = rvs;
    const reviewText = data.review || "";
    const movieIndex = movies.findIndex((pr) => pr.id === Number(id));

    if (movieIndex !== -1) {
      const rvwIndx = movie.reviews.findIndex((pr) => pr.id === rvs);

      if (rvwIndx !== -1) {
        let newMvRw = [...movie.reviews];
        newMvRw[rvwIndx] = {
          ...newMvRw[rvwIndx],
          review: reviewText,
        };

        const updatedMovie = { ...movie, reviews: newMvRw };
        const newMovies = [...movies];
        newMovies[movieIndex] = updatedMovie;

        localStorage.setItem("movies", JSON.stringify(newMovies));
        toast.success("Review Updated Successfully! ✏️");
        handlEditeClose();
      }
    }
    dispatch(getAllMovies());
  };

  const deleteReview = (iid) => {
    const newMovies = movies.filter((mv) => mv.id !== Number(id));
    newMovies.push({
      ...movie,
      reviews: movie.reviews.filter((rvw) => rvw.id !== iid),
    });
    localStorage.setItem("movies", JSON.stringify(newMovies));
    dispatch(getAllMovies());
    toast.success("Review Deleted Successfully! 🗑️");
    handlecdltClose();
  };

  return (
    <div className="review-page">
      <Container>
        {movie ? (
          <>
            <Row className="mt-4 movie-detail-card p-4">
              <Col md={6} className="mb-4 mb-md-0">
                <img className="movie-poster" src={movie.imageLink} alt={movie.name} />
              </Col>
              <Col md={6}>
                <Card className="movie-info-card">
                  <ListGroup variant="flush">
                    <ListGroup.Item>
                      <h2>🎬 {movie.name}</h2>
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <strong>🌐 Language:</strong> {movie.language}
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <strong>📝 Description:</strong>
                      <p className="mt-2">{movie.description}</p>
                    </ListGroup.Item>
                    <ListGroup.Item>
                      <div className="d-grid">
                        <Button
                          className="add-review-btn"
                          size="lg"
                          onClick={handleShow}
                        >
                          ✍️ Add Review
                        </Button>
                      </div>
                    </ListGroup.Item>
                  </ListGroup>
                </Card>
              </Col>
            </Row>

            {/* Add Review Modal */}
            <Modal className="modal-color" show={show} onHide={handleClose}>
              <Modal.Header closeButton>
                <Modal.Title>✍️ Add Your Review</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <p>Share your honest thoughts about <strong>{movie.name}</strong></p>
                <Formik
                  validationSchema={schema}
                  onSubmit={submitReview}
                  initialValues={{
                    review: "",
                    username: user.username,
                  }}
                >
                  {({ handleSubmit, handleChange, values, touched, errors }) => (
                    <Form noValidate onSubmit={handleSubmit}>
                      <Form.Group className="mb-3">
                        <Form.Label>Your Review</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={4}
                          name="review"
                          placeholder="Write your review here..."
                          value={values.review}
                          onChange={handleChange}
                          isValid={touched.review && !errors.review}
                        />
                      </Form.Group>
                      <Button variant="success" type="submit">
                        Submit Review
                      </Button>
                    </Form>
                  )}
                </Formik>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="danger" onClick={handleClose}>
                  Close
                </Button>
              </Modal.Footer>
            </Modal>

            {/* Reviews Section */}
            <Row className="reviews-section">
              <Col>
                <h3 className="reviews-title">💬 User Reviews</h3>
                {movie.reviews && movie.reviews.length > 0 ? (
                  <div>
                    {movie.reviews.map((review, index) => (
                      <div key={index} className="rviw">
                        <div className="d-flex justify-content-between align-items-start">
                          <div className="flex-grow-1">
                            <p className="review-username">@{review.username}</p>
                            <p className="review-text">{review.review}</p>
                          </div>
                          {review.username === user.username && (
                            <div className="review-actions">
                              <div onClick={() => handleEditShow(review)} className="ssvg">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="16"
                                  height="16"
                                  fill="currentColor"
                                  viewBox="0 0 16 16"
                                >
                                  <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325" />
                                </svg>
                              </div>
                              <div className="ssvg" onClick={() => handlecdltShow(review)}>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="16"
                                  height="16"
                                  fill="currentColor"
                                  viewBox="0 0 16 16"
                                >
                                  <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                                  <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
                                </svg>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-reviews">
                    <p>No reviews yet. Be the first to review this movie! 🎬</p>
                  </div>
                )}
              </Col>
            </Row>

            {/* Edit Review Modal */}
            <Modal className="modal-color" show={editShow} onHide={handlEditeClose}>
              <Modal.Header closeButton>
                <Modal.Title>✏️ Edit Your Review</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <p>Update your review for <strong>{movie.name}</strong></p>
                <Formik
                  validationSchema={schema}
                  onSubmit={submitEditReview}
                  initialValues={{
                    review: currentRevie.review,
                  }}
                >
                  {({ handleSubmit, handleChange, values, touched, errors }) => (
                    <Form noValidate onSubmit={handleSubmit}>
                      <Form.Group className="mb-3">
                        <Form.Label>Edit Review</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={4}
                          name="review"
                          value={values.review}
                          onChange={handleChange}
                          isValid={touched.review && !errors.review}
                        />
                      </Form.Group>
                      <Button variant="success" type="submit">
                        Update Review
                      </Button>
                    </Form>
                  )}
                </Formik>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="danger" onClick={handlEditeClose}>
                  Close
                </Button>
              </Modal.Footer>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal className="modal-color" show={cdlt} onHide={handlecdltClose}>
              <Modal.Header closeButton>
                <Modal.Title>🗑️ Delete Review</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <p>Are you sure you want to delete this review? This action cannot be undone.</p>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={handlecdltClose}>
                  Cancel
                </Button>
                <Button variant="danger" onClick={() => deleteReview(currentRevie.id)}>
                  Delete
                </Button>
              </Modal.Footer>
            </Modal>
          </>
        ) : (
          <Row>
            <Col className="mt-4">
              <div className="movie-not-found">
                <h2>🎬 Movie Not Found!</h2>
                <p>The movie you're looking for doesn't exist.</p>
              </div>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  );
}

export default Review;