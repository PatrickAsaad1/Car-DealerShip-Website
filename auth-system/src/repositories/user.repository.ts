import { prisma } from "../config/prisma";

export const findUserByEmail = async (email: string) => {
  return prisma.user.findUnique({
    where: { email },
  });
};

export const findUserByEmailOrUsername = async (identifier: string) => {
  const value = identifier.trim();
  return prisma.user.findFirst({
    where: {
      OR: [
        { email: { equals: value, mode: "insensitive" } },
        { username: { equals: value, mode: "insensitive" } },
      ],
    },
  });
};

export const createUser = async (data: {
  username: string;
  email: string;
  password: string;
  role?: string;
}) => {
  return prisma.user.create({
    data,
    select: {
      id: true,
      username: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });
};

export const updateUserPassword = async (
  email: string,
  hashedPassword: string,
) => {
  return prisma.user.update({
    where: { email },
    data: { password: hashedPassword },
    select: {
      id: true,
      username: true,
      email: true,
      role: true,
    },
  });
};

export const countUsers = async () => {
  return prisma.user.count();
};
