const Joi = require('joi')

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W@_-]).{8,25}$/
const phoneRegex = /^(?:\+977[\s-]?|977[\s-]?)?(98|97|96|91)[\s-]?\d{2}[\s-]?\d{3}[\s-]?\d{3}$/

const LoginDTO = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
})

const RegisterDTO = Joi.object({
    name: Joi.string().min(2).max(50).required().messages({
        "string.min": "Name should be of atleast 2 character long",
        "string.max": "Name should be of less than or equal to 50 character"
    }),
    email: Joi.string().email().required(),
    password: Joi.string().regex(passwordRegex).required().messages({
        "string.pattern.base": "Password must contain at least 1 small letter, 1 capital letter, 1 number, 1 special character and should be of 8-25 character long"
    }),
    confirmPassword: Joi.string().valid(Joi.ref("password")).required(),
    address: Joi.string().allow(null).optional().default(null),
    phone: Joi.string().regex(phoneRegex).required().messages({
        "string.pattern.base": "Should only support mobile number from Nepal"
    }),
    image: Joi.string().allow(null, "").optional().default(null),
    role: Joi.string().regex(/^(admin|customer)$/).default("customer").messages({
        "string.pattern.base": "Role must be either 'admin' or 'customer'"
    }),
})


module.exports = {
    LoginDTO,
    RegisterDTO
}