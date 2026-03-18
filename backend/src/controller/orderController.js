import OderModel from '../model/orderModel.js'

export async function postOrder (req, res) {
   try {
       

       const order = await OderModel.create({...req.body})


       return res.status(201).json(order)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}



export async function getOrder(req,res){

try{
   const {id} = req.params
   const order = await OderModel.findByPk(id)

return  res.status(200).json(order)

}catch(e){

return res.status(500).json(e)

}

}

export async function getOrders(req,res){

try{
   
   const order= await OderModel.findAll()

return  res.status(200).json(order)

}catch(e){

return res.status(500).json(e)

}

}


export async function pathOrder(req,res){

try{
   const {id} = req.params

   const {totaAmount,status} = req.body
   
   const order = await OderModel.findByPk(id)
 
   if (!order) return  res.status(400).json({message: ' introuvable'})
   await OderModel.update({totaAmount:totaAmount,status:status},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteOrders(req,res){

try{
   
   const order =   await OderModel.destroy( { where: {} })

return  res.status(200).json(order)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteOder(req,res){

    try{
       const {id} = req.params
       
       const order = await OderModel.findByPk(id)
     
       if (!order) return  res.status(400).json({message: ' introuvable'})
       await OderModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }