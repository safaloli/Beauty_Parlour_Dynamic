const settingsRouter = require('express').Router()
const settingsCtrl = require('../controller/settings.controller')
const { SettingsDTO } = require('../dto/settings.dto')
const bodyValidator = require('../middleware/validator.middleware')
const loginCheck = require('../middleware/auth.middleware')
const uploader = require('../middleware/uploader.middleware')


// update setting
settingsRouter.patch('/update', loginCheck(), uploader().single('image'), bodyValidator(SettingsDTO), settingsCtrl.updateSetting)

// get setting by category
settingsRouter.get("/all", loginCheck(), settingsCtrl.getAllSettings)

module.exports = settingsRouter