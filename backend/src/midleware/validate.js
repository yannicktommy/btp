import { schema } from "../schema/testSchema.js"

 const validate = (req,res,next)=>{

const {error,value} = schema.validate(req.body,{abortEarly:false})

if(error) return res.status(500).json(error.details)
     console.log(value)
next()

}

export default validate



export function dataValidation (schema) {
     return (req, res, next) => {
         const data = req.params.id ? {id: req.params.id, ...req.body} : req.body
 
         const {error} = schema.validate(data, { abortEarly: false })
 
         if (error) return  res.status(400).json(error.details.map(e => {
             return {message: e.message}
         }));
 
         next()
     }
 }