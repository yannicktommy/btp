import ReportModel from '../model/reportModel.js'

export async function postReport (req, res) {
   try {
       

       const report = await ReportModel.create({...req.body})


       return res.status(201).json(report)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}



export async function getReport(req,res){

try{
   const {id} = req.params
   const report = await ReportModel.findByPk(id)

return  res.status(200).json(report)

}catch(e){

return res.status(500).json(e)

}

}

export async function getReports(req,res){

try{
   
   const report = await ReportModel.findAll()

return  res.status(200).json(report)

}catch(e){

return res.status(500).json(e)

}

}


export async function pathReport(req,res){

try{
   const {id} = req.params

   const {content} = req.body
   
   const report = await ReportModel.findByPk(id)
 
   if (!report) return  res.status(400).json({message: ' introuvable'})
   await ReportModel.update({content:content},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}




export async function deleteReports(req,res){

try{
   
   const report =   await ReportModel.destroy({ where: {} })

return  res.status(200).json(report)

}catch(e){

return res.status(500).json(e)

}

}


export async function deleteReport(req,res){

    try{
       const {id} = req.params
       
       const report = await ReportModel.findByPk(id)
     
       if (!report) return  res.status(400).json({message: ' introuvable'})
       await ReportModel.destroy({where: {id}})
    return  res.status(200).json( "suprimer avec succes !")
    
    }catch(e){
    
    return res.status(500).json(e)
    
    }
    
    }