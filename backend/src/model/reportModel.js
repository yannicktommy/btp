import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import dateExtension from "./dateExtension.js";
import InterventionModel from "./interventionModel.js"

const   ReportModel = sequelize.define('Report', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
   
    interventionint: {
        type: DataTypes.INTEGER,
        references: {
            model: InterventionModel,
            key: 'id'
        },
        allowNull: true,
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false
    },
   
...dateExtension
},
{
    timestamps: false,
    tableName: "reports",
  
})

InterventionModel.hasMany(ReportModel,{foreignKey: 'interventionint'})
ReportModel.belongsTo(InterventionModel, {foreignKey: 'interventionint'})

export default ReportModel