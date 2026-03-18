export  async function pagination(req,res,next){

const page = req.query?.page ?? 1

const limit = parseInt(req.query?.limt ?? process.env.PAGINATION_MAX_ROWS)
const offset = (parseInt(page)-1)*limit
req.pagination = {limit,offset}
next()

}