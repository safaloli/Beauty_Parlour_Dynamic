const { AppConfig } = require("../config/app.config")
const { UserRoles } = require("../config/constants")
const { sessionService } = require("../services")
const jwt = require('jsonwebtoken')

module.exports = (role = null) => {
    return async (req, res, next) => {
        try {
            let token = req.headers["authorization"]
            if (!token) {
                next({ code: 401, message: "Token is empty", status: "EMPTY_TOKEN_ERR" })
            } else {
                token = token.replace("Bearer ", "")
                const sessionDetail = await sessionService.getSingleRowByFilter({ token: token })
                // check session    
                if (!sessionDetail) {
                    next({ code: 404, message: "Token not found...", status: "TOKEN_NOT_FOUND_ERR" })
                } else {
                    // session found
                    // token verify
                    jwt.verify(token, AppConfig.jwtSecret)
                    req.loggedInUser = sessionDetail.user
                    // role based access
                    if (
                        role === null ||
                        sessionDetail.user.role === UserRoles.SUPERADMIN ||
                        role && role.includes(sessionDetail.user.role)
                    ) {
                        next()
                    } else {
                        // access denied
                        next({
                            code: 403,
                            message: "Access denied",
                            status: "ACCESS_DENIED_ERR"
                        })
                    }
                }
            }

        } catch (exception) {
            next({
                code: 401,
                message: exception.message,
                status: "AUTH_ERR"
            })
        }
    }
}