const { settingsService } = require("../services")

class SettingsController {
    async getAllSettings(req, res, next) {
        try {
            const { category } = req.params
            const data = await settingsService.getAllRows(category)

            res.json({
                success: true,
                data
            })
        } catch (exception) {
            next(exception)
        }
    }

    async updateSetting(req, res, next) {
        try {
            const settingObj = await settingsService.transformForSettingUpdate(req)
            const setting = await settingsService.updateSetting(settingObj)

            res.json({
                data: setting,
                message: "Settings updated successfully",
                status: "OK"
            })
        } catch (exception) {
            next(exception)
        }
    }
}

module.exports = new SettingsController