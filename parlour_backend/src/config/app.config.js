const { Environment } = require('./constants')

require('dotenv').config()


const AppConfig = {
    port: process.env.PORT || 3000,
    nodeEnv: process.env.NODE_ENV || Environment.DEVELOPMENT,
    appUrl: process.env.APP_URL || 'http://localhost:3000/api/v1',
    frontendUrl: process.env.FRONTEND_URL,
    jwtSecret: process.env.JWT_SECRET
}

const DbConfig = {
    pg: {
        host: process.env.PG_DB_HOST,
        port: process.env.PG_DB_PORT,
        dbName: process.env.PG_DB_NAME,
        username: process.env.PG_DB_USERNAME,
        password: process.env.PG_DB_USER_PASSWORD,
    }
}

const SMTPConfig = {
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    provider: process.env.SMTP_PROVIDER,
    user: process.env.SMTP_USER,
    password: process.env.SMTP_PASS,
    from: process.env.SMTP_FROM_ADDRESS
}

const CloudinaryConfig = {
    cloudName: process.env.CLOUDINARY_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET
}

module.exports = {
    AppConfig,
    DbConfig,
    SMTPConfig,
    CloudinaryConfig
}