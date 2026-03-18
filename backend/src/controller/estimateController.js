import EstimateModel from '../model/estimateModel.js'

export async function postEstimate (req, res) {
   try {
       

       const estimate = await EstimateModel.create({...req.body})


       return res.status(201).json(estimate)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}



export async function getEstimate(req,res){

try{
   const {id} = req.params
   const estimate = await EstimateModel.findByPk(id)

return  res.status(200).json(estimate)

}catch(e){

return res.status(500).json(e)

}

}

export async function getEstimates(req,res){

try{
   
   const estimate = await EstimateModel.findAll()

return  res.status(200).json(estimate)

}catch(e){

return res.status(500).json(e)

}

}


export async function pathEstimate(req,res){

try{
   const {id} = req.params

   const {workforce,totalamount} = req.body
   
   const estimate = await EstimateModel.findByPk(id)
 
   if (!estimate) return  res.status(400).json({message: 'utilisateur introuvable'})
   await EstimateModel.update({workforce: workforce,totalamount:totalamount},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteEstimates(req,res){

try{
   
   const estimate =   await EstimateModel.destroy({ where: {} })

return  res.status(200).json(estimate)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteEstimate(req,res){

    try{
       const {id} = req.params
       
       const estimate = await EstimateModel.findByPk(id)
     
       if (!estimate) return  res.status(400).json({message: 'utilisateur introuvable'})
       await EstimateModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }