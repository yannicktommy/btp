import express from "express"
import { deletePayement, deletePayements, getPayement, getPayements, pathPayement, postPayement } from "../controller/payementController.js"


const payementRoute = express.Router()


payementRoute.get('/payement',getPayements)
payementRoute.get('/payement/:id',getPayement)



payementRoute.post('/payement/add',postPayement)



payementRoute.patch('/payement/:id',pathPayement)



payementRoute.delete('/payement/:id',deletePayement)
payementRoute.delete('/payement',deletePayements)


export default payementRoute
