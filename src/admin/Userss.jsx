import React, { useState } from "react";
import {
  Button,
  Card,
  Col,
  Container,
  Form,
  Modal,
  Row,
  Table,
} from "react-bootstrap";
import { Pencil } from "react-bootstrap-icons";
import { useDispatch, useSelector } from "react-redux";
import * as formik from "formik";
import { toast } from "react-toastify";
import * as yup from "yup";
import { editUser } from "../redux/SignUp";
import "./Userss.css";

function Userss() {
  const [editShow, setEditShow] = useState(false);
  const dispatch = useDispatch();
  const [selectedId, setSelectedId] = useState(null);
  const [currentUser, setCurrentUser] = useState({});
  const users = useSelector((state) => state.signedUpUser.data);
  const movies = useSelector((state) => state.movies.data);

  const activeUsers = (users || []).filter((u) => u.isActive === true);
  const inactiveUsers = (users || []).filter((u) => u.isActive !== true);

  const { Formik } = formik;

  const schema = yup.object().shape({
    phone: yup.string().required("Enter your phone"),
    username: yup.string().required("Enter your username"),
    password: yup.string().required("Enter your password"),
  });

  const handleEditShow = (id) => {
    setSelectedId(id);
    setEditShow(true);
    setCurrentUser(users.find((u) => u.id === id));
  };

  const handleEditClose = () => setEditShow(false);

  const handleEditUser = (updatedUser) => {
    updatedUser.id = selectedId;
    dispatch(editUser(updatedUser));
    toast.success("User updated successfully!");
    handleEditClose();
  };

  return (
    <div className="users-dashboard">
      <Container>
        {/* Stats Cards */}
        <Row className="mb-4">
          <Col md={6} lg={3}>
            <Card className="stat-card total-users">
              <Card.Body>
                <h5>Total Users</h5>
                <h2>{(users || []).length}</h2>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={3}>
            <Card className="stat-card active-users">
              <Card.Body>
                <h5>Active Users</h5>
                <h2>{activeUsers.length}</h2>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={3}>
            <Card className="stat-card inactive-users">
              <Card.Body>
                <h5>Inactive Users</h5>
                <h2>{inactiveUsers.length}</h2>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={3}>
            <Card className="stat-card total-movies">
              <Card.Body>
                <h5>Total Movies</h5>
                <h2>{(movies || []).length}</h2>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Users Table */}
        <Card className="table-card shadow-sm">
          <Card.Body>
            <h4 className="mb-4">Users List</h4>
            <Table hover responsive className="users-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Username</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Edit</th>
                </tr>
              </thead>
              <tbody>
                {users && users.length > 0 ? (
                  users.map((u, i) => (
                    <tr key={u.id}>
                      <td>{i + 1}</td>
                      <td>{u.username}</td>
                      <td>{u.phone}</td>
                      <td>{u.role}</td>
                      <td>
                        <span
                          className={
                            u.isActive ? "status-active" : "status-inactive"
                          }
                        >
                          {u.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td>
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() => handleEditShow(u.id)}
                        >
                          <Pencil />
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </Container>

      {/* Edit User Modal */}
      <Modal show={editShow} onHide={handleEditClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Formik
            validationSchema={schema}
            onSubmit={handleEditUser}
            initialValues={{
              phone: currentUser.phone || "",
              username: currentUser.username || "",
              password: currentUser.password || "",
              role: currentUser.role || "user",
              isActive: currentUser.isActive || false,
            }}
          >
            {({ handleSubmit, handleChange, values, touched, errors, setFieldValue }) => (
              <Form noValidate onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    type="text"
                    name="phone"
                    value={values.phone}
                    onChange={handleChange}
                    isInvalid={!!errors.phone}
                  />
                  <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Username</Form.Label>
                  <Form.Control
                    type="text"
                    name="username"
                    value={values.username}
                    onChange={handleChange}
                    isInvalid={!!errors.username}
                  />
                  <Form.Control.Feedback type="invalid">{errors.username}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={values.password}
                    onChange={handleChange}
                    isInvalid={!!errors.password}
                  />
                  <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Status</Form.Label>
                  <div className="d-flex gap-3">
                    <Form.Check
                      type="radio"
                      name="isActive"
                      label="Active"
                      checked={values.isActive === true}
                      onChange={() => setFieldValue("isActive", true)}
                    />
                    <Form.Check
                      type="radio"
                      name="isActive"
                      label="Inactive"
                      checked={values.isActive === false}
                      onChange={() => setFieldValue("isActive", false)}
                    />
                  </div>
                </Form.Group>

                <div className="text-center">
                  <Button type="submit" variant="success">
                    Update
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default Userss;
