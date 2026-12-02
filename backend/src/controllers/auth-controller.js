import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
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

// POST /auth/login
export async function login(req, res, next) {
  try {
    const { email, password } = req.body ?? {};
    if (typeof email !== "string" || typeof password !== "string") {
      return hata(res, 400, "Email and password are required");
    }
    // kullanıcı yok ve parola yanlış: aynı kod, aynı mesaj
    const user = await User.findOne({ email });
    if (!user) return hata(res, 401, "Invalid email or password");
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return hata(res, 401, "Invalid email or password");
    const token = jwt.sign(
      { sub: String(user._id) },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN },
    );
    res.json({ token, user });
  } catch (err) {
    next(err);
  }
}

// GET /auth/me (önce auth middleware: req.user.id dolu)
export async function me(req, res, next) {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return hata(res, 401, "User not found"); // silinmiş olabilir
    res.json(user);
  } catch (err) {
    next(err);
  }
}
