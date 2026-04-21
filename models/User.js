import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  isSubscribed: { type: Boolean, default: false },
  subscription: {
    type: String,
    enum: ["monthly", "yearly", null],
    default: null
  },
  scores: [
    {
      value: Number,
      date: Date
    }
  ]
});

export default mongoose.model("User", userSchema);