import { User } from "../module/user.js";

export const getAllUsers = async (req, res) => {
  try {
    const data = await User.find({});
    res.render("index", { users: data });
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to fetch users");
  }
};

export const RenderNewUser = async (req, res) => {
  try {
    res.render("new");
  } catch (error) {
    console.error(error);
    res.status(500).send("Something went wrong");
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, email, age, address } = req.body;

    await User.create({
      name,
      email,
      age,
      address,
    });

    res.redirect("/users");
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to create user");
  }
};

export const showUser = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await User.findById(id);

    if (!data) {
      return res.status(404).send("User not found");
    }

    res.render("show", { user: data });
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to fetch user");
  }
};

export const renderUpdateUser = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await User.findById(id);

    if (!data) {
      return res.status(404).send("User not found");
    }

    res.render("edit", { user: data });
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to load edit page");
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { _id, name, email, age, address } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { _id, name, email, age, address },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).send("User not found");
    }

    res.redirect(`/users/${id}`);
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to update user");
  }
};

export const destroy = async (req, res) => {
  try {
    const { id } = req.params;

    await User.findByIdAndDelete(id);

    res.redirect("/users");
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to delete user");
  }
};

export const search = async (req, res) => {
  try {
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
  } catch (error) {
    console.error(error);
    res.status(500).send("Search failed");
  }
};