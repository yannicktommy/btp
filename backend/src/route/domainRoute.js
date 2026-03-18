import express from "express"
import { deleteDomain, deleteDomains, getDomain, getDomains, pathDomain, postDomain } from "../controller/domainController.js"


const domainRoute = express.Router()


domainRoute.get('/domain',getDomains)
domainRoute.get('/domain/:id',getDomain)

domainRoute.post('/domain/add',postDomain)

domainRoute.patch('/domain/:id',pathDomain)

domainRoute.delete('/domain/:id',deleteDomain)
domainRoute.delete('/domain',deleteDomains)


export default domainRoute
