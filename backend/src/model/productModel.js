import {DataTypes} from "sequelize";
import sequelize from "../../config/orm_config.js";
import dateExtension from "./dateExtension.js";
import CategoryModel from "./categoryModel.js"
import FileModel from "./fileModel.js";

const   ProductModel = sequelize.define('Product', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
   
    categoryint: {
        type: DataTypes.INTEGER,
        references: {
            model: CategoryModel,
            key: 'id'
        },
        allowNull: true,
    },
     profile: {
            type: DataTypes.INTEGER,
            references: {
                model: FileModel,
                key: 'id'
            },
            allowNull: true,
        },

    label: {
        type: DataTypes.STRING,
        allowNull: false
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    quantity: {
        type: DataTypes.SMALLINT,
        allowNull: false
    },
   
...dateExtension
},
{
    timestamps: false,
    tableName: "products",
  
})

CategoryModel.hasMany(ProductModel,{foreignKey: 'categoryint'})
ProductModel.belongsTo(CategoryModel, {foreignKey: 'categoryint'})

FileModel.hasMany(ProductModel,{foreignKey: 'profile'})
ProductModel.belongsTo(FileModel, {foreignKey: 'profile'})

export default ProductModel