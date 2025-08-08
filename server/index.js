require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Workout = require("./Models/Workout"); // renamed model

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("DB Error:", err));

/**
 * ROUTES
 */

// GET all workouts
app.get("/api/workouts", async (req, res) => {
  try {
    const workouts = await Workout.find();
    res.json(workouts);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET single workout by ID
app.get("/api/workouts/:id", async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);
    if (workout) res.json(workout);
    else res.status(404).json({ error: "Workout not found" });
  } catch (err) {
    res.status(400).json({ error: "Invalid ID format" });
  }
});

// CREATE a workout
app.post("/api/workouts", async (req, res) => {
  try {
    const newWorkout = new Workout(req.body);
    await newWorkout.save();
    res.status(201).json(newWorkout);
  } catch (err) {
    res.status(400).json({ error: "Invalid workout data" });
  }
});

// UPDATE a workout
app.put("/api/workouts/:id", async (req, res) => {
  try {
    const updatedWorkout = await Workout.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (updatedWorkout) res.json(updatedWorkout);
    else res.status(404).json({ error: "Workout not found" });
  } catch (err) {
    res.status(400).json({ error: "Invalid ID format" });
  }
});

// DELETE a workout
app.delete("/api/workouts/:id", async (req, res) => {
  try {
    const deletedWorkout = await Workout.findByIdAndDelete(req.params.id);
    if (deletedWorkout) res.json({ success: true });
    else res.status(404).json({ error: "Workout not found" });
  } catch (err) {
    res.status(400).json({ error: "Invalid ID format" });
  }
});

// Server listen
app.listen(process.env.PORT, () =>
  console.log(`Server running on http://localhost:${process.env.PORT}`)
);
