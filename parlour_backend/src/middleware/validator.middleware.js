// validation of req.body

module.exports = (schema) => {
    return async (req, res, next) => {
        try {
            const data = req.body

            if (!data) {
                next({ code: 422, message: "Empty payload...", status: "EMPTY_PAYLOAD_ERR" })
            }

            await schema.validateAsync(data, { aboortEarly: true })

            next()
        } catch (exception) {
            let errBag = {}
            if (exception.details) {
                exception.details.map((error) => {
                    let field = error.path.pop()
                    errBag[field] = error.message
                })
            }

            next({ code: 400, message: "Validation Failed", status: "VALIDATION_FAILED", details: errBag })
        }
    }
}