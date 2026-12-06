import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    trim: true
  },

  accountNumber: {
    type: String,
    unique: true,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: true
  },

  balance: {
    type: Number,
    required: true,
    default: 0,
    min: 0
  }

}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;