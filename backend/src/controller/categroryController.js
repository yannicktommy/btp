import CategoryModel from '../model/categoryModel.js'

export async function postCategory (req, res) {
   try {
       

       const category = await CategoryModel.create({...req.body})


       return res.status(201).json(category)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}



export async function getCategory(req,res){

try{
   const {id} = req.params
   const category= await CategoryModel.findByPk(id)

return  res.status(200).json(category)

}catch(e){

return res.status(500).json(e)

}

}

export async function getCategorys(req,res){

try{
   
   const category = await CategoryModel.findAll()

return  res.status(200).json(category)

}catch(e){

return res.status(500).json(e)

}

}


export async function pathCategory(req,res){

try{
   const {id} = req.params

   const {label} = req.body
   
   const category = await CategoryModel.findByPk(id)
 
   if (!category) return  res.status(400).json({message: ' introuvable'})
   await CategoryModel.update({label:label},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteCategorys(req,res){

try{
   
   const category =   await CategoryModel.destroy({ where: {} })

return  res.status(200).json(category)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteCategory(req,res){

    try{
       const {id} = req.params
       
       const category = await CategoryModel.findByPk(id)
     
       if (!category) return  res.status(400).json({message: ' introuvable'})
       await CategoryModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }