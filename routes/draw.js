import express from "express";
import User from "../models/User.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/run", verifyToken, async (req, res) => {
  const user = await User.findById(req.user.id);

  if (!user.isSubscribed) {
    return res.status(403).json("Subscribe first");
  }

  const drawNumbers = Array.from({ length: 5 }, () =>
    Math.floor(Math.random() * 45) + 1
  );

  const userScores = user.scores.map(s => s.value);

  const matches = userScores.filter(num =>
    drawNumbers.includes(num)
  ).length;

  let prize = 0;

  if (matches === 5) prize = 1000;
  else if (matches === 4) prize = 500;
  else if (matches === 3) prize = 200;

  res.json({
    drawNumbers,
    userScores,
    matches,
    prize
  });
});

export default router;