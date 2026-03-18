import express from "express"
import { addFileType, deleteFileType, deleteFileTypes, getFileType, getFileTypes, pathFileType } from "../controller/filetypeController.js"



const fileTypeRoute = express.Router()


fileTypeRoute.get('/filetype',getFileTypes)
fileTypeRoute.get('/filetype/:id', getFileType)




fileTypeRoute.post('/filetype/add',addFileType)



fileTypeRoute.patch('/filetype/:id',pathFileType)




fileTypeRoute.delete('/filetype/:id',deleteFileType)
fileTypeRoute.delete('/filetype',deleteFileTypes)

export default fileTypeRoute

