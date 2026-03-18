import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import dateExtension from "./dateExtension.js";
import FileTypeModel from "./fileTypeModel.js";

const FileModel = sequelize.define('File', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
       },
        file_type: {
            type: DataTypes.INTEGER,
            references: {
                model: FileTypeModel,
                key: "id"
            }
        },
        filename: {
            type: DataTypes.STRING,
            allowNull: false
        },
        path: {
            type: DataTypes.STRING,
            allowNull: false
        },
        mimetype: {
            type: DataTypes.STRING,
            allowNull: false
        },
        size: {
            type: DataTypes.FLOAT,
            allowNull: false
        },
        ...dateExtension
    },
    {
        timestamps: false,
        tableName: "files",
        hooks:{
 afterCreate:async(file)=>{

    file.path  = `http://localhost:${process.env.PORT}/api${file.path}`
 }
        }
    });

FileTypeModel.hasMany(FileModel, {foreignKey: "file_type"})
FileModel.belongsTo(FileTypeModel, {foreignKey: "file_type"})

export default FileModel