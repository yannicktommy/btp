import ProbemModel from '../model/problemModel.js'

export async function postProblem(req, res) {
   try {
       

       const problem = await ProbemModel.create({...req.body})


       return res.status(201).json(problem)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}



export async function getProblem(req,res){

try{
   const {id} = req.params
   const problem = await ProbemModel.findByPk(id)

return  res.status(200).json(problem)

}catch(e){

return res.status(500).json(e)

}

}

export async function getProblems(req,res){

try{
   
   const problem = await ProbemModel.findAll()

return  res.status(200).json(problem)

}catch(e){

return res.status(500).json(e)

}

}


export async function pathProblem(req,res){

try{
   const {id} = req.params

   const {label,description} = req.body
   
   const problem = await ProbemModel.findByPk(id)
 
   if (!problem) return  res.status(400).json({message: ' introuvable'})
   await ProbemModel.update({label:label,description:description},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteProblems(req,res){

try{
   
   const problem =   await ProbemModel.destroy({ where: {} })

return  res.status(200).json(problem)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteProblem(req,res){

    try{
       const {id} = req.params
       
       const problem = await ProbemModel.findByPk(id)
     
       if (!problem) return  res.status(400).json({message: ' introuvable'})
       await ProbemModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }