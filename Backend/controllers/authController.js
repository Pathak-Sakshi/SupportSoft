const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { registerSchema, loginSchema } = require("../validators/authValidator");
const jwtConfig = require("../config/jwt");

const generateTokens = (user) => {
  const accessToken = jwt.sign(
    { id: user.id },
    jwtConfig.accessSecret,
    { expiresIn: jwtConfig.accessExpiry }
  );

  const refreshToken = jwt.sign(
    { id: user.id },
    jwtConfig.refreshSecret,
    { expiresIn: jwtConfig.refreshExpiry }
  );

  return { accessToken, refreshToken };
};

// REGISTER
exports.register = async (req, res) => {
  const { error } = registerSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  const hashedPassword = await bcrypt.hash(req.body.password, 10);
  const user = await User.create({
    email: req.body.email,
    password: hashedPassword,
  });

  res.status(201).json({ message: "User registered" });
};

// LOGIN
exports.login = async (req, res) => {
  const { error } = loginSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  const user = await User.findOne({ where: { email: req.body.email } });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const isMatch = await bcrypt.compare(req.body.password, user.password);
  if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

  const tokens = generateTokens(user);
  user.refresh_token = tokens.refreshToken;
  await user.save();

  res.json(tokens);
};

// REFRESH TOKEN
exports.refresh = async (req, res) => {
  const { refreshToken } = req.body;

  const user = await User.findOne({ where: { refresh_token: refreshToken } });
  if (!user) return res.status(403).json({ message: "Invalid refresh token" });

  jwt.verify(refreshToken, jwtConfig.refreshSecret, () => {
    const tokens = generateTokens(user);
    user.refresh_token = tokens.refreshToken;
    user.save();
    res.json(tokens);
  });
};

// LOGOUT
exports.logout = async (req, res) => {
  const user = await User.findByPk(req.user.id);
  user.refresh_token = null;
  await user.save();
  res.json({ message: "Logged out successfully" });
};
