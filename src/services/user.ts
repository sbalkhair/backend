import { prisma } from "../lib/db";
import { addHashPassword } from "../lib/hash-password";
import { type CreateUser, type UpdateUser } from "../schema/user";

export const userService = {
  async createUser(data: CreateUser) {
    const emailIsExists = await prisma.user.findUnique({ where: { email: data.email } });
    if (emailIsExists) {
      throw new Error(`Email ${emailIsExists.email} is already exists `);
    }
    const hashedPassword = await addHashPassword(data.password);
    const userData = { ...data, password: hashedPassword };
    return await prisma.user.create({ data: userData });
  },

  async getUsers() {
    return await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        gender: true,
        dateOfBirth: true,
        image: true,
        phone: true,
        role: true,
      },
    });
  },

  async getUser(id: string) {
    return await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        gender: true,
        dateOfBirth: true,
        image: true,
        phone: true,
        role: true,
      },
    });
  },

  async getAttendants() {
    return await prisma.user.findMany({
      where: { role: "ATTENDANT" },
      select: { id: true, firstName: true, lastName: true, email: true },
    });
  },

  async updateUserById(id: string, data: UpdateUser) {
    const userExists = await prisma.user.findUnique({ where: { id } });
    if (!userExists) {
      throw Error("User Not Found");
    }
    return await prisma.user.update({ where: { id }, data });
  },

  async changeUserPassword(id: string, password: string) {
    const userExists = await prisma.user.findUnique({ where: { id } });
    if (!userExists) {
      throw Error("User Not Found");
    }
    const hashedPassword = await addHashPassword(password);
    const userData = { ...userExists, password: hashedPassword };
    return await prisma.user.update({ where: { id }, data: userData });
  },

  async deleteUser(id: string) {
    const existsUser = await prisma.user.findUnique({ where: { id } });
    if (!existsUser) {
      throw Error("User Not Found");
    }

    return await prisma.user.delete({ where: { id } });
  },
};
