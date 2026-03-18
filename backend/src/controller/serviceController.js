import ServiceModel from '../model/serviceModel.js'

export async function postService (req, res) {
   try {
       

       const service = await ServiceModel.create({...req.body})


       return res.status(201).json(service)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}



export async function getService(req,res){

try{
   const {id} = req.params
   const service = await ServiceModel.findByPk(id)

return  res.status(200).json(service)

}catch(e){

return res.status(500).json(e)

}

}

export async function getServices(req,res){

try{
   
   const service = await ServiceModel.findAll()

return  res.status(200).json(service)

}catch(e){

return res.status(500).json(e)

}

}


export async function pathService(req,res){

try{
   const {id} = req.params

   const {label} = req.body
   
   const service = await ServiceModel.findByPk(id)
 
   if (!service) return  res.status(400).json({message: 'utilisateur introuvable'})
   await ServiceModel.update({label: label},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteServices(req,res){

try{
   
   const service =   await ServiceModel.destroy({ where: {} })

return  res.status(200).json(service)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteService(req,res){

    try{
       const {id} = req.params
       
       const service = await ServiceModel.findByPk(id)
     
       if (!service) return  res.status(400).json({message: 'utilisateur introuvable'})
       await ServiceModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }