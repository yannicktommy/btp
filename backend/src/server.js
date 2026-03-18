import express from "express";
import dotenv from "dotenv"
import userRouter from "./route/userRoute.js";
import productRoute from "./route/productRoute.js";
import serviceRoute from "./route/serviceRoute.js";
import cardRoute from "./route/CarditemsRoute.js";
import fileRouter from "./route/fileRoute.js";
import categoryRoute from "./route/CategoryRoute.js";
import domainRoute from "./route/domainRoute.js";
import estimateRoute from "./route/estimateRoute.js";
import interventionRoute from "./route/interventionRoute.js";
import fileTypeRoute from "./route/fileTypeRoute.js";
import authRoute from "./route/authRoute.js";
import path from "node:path"
import globalGetMiddleware from './midleware/globalGet.js'
import cors from "cors"
import reportRoute from "./route/reportRoute.js";
import problemRoute from "./route/problemRoute.js";
import technicianInterventionRoute from "./route/technicianInterventionRoute.js";
import cartRoute from "./route/cartRoute.js";
import orderRoute from "./route/orderRoute.js";
import orderitemRoute from "./route/orderItemRoute.js";
import estimateItemRoute from "./route/estimateItemsRoute.js";
import payementRoute from "./route/payementRoute.js";



dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())



/*-------------------------permet de recuperer les fichiers suite au lien (api/uploads) envoyer par l'utilisateur au serveur-----------------------*/

app.use('/api/uploads',express.static(path.resolve('public/uploads')))

/*---------------------------------------------------------------------------------------------------------------------------------------------------*/







/*-----------------requete global permetant d'utiliser la pagination-------------------*/

app.use(globalGetMiddleware)

/*--------------------------------------------------------------------------------------*/









/*-------------------------------------Routes------------------------------------------*/
app.use('/api',userRouter)
app.use('/api',fileRouter)
app.use('/api',fileTypeRoute)
app.use('/api',authRoute)
app.use('/api',productRoute)
app.use('/api',serviceRoute)
app.use('/api',interventionRoute)
app.use('/api',estimateRoute)
app.use('/api',domainRoute)
app.use('/api',categoryRoute)
app.use('/api',cardRoute)
app.use('/api',reportRoute)
app.use('/api',problemRoute)
app.use('/api',technicianInterventionRoute)
app.use('/api',cartRoute)
app.use('/api',orderRoute)
app.use('/api',orderitemRoute)
app.use('/api',estimateItemRoute)
app.use('/api',payementRoute)
/*-----------------------------------------------------------------------------------*/





app.listen(process.env.PORT, () => {
    console.log("Server running on port " + process.env.PORT);
})