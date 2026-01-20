import axios from "../api/axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Navbar,
  Nav,
  Dropdown,
} from "react-bootstrap";


export default function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    verifyAndFetchUserData();
  }, []);

 const verifyAndFetchUserData = async () => {
  try {
    const response = await axios.get("/auth/protected", {
      headers: { Authorization: `Bearer ${localStorage.getItem("accessToken")}` },
    });
    setLoading(false);
  } catch (err) {
    console.error("Auth error:", err);
    localStorage.removeItem("accessToken");
    navigate("/auth");
  }
};


  const logout = async () => {
    try {
      await axios.post(
        "/auth/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );
    } catch (err) {
      console.error("Logout API error", err);
    } finally {
      localStorage.removeItem("accessToken");
      navigate("/auth");
    }
  };

  if (loading) {
    return (
      <Container className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </Container>
    );
  }

  return (
    <div className="dashboard-wrapper">
      <Navbar className="navbar-dashboard sticky-top shadow-sm" expand="lg">
        <Container className="px-4">
          <Navbar.Brand href="/" className="fw-bold">
            <span className="brand-icon">📊</span> SupportSoft
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center gap-3">
              <Dropdown>
                <Dropdown.Toggle
                  variant="link"
                  className="nav-link-custom text-decoration-none"
                  id="profile-dropdown"
                >
                  👤 Profile
                </Dropdown.Toggle>
                <Dropdown.Menu align="end">
                  <Dropdown.Item onClick={logout} className="text-danger">
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Main Content */}
      <Container className="py-5 px-4">
        {/* Welcome Section */}
        <Row className="mb-5">
          <Col>
            <div className="welcome-section">
              <h1 className="display-4 fw-bold mb-2">Welcome back to Dashboard! 👋</h1>
              <p className="text-muted fs-5">
                Here's what's happening with your support platform today.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
