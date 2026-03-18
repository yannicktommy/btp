import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import UserModel from "./userModel.js";
import dateExtension from "./dateExtension.js";
import OderModel from "./orderModel.js"
import ProductModel from "./productModel.js";

const   OderItemsModel = sequelize.define('OderItem', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    quantity: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    price: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
   
   
    oderint: {
        type: DataTypes.INTEGER,
        references: {
            model: OderModel,
            key: 'id'
        },
        allowNull: true,
    },
    productint: {
        type: DataTypes.INTEGER,
        references: {
            model: ProductModel,
            key: 'id'
        },
        allowNull: true,
    },
   
...dateExtension
},
{
    timestamps: false,
    tableName: "orderitems",
  
})

OderModel.hasMany(OderItemsModel,{foreignKey: 'oderint'})
OderItemsModel.belongsTo(OderModel, {foreignKey: 'oderint'})

ProductModel.hasMany(OderItemsModel,{foreignKey: 'productint'})
OderItemsModel.belongsTo(ProductModel, {foreignKey: 'productint'})

export default OderItemsModel