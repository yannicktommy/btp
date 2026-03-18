import express from "express"
import { deleteTechnicianIntervention, deleteTechnicianInterventions, getTechnicianIntervention, getTechnicianInterventions, pathTechnicianIntervention, postTechnicianIntervention } from "../controller/technicianInterventionController.js"



const technicianInterventionRoute = express.Router()


technicianInterventionRoute.get('/technicianIntervention',getTechnicianInterventions)
technicianInterventionRoute.get('/technicianIntervention/:id',getTechnicianIntervention)

technicianInterventionRoute.post('/technicianIntervention/add',postTechnicianIntervention)

technicianInterventionRoute.patch('/technicianIntervention/:id',pathTechnicianIntervention)

technicianInterventionRoute.delete('/technicianIntervention/:id',deleteTechnicianIntervention)
technicianInterventionRoute.delete('/technicianIntervention',deleteTechnicianInterventions)


export default technicianInterventionRoute
