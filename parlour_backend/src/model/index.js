const { AppConfig } = require('../config/app.config')
const { Environment } = require('../config/constants')
const { sequelize } = require('../config/sequelize.config')

const UserModel = require('./User.model')
const SessionModel = require('./Session.model')
const SettingsModel = require('./Settings.model')


UserModel.hasMany(SessionModel, {
    foreignKey: "userId",
    as: "sessions"
})

SessionModel.belongsTo(UserModel, {
    foreignKey: "userId",
    as: "user"
})


const init = async () => {
    try {
        if (AppConfig.nodeEnv === Environment.DEVELOPMENT) {
            await sequelize.sync({ alter: true })
            console.log("All tables are synced")
        } else {
            await sequelize.sync()
        }
    } catch (err) {
        console.error('Database sync error:', err)
        throw err
    }
}
init()

module.exports = {
    UserModel,
    SessionModel,
    SettingsModel
}