// service/authServices.js
const User = require("../model/userSchema");
const generateToken = require("../utils/generateToken");

const registerUser = async ({ name, email, password, age }) => {
  const existing = await User.findOne({ email: email?.toLowerCase() });
  if (existing) {
    const err = new Error("Email already registered");
    err.statusCode = 400;
    throw err;
  }

  const user = await User.create({
    name,
    email,
    password,
    age,
    role: "USER",
  });

  const token = generateToken(user._id, user.role);
  return {
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      age: user.age,
      role: user.role,
    },
  };
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email: email?.toLowerCase() }).select(
    "+password"
  );
  if (!user || !(await user.matchPassword(password || ""))) {
    const err = new Error("Invalid email or password");
    err.statusCode = 401;
    throw err;
  }

  const token = generateToken(user._id, user.role);
  return {
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      age: user.age,
      role: user.role,
    },
  };
};

module.exports = { registerUser, loginUser };