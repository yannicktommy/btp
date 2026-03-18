import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import dateExtension from "./dateExtension.js";
import UserModel from "./userModel.js";
import InterventionModel from "./interventionModel.js";

const TechnicianInterventionModel = sequelize.define('TechnicianIntervention', {

    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
   
    technicianint: {
        type: DataTypes.INTEGER,
        references: {
            model: UserModel,
            key: 'id'
        },
        allowNull: true,
    },
  
    interventionint: {
        type: DataTypes.INTEGER,
        references: {
            model: InterventionModel,
            key: 'id'
        },
        allowNull: true,
    },
  
   
   
...dateExtension
},
{
    timestamps: false,
    tableName: "techinicianintervention",
   
})

UserModel.hasMany(TechnicianInterventionModel,{foreignKey: 'technicianint'})
TechnicianInterventionModel.belongsTo(UserModel, {foreignKey: 'technicianint'})

InterventionModel.hasMany(TechnicianInterventionModel,{foreignKey: 'interventionint'})
TechnicianInterventionModel.belongsTo(InterventionModel, {foreignKey: 'interventionint'})

export default TechnicianInterventionModel