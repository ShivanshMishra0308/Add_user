import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    username: {
    type: String,
    required: true
  },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: String,
  },
  { timestamps: true }
);

export const Register = mongoose.model("Register", userSchema);

