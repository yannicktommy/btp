import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import dateExtension from "./dateExtension.js";
import ProblemModel from "./problemModel.js"




const   InterventionModel = sequelize.define('Intervention', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
   
    problemint: {
        type: DataTypes.INTEGER,
        references: {
            model: ProblemModel ,
            key: 'id'
        },
        allowNull: true,
    },
   
    status: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: false
    },

...dateExtension
},
{
    timestamps: false,
    tableName: "interventions",
  
})

ProblemModel.hasMany(InterventionModel,{foreignKey: 'problemint'})
InterventionModel.belongsTo(ProblemModel, {foreignKey: 'problemint'})

export default InterventionModel