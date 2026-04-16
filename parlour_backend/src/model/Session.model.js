const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/sequelize.config");
const UserModel = require("./User.model");

const SessionModel = sequelize.define('sessions', {
    id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4
    },
    userId: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: UserModel,
            key: "id"
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    },
    token: {
        type: DataTypes.STRING,
        allowNull: false
    },
    devices: {
        type: DataTypes.ENUM("mobile", "web"),
        defaultValue: "web"
    },
}, {
    timestamps: true,
    paranoid: true
})

module.exports = SessionModel