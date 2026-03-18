import express from "express"
import { deleteIntervention, deleteInterventions, getIntervention, getInterventions, pathIntervention, postIntervention } from "../controller/interventionController.js"

const interventionRoute = express.Router()


interventionRoute.get('/intervention',getInterventions)
interventionRoute.get('/intervention/:id',getIntervention)



interventionRoute.post('/intervention/add',postIntervention)




interventionRoute.patch('/intervention/:id',pathIntervention)



interventionRoute.delete('/intervention/:id',deleteIntervention)
interventionRoute.delete('/intervention',deleteInterventions)

export default interventionRoute

