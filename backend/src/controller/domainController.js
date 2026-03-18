import DomainModel from '../model/domainModel.js'

export async function postDomain (req, res) {
   try {
       

       const domain = await DomainModel.create({...req.body})


       return res.status(201).json(domain)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}



export async function getDomain(req,res){

try{
   const {id} = req.params
   const domain= await DomainModel.findByPk(id)

return  res.status(200).json(domain)

}catch(e){

return res.status(500).json(e)

}

}

export async function getDomains(req,res){

try{
   
   const domain = await DomainModel.findAll()

return  res.status(200).json(domain)

}catch(e){

return res.status(500).json(e)

}

}


export async function pathDomain(req,res){

try{
   const {id} = req.params

   const {label} = req.body
   
   const domain = await DomainModel.findByPk(id)
 
   if (!domain) return  res.status(400).json({message: ' introuvable'})
   await DomainModel.update({label:label},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteDomains(req,res){

try{
   
   const domain =   await DomainModel.destroy({ where: {} })

return  res.status(200).json(domain)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteDomain(req,res){

    try{
       const {id} = req.params
       
       const domain = await DomainModel.findByPk(id)
     
       if (!domain) return  res.status(400).json({message: ' introuvable'})
       await DomainModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }