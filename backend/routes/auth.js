// const express = require("express");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const Student = require("../models/Student");

// const router = express.Router();

// // Register
// router.post("/register", async (req, res) => {
//   const { name, email, password } = req.body;

//   try {
//     const existing = await Student.findOne({ email });
//     if (existing) return res.status(400).json({ msg: "Email exists" });

//     const hashed = await bcrypt.hash(password, 10);

//     const user = new Student({ name, email, password: hashed });
//     await user.save();

//     res.json({ msg: "Registered successfully" });
//   } catch {
//     res.status(500).send("Error");
//   }
// });

// // Login
// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const user = await Student.findOne({ email });
//     if (!user) return res.status(400).json({ msg: "Invalid email" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ msg: "Wrong password" });

//     const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

//     res.json({ token });
//   } catch {
//     res.status(500).send("Error");
//   }
// });

// module.exports = router;
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Student = require("../models/Student");

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await Student.findOne({ email });
    if (existing) {
      return res.status(400).json({ msg: "Email already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const user = new Student({ name, email, password: hashed });
    await user.save();

    res.json({ msg: "Registered successfully" });

  } catch {
    res.status(500).json({ msg: "Server error" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Student.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ msg: "Invalid login" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token });

  } catch {
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;