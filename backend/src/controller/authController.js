import UserModel from "../model/userModel.js"
import { verifyPassword } from "../useFull/password.js"
import {generateToken} from "../useFull/jwt.js"
export  async function login(req, res) {

try{

    const {email,password} = req.body
 console.log(email,password)
const user =  await UserModel.scope("withPassword").findOne({where:{email}})
if(!user) return res.status(401).json('informations erroner')
const validated = await verifyPassword(password,user.password)

if(!validated) return  res.status(401).json('informations erroner')
const {id,roles,status} = user.toJSON()

return res.status(200).json({token:generateToken({id,email,roles,status})})
}catch(e){

return res.status(500).json(e)

}



}