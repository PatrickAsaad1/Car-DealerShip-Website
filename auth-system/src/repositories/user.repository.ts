import { prisma } from "../config/prisma";

export const findUserByEmail = async (email: string) => {
  return prisma.user.findUnique({
    where: { email },
  });
};

export const createUser = async (data: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}) => {
  return prisma.user.create({
    data,
  });
};
