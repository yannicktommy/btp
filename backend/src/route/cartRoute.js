import express from "express"
import { deleteCart, deleteCarts, getCart, getCarts, pathCart, postCart } from "../controller/cartControllle.js"



const cartRoute = express.Router()


cartRoute.get('/cart',getCarts)
cartRoute.get('/cart/:id',getCart)

cartRoute.post('/cart/add',postCart)

cartRoute.patch('/cart/:id',pathCart)

cartRoute.delete('/cart/:id',deleteCart)
cartRoute.delete('/cart',deleteCarts)


export default cartRoute
