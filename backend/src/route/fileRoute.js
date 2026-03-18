import express from "express"
import { deleteFile, deleteFiles, getFile, getFiles, pathFile, postFile } from "../controller/fileController.js"
import upload from '../midleware/upload.js'
const fileRouter = express.Router()

fileRouter.post('/files/add',upload.single('file'), postFile)

fileRouter.get('/file',getFiles)
fileRouter.get('/file/:id',getFile)



fileRouter.patch('/file/:id',pathFile)

fileRouter.delete('/file/:id',deleteFile)
fileRouter.delete('/file',deleteFiles)

export default fileRouter

