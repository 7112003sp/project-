import express from "express";
import User from "../models/User.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// ADD SCORE
router.post("/add", verifyToken, async (req, res) => {
  const user = await User.findById(req.user.id);

  if (!user.isSubscribed) {
    return res.status(403).json("Subscribe first");
  }

  if (user.scores.length >= 5) {
    user.scores.shift();
  }

  user.scores.push({
    value: req.body.value,
    date: new Date()
  });

  await user.save();

  res.json(user.scores);
});

// GET SCORES
router.get("/", verifyToken, async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json(user.scores);
});

export default router;