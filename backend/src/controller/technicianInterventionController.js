import TechnicianInterventionModel from '../model/technician_InterventionModel.js'

export async function postTechnicianIntervention(req, res) {
   try {
       

       const technician = await TechnicianInterventionModel.create({...req.body})


       return res.status(201).json(technician)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}



export async function getTechnicianIntervention(req,res){

try{
   const {id} = req.params
   const technician = await TechnicianInterventionModel.findByPk(id)

return  res.status(200).json(technician)

}catch(e){

return res.status(500).json(e)

}

}

export async function getTechnicianInterventions(req,res){

try{
   
   const technician = await ReportModel.findAll()

return  res.status(200).json(technician)

}catch(e){

return res.status(500).json(e)

}

}


export async function pathTechnicianIntervention(req,res){

try{
   const {id} = req.params

   //const {id} = req.body
   
   const technician = await TechnicianInterventionModel.findByPk(id)
 
   if (!report) return  res.status(400).json({message: ' introuvable'})
   await TechnicianInterventionModel.update({id:id},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteTechnicianInterventions(req,res){

try{
   
   const technician =   await TechnicianInterventionModel.destroy({ where: {} })

return  res.status(200).json(technician)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteTechnicianIntervention(req,res){

    try{
       const {id} = req.params
       
       const technician = await TechnicianInterventionModel.findByPk(id)
     
       if (!technician) return  res.status(400).json({message: ' introuvable'})
       await TechnicianInterventionModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }