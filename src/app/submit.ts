"use server";

import { prisma } from "@/src/lib/prisma";

export async function submit(data: FormData) {
  const field = (key: string) => {
    const value = data.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  const kind = field("kind");
  const name = field("name");
  const email = field("email").toLowerCase();
  const message = field("message");
  if (field("website") || (kind !== "CONTACT" && kind !== "COLLABORATION"))
    return "Please reload the page and try again.";
  if (!name || name.length > 100)
    return "Enter your name (up to 100 characters).";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return "Enter a valid email address.";
  if (message.length < 10 || message.length > 2000)
    return "Write between 10 and 2,000 characters.";

  try {
    if (
      (await prisma.submission.count({
        where: { email, createdAt: { gte: new Date(Date.now() - 600000) } },
      })) >= 3
    )
      return "Please wait ten minutes before sending another message.";
    await prisma.submission.create({ data: { kind, name, email, message } });
    return null;
  } catch {
    return "We couldn’t save your message. Please try again later.";
  }
}
