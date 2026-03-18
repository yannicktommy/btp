import express from "express"
import { deleteProblem, deleteProblems, getProblem, getProblems, pathProblem, postProblem } from "../controller/problemController.js"




const problemRoute = express.Router()


problemRoute.get('/problem',getProblems)
problemRoute.get('/problem/:id',getProblem)

problemRoute.post('/problem/add',postProblem)

problemRoute.patch('/problem/:id',pathProblem)

problemRoute.delete('/problem/:id',deleteProblem)
problemRoute.delete('/problem',deleteProblems)


export default problemRoute
