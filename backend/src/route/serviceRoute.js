import express from "express"
import { deleteService, deleteServices, getService, getServices, pathService, postService } from "../controller/serviceController.js"


const serviceRoute = express.Router()


serviceRoute.get('/service',getServices)
serviceRoute.get('/service/:id',getService)




serviceRoute.post('/service/add',postService)


serviceRoute.patch('/service/:id',pathService)



serviceRoute.delete('/service/:id',deleteService)
serviceRoute.delete('/service',deleteServices)

export default serviceRoute

