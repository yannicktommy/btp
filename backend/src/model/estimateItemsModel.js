import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import dateExtension from "./dateExtension.js";
import EstimateModel from "./estimateModel.js"
import ProductModel from "./productModel.js"
const   EstimateItemsModel = sequelize.define('EstimateItem', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
   
    estimateint: {
        type: DataTypes.INTEGER,
        references: {
            model: EstimateModel,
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

    quantity: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
   
...dateExtension
},
{
    timestamps: false,
    tableName: "estimateitems",
  
})

EstimateModel.hasMany(EstimateItemsModel,{foreignKey: 'estimateint'})
EstimateItemsModel.belongsTo(EstimateModel, {foreignKey: 'estimateint'})

ProductModel.hasMany(EstimateItemsModel,{foreignKey: 'productint'})
EstimateItemsModel.belongsTo(EstimateItemsModel, {foreignKey: 'productint'})

export default EstimateItemsModel