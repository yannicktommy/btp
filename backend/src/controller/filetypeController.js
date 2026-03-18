import FileTypeModel from "../model/fileTypeModel.js"


export async function getFileTypes(req,res){

try{

    const users = await FileTypeModel.findAll()
return  res.status(200).json(users)

}catch(e){

return res.status(500).json(e)

}


}
export async function addFileType(req,res){

try{
    const user = await FileTypeModel.create(req.body)

return  res.status(200).json(user)

}catch(e){

return res.status(500).json(e)

}




}










export async function getFileType(req,res){

try{
   const {id} = req.params
   const  FileType = await  FileTypeModel.findByPk(id)

return  res.status(200).json( FileType)

}catch(e){

return res.status(500).json(e)

}

}



export async function pathFileType(req,res){

try{
   const {id} = req.params

   const {name,extensions} = req.body
   
   const  FileType = await  FileTypeModel.findByPk(id)
 
   if (!FileType) return  res.status(400).json({message: 'utilisateur introuvable'})
   await  FileTypeModel.update({name: name,extensions:extensions},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteFileTypes(req,res){

try{
   
   const FileType =   await FileTypeModel.destroy({ where: {} })

return  res.status(200).json(FileType)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteFileType(req,res){

    try{
       const {id} = req.params
       
       const FileType = await FileTypeModel.findByPk(id)
     
       if (!FileType) return  res.status(400).json({message: 'utilisateur introuvable'})
       await FileTypeModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }