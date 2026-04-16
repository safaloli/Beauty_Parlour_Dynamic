const authRouter = require('./auth.router')
const settingsRouter = require('./settings.router')


const mainRouter = require('express').Router()

mainRouter.use('/auth', authRouter)
mainRouter.use('/settings', settingsRouter)

module.exports = mainRouter