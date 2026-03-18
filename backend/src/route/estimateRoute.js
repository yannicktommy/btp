import express from "express"
import { deleteEstimate, deleteEstimates, getEstimate, getEstimates, pathEstimate, postEstimate } from "../controller/estimateController.js"

const estimateRoute = express.Router()


estimateRoute.get('/estimate',getEstimates)
estimateRoute.get('/estimate/:id',getEstimate)



estimateRoute.post('/estimate/add',postEstimate)



estimateRoute.patch('/estimate/:id',pathEstimate)



estimateRoute.delete('/estimate/:id',deleteEstimate)
estimateRoute.delete('/estimate',deleteEstimates)

export default estimateRoute

