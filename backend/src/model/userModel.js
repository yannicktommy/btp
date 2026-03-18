import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import FileModel from "./fileModel.js"
import dateExtension from "./dateExtension.js";
import {hashPassword}  from '../useFull/password.js'
import ROLES from "../../config/roles.js";


const UserModel = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    firstname: {
        type: DataTypes.STRING,
        allowNull: false
    },
    lastname: {
        type: DataTypes.STRING,
        allowNull: false
    },
  
    phone: {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true
    },
   
    gender: {
        type: DataTypes.CHAR,
        allowNull: false
    },
    status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
    code: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: true
    },
    profile: {
        type: DataTypes.INTEGER,
        references: {
            model: FileModel,
            key: 'id'
        },
        allowNull: true,
    },
    roles: {
        type: DataTypes.JSON,
        allowNull: false,
        defaultValue: [ROLES.ROLES_ADMIN]
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    expiredAt: {
        type: DataTypes.DATE,
        allowNull: true,
    },
...dateExtension
},
{
    timestamps: false,
    tableName: "users",
    defaultScope: {
        attributes: {exclude: ['password']}
    },
    scopes: {
        withPassword: {attributes: {include: ['password']}}
    },
    hooks: {
        beforeCreate: async (user, options) => {
            user.password = await hashPassword(user.password)
        },
        beforeUpdate: async (user, options) => {
            if (user && user.password) user.password = await hashPassword(user.password)
        },
        afterFind(result, options) {
            if (result) {
                if (Array.isArray(result)) {
                    result.forEach(user => {
                        if (user.roles && typeof user.roles === 'string') {
                            user.roles = JSON.parse(user.roles);
                        }
                    });
                } else {
                    if (result && result.roles && typeof result.roles === 'string') {
                        result.roles = JSON.parse(result.roles);
                    }
                }
            }
        },
        afterCreate(user, options) {
            if (user && user.roles && typeof user.roles === 'string') {
                user.roles = JSON.parse(user.roles);
            }
        },
        afterUpdate(user, options) {
            if (user && user.roles && typeof user.roles === 'string') {
                user.roles = JSON.parse(user.roles);
            }
        }
    }
})

FileModel.hasMany(UserModel,{foreignKey: 'profile'})
UserModel.belongsTo(FileModel, {foreignKey: 'profile'})

export default UserModel