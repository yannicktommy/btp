import express from "express"
import { deleteOderItem, deleteOderItems, getOderItem, getOderItems, pathOderItem, postOderItem } from "../controller/orderItemController.js"



const orderitemRoute = express.Router()


orderitemRoute.get('/orderitem',getOderItems)
orderitemRoute.get('/orderitem/:id',getOderItem)

orderitemRoute.post('/orderitem/add',postOderItem)

orderitemRoute.patch('/orderitem/:id',pathOderItem)

orderitemRoute.delete('/orderitem/:id',deleteOderItem)
orderitemRoute.delete('/orderitem',deleteOderItems)


export default orderitemRoute
