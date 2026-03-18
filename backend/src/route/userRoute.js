import express from "express"
import {  checkEmail, deleteUser, deleteUsers, getCurrentUser, getUser, getUsers, pathUser, postUser, resetPassword, sendCodeReset } from "../controller/userController.js"
import { authenticate, isGrantedAccess } from "../midleware/auth.js"
import ROLES from "../../config/roles.js"
import { pagination } from "../midleware/pagination.js"
import validate, { dataValidation } from "../midleware/validate.js"
import { resetPasswordSchema, sendCodeResetSchema, userDefaultSchema, validatedCodeSchema } from "../schema/userSchema.js"

const userRouter = express.Router()



userRouter.get('/users'/*isGrantedAccess([ROLES.ROLES_ADMIN])*/,getUsers)
userRouter.get('/users/me',authenticate,getCurrentUser)
userRouter.get('/users/:id',authenticate,getUser)




userRouter.post('/users/add',dataValidation(userDefaultSchema),postUser)
userRouter.post("/users/check_email",authenticate,dataValidation(validatedCodeSchema()),checkEmail)
userRouter.post("/users/send_code_reset",dataValidation(sendCodeResetSchema),sendCodeReset)
userRouter.post("/users/reset_password",dataValidation(resetPasswordSchema()),resetPassword)



userRouter.delete('/users/:id',deleteUser)
userRouter.delete('/users', deleteUsers)




userRouter.patch('/users/:id',pathUser)

export default userRouter

