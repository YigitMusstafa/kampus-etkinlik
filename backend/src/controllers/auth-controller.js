import bcrypt from "bcryptjs";
import { User } from "../models/user-model.js";

function hata(res, status, message) {
  return res.status(status).json({ error: { message } });
}

// POST /auth/register
export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body ?? {};
    if (!name || !email || !password) {
      return hata(res, 400, "Name, email and password are required");
    }
    if (typeof email !== "string" || typeof password !== "string") {
      return hata(res, 400, "Email and password must be text");
    }
    if (password.length < 6) {
      return hata(res, 400, "Password must be at least 6 characters");
    }
    const exists = await User.findOne({ email });
    if (exists) return hata(res, 409, "Email already registered");
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash });
    res.status(201).json(user); // toJSON hash'i siler
  } catch (err) {
    if (err.code === 11000) { // aynı anda iki kayıt: unique index
      return hata(res, 409, "Email already registered");
    }
    if (err.name === "ValidationError") return hata(res, 400, err.message);
    next(err);
  }
}
