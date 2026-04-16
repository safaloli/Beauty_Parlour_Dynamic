const { Sequelize } = require('sequelize')
const { DbConfig, AppConfig } = require('./app.config')
const { Environment } = require('./constants')

const sequelize = new Sequelize(DbConfig.pg.dbName, DbConfig.pg.username, DbConfig.pg.password, {
    dialect: 'postgres',
    logging: false,
    host: DbConfig.pg.host,
    port: DbConfig.pg.port
})

const sqlInit = async () => {
    try {
        await sequelize.authenticate()
        console.log("*** Sql Connection has been established successfully. *** ")

        // if (AppConfig.nodeEnv === Environment.DEVELOPMENT) {
        //     await sequelize.sync({ alter: true })
        // } else {
        //     await sequelize.sync()
        // }
    } catch (exception) {
        console.log("Error establishing sql connection : ", exception)
        // throw ({ code: 500, message: "Error establishing sql connection", status: "SQL_CONNECTION_ERR" })
    }
}

module.exports = {
    sequelize,
    sqlInit
}

