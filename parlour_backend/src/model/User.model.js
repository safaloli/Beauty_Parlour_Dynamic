const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/sequelize.config");
const { Status, UserRoles } = require("../config/constants");

const UserModel = sequelize.define("users", {
    id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: {
                msg: "Name is required."
            }
        }
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    address: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    image: {
        type: DataTypes.JSON,
        allowNull: true
    },
    role: {
        type: DataTypes.ENUM(...Object.values(UserRoles)),
        allowNull: false,
        defaultValue: UserRoles.CUSTOMER
    },
    status: {
        type: DataTypes.ENUM(...Object.values(Status)),
        allowNull: false,
        defaultValue: Status.INACTIVE
    },
    activationToken: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    expiryTime: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    createdBy: {
        type: DataTypes.STRING,
        allowNull: true
    },
    updatedBy: {
        type: DataTypes.STRING,
        allowNull: true
    },
}, {
    timestamps: true, // auto createAt and updatedAt
    paranoid: true, // soft delete
})

module.exports = UserModel