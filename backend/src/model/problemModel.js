import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import UserModel from "./userModel.js";
import dateExtension from "./dateExtension.js";
import ServiceModel from "./serviceModel.js"
import DomainModel from "./domainModel.js"

const   ProbemModel = sequelize.define('Problem', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
   
    customerint: {
        type: DataTypes.INTEGER,
        references: {
            model: UserModel,
            key: 'id'
        },
        allowNull: true,
    },
    serviceint: {
        type: DataTypes.INTEGER,
        references: {
            model: ServiceModel,
            key: 'id'
        },
        allowNull: true,
    },
    domainint: {
        type: DataTypes.INTEGER,
        references: {
            model: DomainModel,
            key: 'id'
        },
        allowNull: true,
    },
    label: {
        type: DataTypes.STRING,
        allowNull: false
    },

    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
   
...dateExtension
},
{
    timestamps: false,
    tableName: "problems",
  
})

UserModel.hasMany(ProbemModel,{foreignKey: 'customerint'})
ProbemModel.belongsTo(UserModel, {foreignKey: 'customerint'})


ServiceModel.hasMany(ProbemModel,{foreignKey: 'serviceint'})
ProbemModel.belongsTo(ServiceModel, {foreignKey: 'serviceint'})


DomainModel.hasMany(ProbemModel,{foreignKey: 'domainint'})
ProbemModel.belongsTo(DomainModel, {foreignKey: 'domainint'})

export default ProbemModel