import PayementModel from '../model/payementModel.js'

export async function postPayement(req, res) {
   try {
       

       const payement = await PayementModel.create({...req.body})


       return res.status(201).json(payement)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}



export async function getPayement(req,res){

try{
   const {id} = req.params
   const payement = await PayementModel.findByPk(id)

return  res.status(200).json(payement)

}catch(e){

return res.status(500).json(e)

}

}

export async function getPayements(req,res){

try{
   
   const payement = await PayementModel.findAll()

return  res.status(200).json(payement)

}catch(e){

return res.status(500).json(e)

}

}


export async function pathPayement(req,res){

try{
   const {id} = req.params

   const {amount} = req.body
   
   const payement = await PayementModel.findByPk(id)
 
   if (!payement) return  res.status(400).json({message: ' introuvable'})
   await PayementModel.update({amount:amount},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deletePayements(req,res){

try{
   
   const payement =   await PayementModel.destroy({ where: {}})

return  res.status(200).json(payement)

}catch(e){

return res.status(500).json(e)

}

}


export async function deletePayement(req,res){

    try{
       const {id} = req.params
       
       const payement = await PayementModel.findByPk(id)
     
       if (!payement) return  res.status(400).json({message: ' introuvable'})
       await PayementModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }