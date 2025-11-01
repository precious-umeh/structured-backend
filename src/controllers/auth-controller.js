import User from "../models/user-model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const jwtSecret = process.env.JWT_SECRET;
const tokenTimeout = process.env.TOKEN_TIMEOUT;
const adminSecret = process.env.ADMIN_SECRET;

function signToken(payload) {
  return jwt.sign(payload, jwtSecret, { expiresIn: tokenTimeout });
}

export async function register(req, res) {
  try {
    const { email, name, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return req.status(409).json({ message: "User already exists" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = new User({
      email: email,
      password: hashedPassword,
      name: name,
      role: "user",
    });
    await user.save();
    const token = signToken({
      sub: user._id,
      email: user.email,
      role: user.role,
    });
    return res
      .status(201)
      .json({ message: "Registration successful", token: token, user: user });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Unable to register user", error: error.message });
  }
}
