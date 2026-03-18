import OderItemsModel from '../model/orderItemsModel.js'

export async function postOderItem(req, res) {
   try {
       

       const order = await OderItemsModel.create({...req.body})


       return res.status(201).json(order)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}



export async function getOderItem(req,res){

try{
   const {id} = req.params
   const order = await OderItemsModel.findByPk(id)

return  res.status(200).json(order)

}catch(e){

return res.status(500).json(e)

}

}

export async function getOderItems(req,res){

try{
   
   const order= await OderItemsModel.findAll()

return  res.status(200).json(order)

}catch(e){

return res.status(500).json(e)

}

}


export async function pathOderItem(req,res){

try{
   const {id} = req.params

   const {quantity,price} = req.body
   
   const order = await OderItemsModel.findByPk(id)
 
   if (!order) return  res.status(400).json({message: ' introuvable'})
   await OderItemsModel.update({quantity:quantity,price:price},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteOderItems(req,res){

try{
   
   const order =   await OderItemsModel.destroy({ where: {} })

return  res.status(200).json(order)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteOderItem(req,res){

    try{
       const {id} = req.params
       
       const order = await OderItemsModel.findByPk(id)
     
       if (!order) return  res.status(400).json({message: ' introuvable'})
       await OderItemsModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }