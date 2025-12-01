const User = require("../dbModels/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ===============================
// Register (Create First Admin)
// ===============================
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check email exists
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ error: "Email already exists" });
    }

    // Hash password
    const hash = await bcrypt.hash(password, 10);

    // First user becomes admin
    const isFirstUser = (await User.countDocuments()) === 0;

    const newUser = await User.create({
      name,
      email,
      password: hash,
      isAdmin: isFirstUser ? true : false   // ← كده بقى منطقي وصحيح
    });

    res.json({ message: "User registered", newUser });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ===============================
// Login
// ===============================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    // Compare passwords
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    // Create JWT
    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login success",
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        isAdmin: user.isAdmin
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
