import express from "express"
import { deleteCategory, deleteCategorys, getCategory, getCategorys, pathCategory, postCategory } from "../controller/categroryController.js"

const categoryRoute = express.Router()


categoryRoute.get('/category',getCategorys)
categoryRoute.get('/category/:id',getCategory)



categoryRoute.post('/category/add',postCategory)



categoryRoute.patch('/category/:id',pathCategory)



categoryRoute.delete('/category/:id',deleteCategory)
categoryRoute.delete('/category',deleteCategorys)


export default categoryRoute
