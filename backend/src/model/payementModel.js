import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import dateExtension from "./dateExtension.js";

const   PayementModel = sequelize.define('Payement', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
   
    amount: {
        type: DataTypes.STRING,
        allowNull: false
    },
   
...dateExtension
},
{
    timestamps: false,
    tableName: "payements",
  
})


export default PayementModel