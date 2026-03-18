
import sequelize from "./orm_config.js";
import FileTypeModel from "../src/model/fileTypeModel.js";
import FileModel from "../src/model/fileModel.js";
import UserModel from "../src/model/userModel.js";
import CartModel from "../src/model/cartModel.js";
import ProbemModel from "../src/model/problemModel.js";
import ProductModel from "../src/model/productModel.js";
import DomainModel from "../src/model/domainModel.js";
import ServiceModel from "../src/model/serviceModel.js";
import EstimateItemsModel from "../src/model/estimateItemsModel.js";
import EstimateModel from "../src/model/estimateModel.js";
import PayementModel from "../src/model/payementModel.js";
import CategoryModel from "../src/model/categoryModel.js";
import OderItemsModel from "../src/model/orderItemsModel.js";
import OderModel from "../src/model/orderModel.js";
import CartItemsModel from "../src/model/cartItemsModel.js";
import InterventionModel from "../src/model/interventionModel.js";
import TechnicianInterventionModel from "../src/model/technician_InterventionModel.js";
import ReportModel from "../src/model/reportModel.js";


sequelize.sync({alter: true}).then(() => {
    console.log('Success Migration into my database',)
}).catch(error => console.log('Error Migration', error))