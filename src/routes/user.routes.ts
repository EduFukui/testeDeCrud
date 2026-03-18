import { Router } from "express"
import { userController } from "../controller/user.controller"

export const userRoutes = Router()

userRoutes.get("/user",userController.Lista)
userRoutes.post("/user",userController.create)
userRoutes.put("/user/:id",userController.update)
userRoutes.delete("/user:id",userController.delete)
