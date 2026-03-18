import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import dateExtension from "./dateExtension.js";

const   DomainModel = sequelize.define('Domain', {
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
    tableName: "domains",
  
})


export default DomainModel