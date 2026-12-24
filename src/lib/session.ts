import { cookies } from "next/headers";
import { prisma } from "@/src/lib/prisma";

export const SESSION_COOKIE = "triangeice-session";

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) {
    return null;
  }

  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: { select: { id: true, name: true, role: true } } },
  });

  if (!session || session.expiresAt < new Date()) {
    return null;
  }

  return session.user;
}

export async function getCurrentRole() {
  const user = await getCurrentUser();
  return user?.role ?? null;
}
