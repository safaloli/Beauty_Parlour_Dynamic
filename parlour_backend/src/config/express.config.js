const express = require('express')
const mainRouter = require('../router/router')
const errorHandler = require('../middleware/error-handler.middleware')
const { sqlInit } = require('./sequelize.config')
const helmet = require('helmet')
const cors = require('cors')
const { rateLimit } = require('express-rate-limit')
const { AppConfig } = require('./app.config')

// db load
sqlInit()

const app = express()
const rateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
})

app.use(cors({
    origin: AppConfig.frontendUrl,
    credentials: true
}))

// app.use(rateLimiter)
app.use(helmet())
app.use(express.json({ limit: '5mb' })) // headers

// url encoded
app.use(express.urlencoded({ limit: '5mb' }))

// routing
app.use('/api/v1', mainRouter)

app.use((req, res, next) => {
    next({ code: 404, message: "Path not found", status: "NOT_FOUND_ERR" })
})

app.use(errorHandler)

module.exports = app