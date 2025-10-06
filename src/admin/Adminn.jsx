import React from "react";
import { Col, Container, Nav, Row, Tab } from "react-bootstrap";
import Userss from "./Userss";
import "./Adminn.css";

function Adminn() {
  return (
    <div className="admin-dashboard">
      <Container fluid className="p-4">
        <h2 className="dashboard-title mb-4">Admin Dashboard</h2>

        <Tab.Container id="admin-tabs" defaultActiveKey="users">
          <Row>
            {/* Sidebar */}
            <Col sm={3} className="sidebar-col">
              <Nav variant="pills" className="flex-column admin-sidebar">
                <Nav.Item>
                  <Nav.Link eventKey="users">Users</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="movies">Movies</Nav.Link>
                </Nav.Item>
               
              </Nav>
            </Col>

            {/* Content */}
            <Col sm={9} className="content-col">
              <Tab.Content>
                <Tab.Pane eventKey="users">
                  <Userss />
                </Tab.Pane>
                <Tab.Pane eventKey="movies">
                  <div className="placeholder-content">
                    <h4>Movies Management</h4>
                    <p>Here you can add, edit, or delete movies.</p>
                  </div>
                </Tab.Pane>
                <Tab.Pane eventKey="settings">
                  <div className="placeholder-content">
                    <h4>Settings</h4>
                    <p>Manage admin settings and preferences here.</p>
                  </div>
                </Tab.Pane>
              </Tab.Content>
            </Col>
          </Row>
        </Tab.Container>
      </Container>
    </div>
  );
}

export default Adminn;
