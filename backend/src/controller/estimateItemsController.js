import EstimateItemsModel from '../model/estimateItemsModel.js'

export async function postEstimateItem(req, res) {
   try {
       

       const item = await EstimateItemsModel.create({...req.body})


       return res.status(201).json(item)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}



export async function getEstimateItem(req,res){

try{
   const {id} = req.params
   const item = await EstimateItemsModel.findByPk(id)

return  res.status(200).json(item)

}catch(e){

return res.status(500).json(e)

}

}

export async function getEstimateItems(req,res){

try{
   
   const item= await EstimateItemsModel.findAll()

return  res.status(200).json(item)

}catch(e){

return res.status(500).json(e)

}

}


export async function pathEstimateItem(req,res){

try{
   const {id} = req.params

   const {quantity} = req.body
   
   const item = await EstimateItemsModel.findByPk(id)
 
   if (!item) return  res.status(400).json({message: ' introuvable'})
   await EstimateItemsModel.update({quantity:quantity},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteEstimateItems(req,res){

try{
   
   const item =   await EstimateItemsModel.destroy({ where: {} })

return  res.status(200).json(item)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteEstimateItem(req,res){

    try{
       const {id} = req.params
       
       const item = await EstimateItemsModel.findByPk(id)
     
       if (!item) return  res.status(400).json({message: ' introuvable'})
       await EstimateItemsModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }