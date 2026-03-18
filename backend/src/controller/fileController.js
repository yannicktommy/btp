import FileModel from "../model/fileModel.js"

export async function postFile(req,res){

try{

    req.file.path = req.file.path.replace('public','').replaceAll("\\","/")
    const {size,filename,mimetype,path} = req.file
    
    const file = await FileModel.create({size,filename,mimetype,path,file_type: req.fileType})
    return res.status(201).json(file)
    

}catch(e){

    return res.status(500).json(e)
}


  }



export async function getFiles(req,res){

try{

    const users = await FileModel.findAll()
return  res.status(200).json(users)

}catch(e){

return res.status(500).json(e)

}


}





export async function getFile(req,res){

try{
   const {id} = req.params
   const file = await FileModel.findByPk(id)

return  res.status(200).json(file)

}catch(e){

return res.status(500).json(e)

}

}




export async function pathFile(req,res){

try{
   const {id} = req.params

   const {filename} = req.body
   
   const file = await FileModel.findByPk(id)
 
   if (!file) return  res.status(400).json({message: 'introuvable'})
   await FileModel.update({filename: filename},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteFiles(req,res){

try{
   
   const file =   await FileModel.destroy({ where: {} })

return  res.status(200).json(file)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteFile(req,res){

    try{
       const {id} = req.params
       
       const file = await FileModel.findByPk(id)
     
       if (!file) return  res.status(400).json({message: ' introuvable'})
       await FileModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }