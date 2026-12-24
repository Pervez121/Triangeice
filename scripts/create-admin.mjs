import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
if (
  !email ||
  !/^\S+@\S+\.\S+$/.test(email) ||
  !password ||
  password.length < 16 ||
  Buffer.byteLength(password) > 72
)
  throw Error(
    "Provide ADMIN_EMAIL and ADMIN_PASSWORD (16 or more characters, up to 72 bytes).",
  );
const db = new PrismaClient();
try {
  await db.user.create({
    data: {
      email,
      password: await bcrypt.hash(password, 12),
      role: "SUPER_ADMIN",
      name: "Site administrator",
    },
  });
} finally {
  await db.$disconnect();
}
