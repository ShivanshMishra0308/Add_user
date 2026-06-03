import { Register } from "../module/registerUser.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const RenderRegister = (req, res) => {
  res.render("register");
};

export const RenderLogin = (req, res) => {
  res.render("login");
};

export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Register.findOne({ email });

    if (!user) {
      return res.status(404).send("<h1>User Not Found</h1>");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).send("<h1>Invalid Password</h1>");
    }

    const token = jwt.sign(
      {
        id: user.id,
        name: user.username,
      },
      "secretKey",
      { expiresIn: "1h" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 60 * 60 * 1000,
      secure: false,
      sameSite: "lax",
    });

    res.redirect("/users");
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).send("<h1>Internal Server Error</h1>");
  }
};

export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).send("All fields are required");
    }

    const existingUser = await Register.findOne({ email });

    if (existingUser) {
      return res.status(409).send("<h1>User Already Exists</h1>");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new Register({
      username,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    res.redirect("/auth/login");
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).send("<h1>Internal Server Error</h1>");
  }
};

export const Logout = (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
    });

    res.redirect("/auth/login");
  } catch (error) {
    console.error("Logout Error:", error);
    res.status(500).send("<h1>Internal Server Error</h1>");
  }
};