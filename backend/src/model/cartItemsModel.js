import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import dateExtension from "./dateExtension.js";
import CartModel from "./cartModel.js"
import ProductModel from "./productModel.js"

const   CartItemsModel = sequelize.define('CartItem', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    quantity: {
        type: DataTypes.SMALLINT,
        allowNull: false
    },
   
    cartint: {
        type: DataTypes.INTEGER,
        references: {
            model: CartModel,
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
    tableName: "cartitems",
  
})

CartModel.hasMany(CartItemsModel,{foreignKey: 'cartint'})
CartItemsModel.belongsTo(CartModel, {foreignKey: 'cartint'})

ProductModel.hasMany(CartItemsModel,{foreignKey: 'productint'})
CartItemsModel.belongsTo(ProductModel, {foreignKey: 'productint'})

export default CartItemsModel