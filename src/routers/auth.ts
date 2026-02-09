import { Router } from "express";

import { login, register } from "../controllers/auth";
import { validation } from "../middlewares/validation";
import { loginSchema } from "../schema/auth";
import { createUserSchema } from "../schema/user";

export const authRouter = Router();

authRouter.post("/auth/login", validation(loginSchema), login);
authRouter.post("/auth/register", validation(createUserSchema), register);
