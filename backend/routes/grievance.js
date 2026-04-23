// const express = require("express");
// const Grievance = require("../models/Grievance");
// const auth = require("../middleware/auth");

// const router = express.Router();

// // Create
// router.post("/", auth, async (req, res) => {
//   const grievance = new Grievance({
//     ...req.body,
//     userId: req.user.id
//   });
//   await grievance.save();
//   res.json(grievance);
// });

// // Get all
// router.get("/", auth, async (req, res) => {
//   const data = await Grievance.find({ userId: req.user.id });
//   res.json(data);
// });

// // Get by ID
// router.get("/:id", auth, async (req, res) => {
//   const g = await Grievance.findById(req.params.id);
//   res.json(g);
// });

// // Update
// router.put("/:id", auth, async (req, res) => {
//   const updated = await Grievance.findByIdAndUpdate(
//     req.params.id,
//     req.body,
//     { new: true }
//   );
//   res.json(updated);
// });

// // Delete
// router.delete("/:id", auth, async (req, res) => {
//   await Grievance.findByIdAndDelete(req.params.id);
//   res.json({ msg: "Deleted" });
// });

// // Search
// router.get("/search/title", auth, async (req, res) => {
//   const { title } = req.query;
//   const results = await Grievance.find({
//     title: { $regex: title, $options: "i" }
//   });
//   res.json(results);
// });

// module.exports = router;
const express = require("express");
const Grievance = require("../models/Grievance");
const auth = require("../middleware/auth");

const router = express.Router();

// CREATE
router.post("/", auth, async (req, res) => {
  try {
    const grievance = new Grievance({
      ...req.body,
      userId: req.user.id
    });

    await grievance.save();
    res.json(grievance);
  } catch {
    res.status(500).json({ msg: "Error creating grievance" });
  }
});

// GET ALL (USER-SPECIFIC)
router.get("/", auth, async (req, res) => {
  try {
    const data = await Grievance.find({ userId: req.user.id });
    res.json(data);
  } catch {
    res.status(500).json({ msg: "Error fetching grievances" });
  }
});

// GET BY ID
router.get("/:id", auth, async (req, res) => {
  try {
    const g = await Grievance.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!g) return res.status(404).json({ msg: "Not found" });

    res.json(g);
  } catch {
    res.status(500).json({ msg: "Error" });
  }
});

// UPDATE
router.put("/:id", auth, async (req, res) => {
  try {
    const updated = await Grievance.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch {
    res.status(500).json({ msg: "Error updating" });
  }
});

// DELETE
router.delete("/:id", auth, async (req, res) => {
  try {
    await Grievance.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    res.json({ msg: "Deleted" });
  } catch {
    res.status(500).json({ msg: "Error deleting" });
  }
});

// SEARCH (EXAM REQUIRED FORMAT)
router.get("/search", auth, async (req, res) => {
  try {
    const { title } = req.query;

    const results = await Grievance.find({
      userId: req.user.id,
      title: { $regex: title, $options: "i" }
    });

    res.json(results);
  } catch {
    res.status(500).json({ msg: "Search error" });
  }
});

module.exports = router;