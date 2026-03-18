import joi from 'joi'

const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/

export const schema  = joi.object({

firstname:joi.string().min(3).max(30).required(),
lastname:joi.string().min(3).max(30).required(),
email:joi.string().email().required(),
password:joi.string().pattern(pattern).required(),
confirmPassword:joi.any().equal(joi.ref("password")).required().messages({
    "any.only":"les mots de passe doivent etre identique",
    "any.empty":"le champ  confirmPassword doit etre remplir"

    }),
gender:joi.string().min(1).max(1).required(),
phone:joi.string().min(9).max(9).required()

}).options({stripUnknown:true})

