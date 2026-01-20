import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from "react-bootstrap";


const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email required"),
  password: Yup.string().min(6, "Minimum 6 chars").required("Password required"),
});

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [lockout, setLockout] = useState(false);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setMessage("");
      try {
        if (isLogin) {
          const res = await axios.post("/auth/login", values);
          localStorage.setItem("accessToken", res.data.accessToken);
          navigate("/dashboard");
        } else {
          await axios.post("/auth/register", values);
          setMessage("Registration successful! Please login.");
          formik.resetForm();
          setTimeout(() => setIsLogin(true), 2000);
        }
      } catch (err) {
        if (err.response?.status === 429) {
          setMessage(err.response.data.message || "Too many login attempts. Try later.");
          setLockout(true);
          setTimeout(() => setLockout(false), 15 * 60 * 1000); // 15 mins lockout
        } else {
          setMessage(err.response?.data?.message || "Something went wrong");
        }
      } finally {

        setLoading(false);
      }
    },
  });

  return (
    <Container fluid className="auth-bg1 d-flex align-items-center justify-content-center min-vh-100">
      <Row className="w-100">
        <Col xs={12} sm={10} md={6} lg={4} className="mx-auto">
          <Card className="shadow-lg p-4">
            <Card.Body>
              <h2 className="text-center mb-3">{isLogin ? "Welcome Back" : "Create Account"}</h2>
              <p className="text-center text-muted mb-3">
                {isLogin ? "Sign in to continue" : "Sign up to get started"}
              </p>

              {message && (
                <Alert variant={message.toLowerCase().includes("success") ? "success" : "danger"}>
                  {message}
                </Alert>
              )}

              <Form onSubmit={formik.handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    {...formik.getFieldProps("email")}
                    isInvalid={formik.touched.email && !!formik.errors.email}
                  />
                  <Form.Control.Feedback type="invalid">{formik.errors.email}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    {...formik.getFieldProps("password")}
                    isInvalid={formik.touched.password && !!formik.errors.password}
                  />
                  <Form.Control.Feedback type="invalid">{formik.errors.password}</Form.Control.Feedback>
                </Form.Group>

                <Button type="submit" className="w-100 auth-bg2" disabled={loading || !formik.isValid || lockout}>
                  {loading && <Spinner animation="border" size="sm" className="me-2" />}
                  {isLogin ? (loading ? "Signing in..." : "Sign In") : loading ? "Creating..." : "Sign Up"}
                </Button>
              </Form>

              <div className="text-center mt-3">
                <Button
                  variant="link"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    formik.resetForm();
                    setMessage("");
                  }}
                >
                  {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
