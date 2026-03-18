import express from "express"
import { deleteOder, deleteOrders, getOrder, getOrders, pathOrder, postOrder } from "../controller/orderController.js"



const orderRoute = express.Router()


orderRoute.get('/order',getOrders)
orderRoute.get('/order/:id',getOrder)

orderRoute.post('/order/add',postOrder)

orderRoute.patch('/order/:id',pathOrder)

orderRoute.delete('/order/:id',deleteOder)
orderRoute.delete('/order',deleteOrders)


export default orderRoute
