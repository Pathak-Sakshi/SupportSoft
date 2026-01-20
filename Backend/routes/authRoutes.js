const router = require("express").Router();
const auth = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const { loginLimiter } = require("../middleware/rateLimiter");

router.post("/register", auth.register);
router.post("/login", loginLimiter, auth.login);
router.post("/refresh", auth.refresh);
router.post("/logout", authMiddleware, auth.logout);
router.get("/protected", authMiddleware, (req, res) => {
  res.json({ message: "Protected data" });
});

module.exports = router;
