import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import UserModel from "./userModel.js";
import dateExtension from "./dateExtension.js";

const   CartModel = sequelize.define('Cart', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
   
    userint: {
        type: DataTypes.INTEGER,
        references: {
            model: UserModel,
            key: 'id'
        },
        allowNull: true,
    },
   
...dateExtension
},
{
    timestamps: false,
    tableName: "carts",
  
})

UserModel.hasMany(CartModel,{foreignKey: 'userint'})
CartModel.belongsTo(UserModel, {foreignKey: 'userint'})

export default CartModel