import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import dateExtension from "./dateExtension.js";
import PayementModel from "./payementModel.js"
import UserModel from "./userModel.js";

const   OderModel = sequelize.define('Order', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    totaAmount: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    status: {
        type: DataTypes.STRING,
        allowNull: false
    },
   
    payementint: {
        type: DataTypes.INTEGER,
        references: {
            model: PayementModel,
            key: 'id'
        },
        allowNull: true,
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
    tableName: "oders",
  
})

PayementModel.hasMany(OderModel,{foreignKey: 'payementint'})
OderModel.belongsTo(PayementModel, {foreignKey: 'payementint'})

UserModel.hasMany(OderModel,{foreignKey: 'userint'})
OderModel.belongsTo(UserModel, {foreignKey: 'userint'})

export default OderModel