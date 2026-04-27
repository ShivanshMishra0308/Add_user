import { User } from "../module/user.js";
import { Register } from "../module/registerUser.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const getAllUsers = async (req, res) => {
  const data = await User.find({});
  res.render("index", { users: data});
};

export const RenderNewUser = async (req, res) => {
  res.render("new");
};

export const createUser = async (req, res) => {
  const { name, email, age, address } = req.body;
  await User.create({ name, email, age, address });
  res.redirect("/users");
};

export const showUser = async (req, res) => {
  const id = req.params.id;
  const data = await User.findById(id);
  res.render("show", { user: data });
};

export const renderUpdateUser = async (req, res) => {
  let id = req.params.id;
  let data = await User.findById(id);
  res.render("edit", { user: data });
};

export const updateUser = async (req, res) => {
  let id = req.params.id;
  const { _id, name, email, age, address } = req.body;
  await User.findByIdAndUpdate(
    id,
    { _id, name, email, age, address },
    { new: true, runValidators: true },
  );
  res.redirect("/users");
};

export const destroy = async (req, res) => {
  let { id } = req.params;
  await User.findByIdAndDelete(id);
  res.redirect("/users");
};

export const search = async (req, res) => {
  const { searchQuery } = req.query;

  if (!searchQuery) {
    return res.redirect("/users");
  }

  const users = await User.find({
    name: {
      $regex: searchQuery,
      $options: "i",
    },
  });

  res.render("index", { users });
};

export const RenderRegister = async (req, res) => {
  res.render("register");
};

export const RenderLogin = async (req, res) => {
  res.render("login");
};

export const Login = async (req, res) => {
  const { email, password } = req.body;

  const user = await Register.findOne({ email });

  if (!user) return res.send("<h1>User Not Found</h1>");

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) return res.send("<h1>Invalid Password</h1>");

  const token = jwt.sign(
    {
      id: user.id,
      name: user.username,
    },
    "secretKey",
    { expiresIn: "1h" },
  );
  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 60 * 60 * 1000,
    secure: false,
    sameSite: "lax",
  });
  res.redirect("/users");
};

export const register = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.send("All fields are required");
  }

  const existingUser = await Register.findOne({ email });

  if (existingUser) {
    return res.status(409).send("<h1>User Already Exists</h1>");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new Register({
    username: username,
    email: email,
    password: hashedPassword,
  });

  await newUser.save();

  res.render("login");
};

export const Logout = async (req , res) => {
res.clearCookie("token", {
  httpOnly: true,
  sameSite: "lax",
  secure: false
});
  res.redirect("/users")
}
