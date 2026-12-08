import { hashPassword, verifyPassword } from "../../shared/lib/password.ts";
import { prisma } from "../../shared/lib/prisma.ts";
import { createAccessToken } from "../../shared/lib/token.ts";
import type { LoginInput, RegisterInput } from "./auth.schema.ts";

export const login = async (data: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (!user) {
    return null;
  }

  const isValid = await verifyPassword(user.password, data.password);

  if (!isValid) {
    return null;
  }

  const token = await createAccessToken({ userId: user.id, role: user.role });

  return {
    token,
    user: {
      id: user.id,
      emal: user.email,
      role: user.role,
    },
  };
};

export const register = async (data: RegisterInput) => {
  const hashedPassword = await hashPassword(data.password);

  const user = await prisma.user.create({
    data: {
      email: data.email,
      password: hashedPassword,
    },
    select: {
      id: true,
      email: true,
      role: true,
    },
  });

  const token = await createAccessToken({ userId: user.id, role: user.role });

  return {
    token,
    user,
  };
};

export const getUserById = async (id: number) => {
  return prisma.user.findUnique({
    where: {
      id: id,
    },
    select: {
      id: true,
      email: true,
      role: true,
    },
  });
};
