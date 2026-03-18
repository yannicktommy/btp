
import ProductModel from "../model/productModel.js"

export async function postProduct (req, res) {
   try {
       

       const product = await ProductModel.create({...req.body})


       return res.status(201).json(product)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}



export async function getProduct(req,res){

try{
   const {id} = req.params
   const product = await ProductModel.findByPk(id)

return  res.status(200).json(product)

}catch(e){

return res.status(500).json(e)

}

}

export async function getProducts(req,res){

try{
   
   const products = await ProductModel.findAll()

return  res.status(200).json(products)

}catch(e){

return res.status(500).json(e)

}

}


export async function pathProduct(req,res){

try{
   const {id} = req.params

   const {label,price,quantity} = req.body
   
   const product = await ProductModel.findByPk(id)
 
   if (!product) return  res.status(400).json({message: 'utilisateur introuvable'})
   await ProductModel.update({label: label,price:price,quantity:quantity},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteProducts(req,res){

try{
   
   const product =   await ProductModel.destroy({ where: {} })

return  res.status(200).json(product)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteProduct(req,res){

    try{
       const {id} = req.params
       
       const product = await ProductModel.findByPk(id)
     
       if (!product) return  res.status(400).json({message: 'utilisateur introuvable'})
       await ProductModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }