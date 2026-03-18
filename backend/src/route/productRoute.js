import express from "express"
import { deleteProduct, deleteProducts, getProduct, getProducts, pathProduct, postProduct } from "../controller/productController.js"


const productRoute = express.Router()


productRoute.post('/product/add',postProduct)
    



productRoute.get('/product',getProducts)
productRoute.get('/product/:id',getProduct)



productRoute.patch('/product/:id', pathProduct)



productRoute.delete('/product/:id',deleteProduct)
productRoute.delete('/product',deleteProducts)

export default productRoute

