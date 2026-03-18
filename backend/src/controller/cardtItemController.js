import CartItemsModel from '../model/cartItemsModel.js'

export async function postCartItems (req, res) {
   try {
       

       const items = await CartItemsModel.create({...req.body})


       return res.status(201).json(items)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}



export async function getCartItem(req,res){

try{
   const {id} = req.params
   const items= await CartItemsModel.findByPk(id)

return  res.status(200).json(items)

}catch(e){

return res.status(500).json(e)

}

}

export async function getCartItems(req,res){

try{
   
   const items = await CartItemsModel.findAll()

return  res.status(200).json(items)

}catch(e){

return res.status(500).json(e)

}

}


export async function pathCartItems(req,res){

try{
   const {id} = req.params

   const {quantity} = req.body
   
   const items = await CartItemsModel.findByPk(id)
 
   if (!items) return  res.status(400).json({message: ' introuvable'})
   await CartItemsModel.update({quantity:quantity},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteCartItems(req,res){

try{
   
   const items =   await CartItemsModel.destroy({ where: {} })

return  res.status(200).json(items)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteCartItem(req,res){

    try{
       const {id} = req.params
       
       const items = await CartItemsModel.findByPk(id)
     
       if (!items) return  res.status(400).json({message: ' introuvable'})
       await CartItemsModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }