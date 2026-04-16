const { DataTypes } = require('sequelize')
const { sequelize } = require('../config/sequelize.config')
const { Status } = require('../config/constants')

const SettingsModel = sequelize.define("settings", {
    id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
    },
    category: {
        type: DataTypes.ENUM(
            "general",
            "location",
            "seo",
            "maintenance",
            "appearance",
            "social media"
        ),
        allowNull: false
    },
    key: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    value: {
        type: DataTypes.JSON,
        allowNull: true,
    },
    description: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: Status.ACTIVE
    },
}, {
    timestamps: true,
    paranoid: true,
    indexes: [
        {
            unique: true,
            fields: ["category", "key"]
        }
    ]
})


module.exports = SettingsModel