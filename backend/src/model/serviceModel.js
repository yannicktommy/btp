import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import dateExtension from "./dateExtension.js";


const   ServiceModel = sequelize.define('Service', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
   
    label: {
        type: DataTypes.STRING,
        allowNull: false
    },
   
...dateExtension
},
{
    timestamps: false,
    tableName: "services",
  
})



export default ServiceModel