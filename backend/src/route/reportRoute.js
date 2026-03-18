import express from "express"
import { deleteReport, deleteReports, getReport, getReports, pathReport, postReport } from "../controller/reportController.js"


const reportRoute = express.Router()


reportRoute.get('/report',getReports)
reportRoute.get('/report/:id',getReport)



reportRoute.post('/report/add',postReport)


reportRoute.patch('/report/:id',pathReport)



reportRoute.delete('/report/:id',deleteReport)
reportRoute.delete('/report',deleteReports)

export default reportRoute

