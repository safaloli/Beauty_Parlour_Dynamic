const Joi = require('joi')

const SettingsDTO = Joi.object({
    category: Joi.string().min(2).required(),
    key: Joi.string().min(2).required(),
    value: Joi.object().allow(null, "").default(null).optional(),
    description: Joi.string().min(2).allow(null, "").default(null).optional(),
    status: Joi.string().regex(/^(active|inactive)$/).default("active").optional(),
})

module.exports = { SettingsDTO }