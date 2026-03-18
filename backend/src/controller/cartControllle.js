import CartModel from '../model/cartModel.js'

export async function postCart(req, res) {
   try {
       

       const cart = await CartModel.create({...req.body})


       return res.status(201).json(cart)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}



export async function getCart(req,res){

try{
   const {id} = req.params
   const cart= await CartModel.findByPk(id)

return  res.status(200).json(cart)

}catch(e){

return res.status(500).json(e)

}

}

export async function getCarts(req,res){

try{
   
   const cart = await CartModel.findAll()

return  res.status(200).json(cart)

}catch(e){

return res.status(500).json(e)

}

}


export async function pathCart(req,res){

try{
   const {id} = req.params

   //const {id} = req.body
   
   const cart = await CartModel.findByPk(id)
 
   if (!cart) return  res.status(400).json({message: ' introuvable'})
   await CartModel.update({id:id},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteCarts(req,res){

try{
   
   const cart =   await CartModel.destroy({ where: {} })

return  res.status(200).json(cart)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteCart(req,res){

    try{
       const {id} = req.params
       
       const cart = await CartModel.findByPk(id)
     
       if (!cart) return  res.status(400).json({message: ' introuvable'})
       await CartModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }