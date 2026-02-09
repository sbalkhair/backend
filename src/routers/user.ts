import { Router } from "express";
import {
  changeUserPasswordById,
  createUser,
  deleteUser,
  getAttendants,
  getUser,
  getUsers,
  updateUserById,
} from "../controllers/user";
import { validation } from "../middlewares/validation";
import { changePasswordSchema, createUserSchema, getUserSchemaById, updateUserSchema } from "../schema/user";

export const userRouter = Router();

userRouter.post("/users", validation(createUserSchema), createUser);
userRouter.get("/users", getUsers);
userRouter.get("/attendants", getAttendants);
userRouter.get("/users/:id", validation(getUserSchemaById), getUser);
userRouter.put("/users/:id", validation(getUserSchemaById), validation(updateUserSchema), updateUserById);
userRouter.put(
  "/users/change-password/:id",
  validation(getUserSchemaById),
  validation(changePasswordSchema),
  changeUserPasswordById,
);
userRouter.delete("/users/:id", validation(getUserSchemaById), deleteUser);
