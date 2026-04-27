const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const axios = require("axios");
require("dotenv").config();
const Match = require("./models/match");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/cricketmanager";

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));


app.use(cors());
app.use(express.json());

// Live Cricket API Routes
app.get("/api/live-matches", async (req, res) => {
  try {
    const response = await axios.get("https://cricket-api.vercel.app/cri.php/?type=match");
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch live matches" });
  }
});

app.get("/api/match/:id", async (req, res) => {
  try {
    const response = await axios.get(`https://cricket-api.vercel.app/cri.php/?type=score&id=${req.params.id}`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch match details" });
  }
});

// User-managed matches (existing CRUD)


// GET all matches with pagination and filtering
app.get("/matches", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const matches = await Match.find()
      .skip(skip)
      .limit(limit);

    const total = await Match.countDocuments();

    res.status(200).json({
      data: matches,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD match
app.post("/matches", async (req, res) => {
  try {
    const { team1, team2, score1, score2, status, date } = req.body;
    if (!team1 || !team2) {
      return res.status(400).json({ error: "Team1 and Team2 are required" });
    }
    const match = await Match.create({
      team1,
      team2,
      score1: score1 || "0/0",
      score2: score2 || "0/0",
      status: status || "Upcoming",
      date: date || new Date(),
    });

    res.status(201).json(match);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE match
app.delete("/matches/:id", async (req, res) => {
  try {
    const match = await Match.findByIdAndDelete(req.params.id);
    if (!match) {
      return res.status(404).json({ error: "Match not found" });
    }
    res.status(200).json({ message: "Match deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Edit match
app.put("/matches/:id", async (req, res) => {
  try {
    const { team1, team2, score1, score2, status, date } = req.body;
    const updatedMatch = await Match.findByIdAndUpdate(
      req.params.id,
      { team1, team2, score1, score2, status, date },
      { new: true }
    );

    if (!updatedMatch) {
      return res.status(404).json({ error: "Match not found" });
    }

    res.status(200).json(updatedMatch);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
});
