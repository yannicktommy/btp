import {DataTypes, Sequelize} from "sequelize";

const dateExtension = {
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue:  Sequelize.literal('CURRENT_TIMESTAMP')
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue:  Sequelize.literal('CURRENT_TIMESTAMP')
    }
}

export default dateExtension