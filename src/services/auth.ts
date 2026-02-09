import bcrypt from "bcrypt";
import "dotenv/config";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/db";
import { addHashPassword } from "../lib/hash-password";
import type { CreateUser } from "../schema/user";
export const AuthService = {
  async login(email: string, password: string) {
    const user = await prisma.user.findUnique({ where: { email: email } });
    if (!user) {
      throw Error(`Email ${email} is not found register please`);
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw Error("Email or password not valid try again");
    }

    const payload = {
      name: `${user.firstName} ${user.lastName}`,
      email: user.email,
      role: user.role,
      phone: user.phone,
    };
    const accessToken = jwt.sign(payload, process.env.SECURE_KEY as string, { expiresIn: "30s" });
    const refreshToken = jwt.sign(payload, process.env.SECURE_KEY as string);

    return { accessToken, refreshToken };
  },

  async register(data: CreateUser) {
    const emailIsExists = await prisma.user.findUnique({ where: { email: data.email } });
    if (emailIsExists) {
      throw new Error(`Email ${emailIsExists.email} is already exists `);
    }
    const hashedPassword = await addHashPassword(data.password);
    const userData = { ...data, password: hashedPassword };
    return await prisma.user.create({ data: userData });
  },
};
