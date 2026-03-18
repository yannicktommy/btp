import InterventionModel from '../model/interventionModel.js'

export async function postIntervention (req, res) {
   try {
       

       const intervention = await InterventionModel.create({...req.body})


       return res.status(201).json(intervention)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}



export async function getIntervention(req,res){

try{
   const {id} = req.params
   const intervention = await InterventionModel.findByPk(id)

return  res.status(200).json(intervention)

}catch(e){

return res.status(500).json(e)

}

}

export async function getInterventions(req,res){

try{
   
   const intervention = await InterventionModel.findAll()

return  res.status(200).json(intervention)

}catch(e){

return res.status(500).json(e)

}

}


export async function pathIntervention(req,res){

try{
   const {id} = req.params

   const {status} = req.body
   
   const intervention = await InterventionModel.findByPk(id)
 
   if (!intervention) return  res.status(400).json({message: ' introuvable'})
   await InterventionModel.update({status: status},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteInterventions(req,res){

try{
   
   const intervention =   await InterventionModel.destroy({ where: {} })   

return  res.status(200).json(intervention)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteIntervention(req,res){

    try{
       const {id} = req.params
       
       const intervention = await InterventionModel.findByPk(id)
     
       if (!intervention) return  res.status(400).json({message: 'utilisateur introuvable'})
       await InterventionModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }