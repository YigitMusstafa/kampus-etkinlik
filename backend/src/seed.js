import "dotenv/config";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDatabase } from "./config/database.js";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

await connectDatabase();
await Event.deleteMany({});
await User.deleteMany({}); // yoksa ikinci seed'de aynı e-posta hatası

// seed kullanıcısı: parolası rastgele, veritabanında yalnızca hash'i
const owner = await User.create({
  name: "Seed Kullanıcısı",
  email: "seed@ornek.com",
  passwordHash: await bcrypt.hash(crypto.randomBytes(16).toString("hex"), 10),
});
const created = await Event.insertMany(
  seedEvents.map((e) => ({ ...e, owner: owner._id })));
console.log(`${created.length} etkinlik eklendi (owner: ${owner.email})`);
await mongoose.disconnect();
