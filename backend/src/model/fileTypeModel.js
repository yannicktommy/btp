import sequelize from "../../config/orm_config.js";
import {DataTypes} from "sequelize";
import dateExtension from "./dateExtension.js";

const FileTypeModel = sequelize.define("FileType", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    extensions: {
        type: DataTypes.JSON,
        allowNull: false,
        default: []
    },
    ...dateExtension
},{
    tableName: "file_types",
    timestamps: true
})

export default FileTypeModel