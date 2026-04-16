const { AppConfig } = require("../config/app.config")
const { Status } = require("../config/constants")
const { userService, sessionService } = require("../services")
const { RandomStringGenerator } = require("../utilities/helpers")
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const cloudinaryService = require("../services/cloudinary.service")


class AuthController {
    registerUser = async (req, res, next) => {
        try {
            // data mapping
            const data = await userService.transformForUserCreate(req)

            // db store 
            const userObj = await userService.createUser(data)

            // send email activation
            await userService.sendActivationEmail(userObj)

            res.json({
                data: userService.getPublicProfileFromUser(userObj),
                message: "You are now registered",
                status: "OK"
            })
        } catch (exception) {
            next(exception)
        }
    }

    loginUser = async (req, res, next) => {
        try {
            const { email, password } = req.body
            const userDetail = await userService.getSingleUserByFilter({
                email: email
            })

            // email verify
            if (!userDetail) {
                throw ({
                    code: 404,
                    message: "User not registered",
                    status: "USER_NOT_REGISTERED_ERR"
                })
            }
            // activation verify
            if (userDetail.status !== Status.ACTIVE) {
                throw ({
                    code: 422,
                    message: "Your account is not active yet",
                    status: "NOT_ACTIVATED_ERR"
                })
            }
            // password verify
            if (!bcrypt.compareSync(password, userDetail.password)) {
                throw ({
                    code: 422,
                    message: "Credentials doesnot match",
                    status: "CREDENTIAL_ERR"
                })
            }
            // TODO Otp implement

            // access to the platform
            const accessToken = jwt.sign(
                { sub: userDetail.id },
                AppConfig.jwtSecret,
                { expiresIn: '1d' }
            )

            const session = sessionService.storeSession({
                userId: userDetail.id,
                token: accessToken,
                device: "web"
            })

            res.json({
                data: {
                    token: accessToken,
                    sessionId: session.id
                },
                message: "You are logged in successfully",
                status: "LOGIN_SUCCESS"
            })

        } catch (exception) {
            next(exception)
        }
    }

    getLoggedInUserProfile = (req, res, next) => {
        res.json({
            data: req.loggedInUser,
            message: "Your Profile",
            status: "OK"
        })
    }

    activateUser = async (req, res, next) => {
        try {
            const { token } = req.params
            const userDetail = await userService.getSingleUserByFilter({
                activationToken: token
            })

            if (!userDetail) {
                res.redirect(`${AppConfig.appUrl}/?status=error&msg=Token does not associate with any user`)
            } else {
                const today = Date.now()
                if (today > userDetail.expiryTime) {
                    res.redirect(`${AppConfig.appUrl}/?status=error&msg=Activation link is expired. Please request another link`)
                } else {
                    // user found
                    const activationBody = {
                        activationToken: null,
                        expiryTime: null,
                        status: Status.ACTIVE
                    }
                    // user update
                    await userService.updateSingleUserByFilter(
                        { id: userDetail.id },
                        activationBody
                    )

                    res.redirect(`${AppConfig.appUrl}/?status=activationSuccess&msg=Your account has been activated successfully`)
                }
            }


        } catch (exception) {
            // console.error(exception)
            res.redirect(`${AppConfig.appUrl}/?status=error&msg=Activation Failed`)
            // next(exception)
        }
    }

    resendActivationLink = async (req, res, next) => {
        try {
            const { token } = req.params
            const userDetail = await userService.getSingleUserByFilter({
                activationToken: token
            })
            // user  not found
            if (!userDetail) {
                res.redirect(`${AppConfig.appUrl}/?status=error&msg=Token doesnot associate with any user`)
            } else {
                const today = Date.now()
                if (today < userDetail.expiryTime) {
                    res.redirect(`${AppConfig.appUrl}/?status=error&msg=The activation link is still valid. Please check your email and use the activation link to activate your account.`)
                } else {
                    // user found 
                    const activationBody = {
                        activationToken: RandomStringGenerator(),
                        expiryTime: new Date(Date.now() + 86400000),
                        status: Status.INACTIVE
                    }
                    // user update
                    const userObj = await userService.updateSingleUserByFilter(
                        { id: userDetail.id },
                        activationBody
                    )
                    // send mail
                    await userService.sendReactivationEmail(userObj)

                    res.redirect(`${AppConfig.appUrl}/?status=success&msg=Reactivation link has been sent to your registered email`)
                }
            }
        } catch (exception) {
            console.error(exception)
            next(exception)
        }
    }

    updateUserProfile = async (req, res, next) => {
        try {
            const { userId } = req.params
            const data = await userService.transformForUserUpdate(req)
            const userObj = await userService.updateSingleUserByFilter({ id: userId }, data)

            await cloudinaryService.removeSingleFile(req.loggedInUser.image?.publicId)

            res.json({
                data: userService.getPublicProfileFromUser(userObj),
                message: "Profile updated successfully",
                status: "OK"
            })
        } catch (exception) {
            next(exception)
        }
    }

    logoutUser = async (req, res, next) => {
        try {
            let token = req.headers["authorization"]
            token = token.replace('Bearer ', "")

            await sessionService.deleteSingleRowByFilter({
                token: token
            })

            res.json({
                data: null,
                message: "Logout successful",
                status: "OK"
            })
        } catch (exception) {
            next(exception)
        }
    }
}

module.exports = new AuthController