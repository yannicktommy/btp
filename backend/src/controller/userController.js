import globalGetMiddleware from "../midleware/globalGet.js"
import {sendTemplateEmail} from "../useFull/sendMail.js";
import UserModel from "../model/userModel.js"
import { generateVerificationCode } from "../useFull/helpers.js"
import paginate from "../useFull/paginate.js"

export async function getUsers(req,res){
   const {page , limit} = req.pagination
   
 try{
 const response = await paginate({model:UserModel, page ,limit})
 
 
 return  res.status(200).json(response)
}catch(e){

return res.status(500).json(e)

}


}export async function postUser (req, res) {
   try {
       const {code, expiredAt} = await generateVerificationCode()

       const user = await UserModel.create({...req.body, code, expiredAt})

       await sendTemplateEmail(req.body.email, "Inscription Sur La Plateforme", "welcome", {username: `${req.body.lastname} ${req.body.firstname}`, validatedCode: code})

       return res.status(201).json(user)
   }
   catch (e) {
       return res.status(500).json(e)
   }
}





export async function getCurrentUser(req,res){

try{
   const {id} = req.user
   const user = await UserModel.findByPk(id)

return  res.status(200).json(user)

}catch(e){

return res.status(500).json(e)

}




}
export async function getUser(req,res){

try{
   const {id} = req.params
   const user = await UserModel.findByPk(id)

return  res.status(200).json(user)

}catch(e){

return res.status(500).json(e)

}

}
export async function deleteUser(req,res){

try{
   const {id} = req.params
   
   const user = await UserModel.findByPk(id)
 
   if (!user) return  res.status(400).json({message: 'utilisateur introuvable'})
   await UserModel.destroy({where: {id}})
return  res.status(200).json(user.firstname, user.lastname , "suprimer avec succes !")

}catch(e){

return res.status(500).json(e)

}

}
export async function pathUser(req,res){

try{
   const {id} = req.params

   const {firstname,lastname,phone,gender,profile,role,email,password} = req.body
   
   const user = await UserModel.findByPk(id)
 
   if (!user) return  res.status(400).json({message: 'utilisateur introuvable'})
   await UserModel.update({firstname: firstname,lastname:lastname,phone:phone,gender:gender,profile:profile,role:role,email:email,password:password},{where:{id}})
return  res.status(200).json({message:"Modification effectuer avec succes !"})

}catch(e){

return res.status(500).json(e)

}

}
export async function deleteUsers(req,res){

try{
   
   
   const user =   await UserModel.destroy({ where: {} })

 
return  res.status(200).json(user)

}catch(e){

return res.status(500).json(e)

}

}

export async function checkEmail(req, res) {
   try {
       const {code} = req.body, {id} = req.user

       const user = await UserModel.findByPk(id)

       if (!user) return  res.status(400).json({message: 'Invalid Code'})

       if (user.code !== code) return  res.status(400).json({message: 'Invalid Code'})

       if (!user.expiredAt || (new Date()) > user.expiredAt) return  res.status(400).json({message: 'Code Expired'})

       await user.set({code: null, expiredAt: null, status: true})

       await user.save()

       await sendTemplateEmail(user.email, "Activation du compte", "congratulation", {username: `${user.lastname} ${user.firstname}`})

       return res.status(200).json(user)
   }
   catch (e) {
       return res.status(500).json({message: e.message})
   }
}


export async function sendCodeReset(req, res) {
   try {
       const {email} = req.body
       const user = await UserModel.findOne({where: {email}})

       if (!user) return res.status(400).json({message: "This email address is not in our database."})

       const {code, expiredAt} = await generateVerificationCode(6, 5 * 60 * 1000)

       await user.set({code, expiredAt})

       await user.save()

       await sendTemplateEmail(email, "Demande de réinitialisation du mot de passe", "resetPassword", {resetCode: code})

       return res.status(200).json({status: 200, message: "Un code vous a été envoyé par email"})
   }
   catch (e) {
       return res.status(500).json({message: e.message})
   }
}

export async function resetPassword(req, res) {
   try {
       const {code, password, email} = req.body
       const user = await UserModel.findOne({where: {email}})

       if (!user) return res.status(400).json({message: "This email address is not in our database."})

       if (user.code !== code) return  res.status(400).json({message: 'Invalid Code'})

       if (!user.expiredAt || (new Date()) > user.expiredAt) return  res.status(400).json({message: 'Code Expired'})

       await user.set({code: null, expiredAt: null, password})

       await user.save()

       await sendTemplateEmail(email, "Réinitialisation du mode passe", "resetPasswordSuccess")

       return res.status(200).json({status: 200, message: "votre mot de pass a bel et bien été mis à jour"})
   }
   catch (e) {
       return res.status(500).json({message: e.message})
   }
}
