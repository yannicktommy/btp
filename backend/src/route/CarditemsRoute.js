import express from "express"
import { deleteCartItem, deleteCartItems, getCartItem, getCartItems, pathCartItems, postCartItems } from "../controller/cardtItemController.js"


const cardRoute = express.Router()


cardRoute.get('/cartitems',getCartItems)
cardRoute.get('/cartitems/:id',getCartItem)



cardRoute.post('/cartitems/add',postCartItems)



cardRoute.patch('/cartitems/:id',pathCartItems)



cardRoute.delete('/cartitems/:id',deleteCartItem)
cardRoute.delete('/cartitems/',deleteCartItems)

export default cardRoute

