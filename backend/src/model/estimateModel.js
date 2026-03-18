import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import dateExtension from "./dateExtension.js";
import ProblemModel from "./problemModel.js"
import  PayementModel from "./payementModel.js"

const   EstimateModel = sequelize.define('Estimate', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
   
    problemint: {
        type: DataTypes.INTEGER,
        references: {
            model: ProblemModel,
            key: 'id'
        },
        allowNull: true,
    },
    payementint: {
        type: DataTypes.INTEGER,
        references: {
            model: PayementModel,
            key: 'id'
        },
        allowNull: true,
    },

    workforce: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
   
    totalamount: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
   
...dateExtension
},
{
    timestamps: false,
    tableName: "estimates",
  
})

PayementModel.hasMany(EstimateModel,{foreignKey: 'payementint'})
EstimateModel.belongsTo(PayementModel, {foreignKey: 'payementint'})


ProblemModel.hasMany(EstimateModel,{foreignKey: 'problemint'})
EstimateModel.belongsTo(ProblemModel, {foreignKey: 'problemint'})

export default EstimateModel