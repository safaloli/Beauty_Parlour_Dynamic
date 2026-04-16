const { SettingsModel } = require("../model")
const cloudinaryService = require("./cloudinary.service")

class SettingsService {
    async transformForSettingUpdate(req) {
        try {
            const data = req.body

            if (req.file && (data.key === "logo" || data.key == "favicon")) {
                data.value = await cloudinaryService.uploadSingleFile(req.file.path, "/settings")

                const prevSetting = await this.getSingleRowByFilter({
                    category: data.category,
                    key: data.key
                })

                await this.removeSingleFile(prevSetting.value.publicId)
            }

            return data
        } catch (exception) {
            throw exception
        }
    }
    async updateSetting(data) {
        try {
            const [setting, created] = await SettingsModel.upsert(
                data,
                {
                    returning: true
                }
            )

            return setting

        } catch (exception) {
            throw exception
        }
    }

    async getAllRows(filter) {
        try {
            return await SettingsModel.findAll()

        } catch (exception) {
            throw exception
        }
    }

    async removeSingleFile(publicId) {
        try {
            if (!publicId) {
                throw { code: 500, message: "Public is missing", status: "PUBLIC_ID_MISSING_ERR" }
            }

            await cloudinaryService.removeSingleFile(publicId)
        } catch (exception) {
            throw exception
        }
    }
}

module.exports = new SettingsService()