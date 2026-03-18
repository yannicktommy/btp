import express from "express"
import { deleteEstimateItem, deleteEstimateItems, getEstimateItem, getEstimateItems, pathEstimateItem, postEstimateItem } from "../controller/estimateItemsController.js"



const estimateItemRoute = express.Router()


estimateItemRoute.get('/estimateitem',getEstimateItems)
estimateItemRoute.get('/estimateitem/:id',getEstimateItem)



estimateItemRoute.post('/estimateitem/add',postEstimateItem)



estimateItemRoute.patch('/estimateitem/:id',pathEstimateItem)



estimateItemRoute.delete('/estimateitem/:id',deleteEstimateItem)
estimateItemRoute.delete('/estimateitem',deleteEstimateItems)


export default estimateItemRoute
