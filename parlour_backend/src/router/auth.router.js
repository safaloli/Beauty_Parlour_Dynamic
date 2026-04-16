const authCtrl = require('../controller/auth.controller')
const { RegisterDTO, LoginDTO } = require('../dto/auth.dto')
const bodyValidator = require('../middleware/validator.middleware')
const uploader = require('../middleware/uploader.middleware')
const loginCheck = require('../middleware/auth.middleware')

const authRouter = require('express').Router()

// register user
authRouter.post('/register', uploader().single('image'), bodyValidator(RegisterDTO), authCtrl.registerUser)

// activate user
authRouter.get('/activate/:token', authCtrl.activateUser)
authRouter.get('/reactivate/:token', authCtrl.resendActivationLink)

// Login
authRouter.post('/login', bodyValidator(LoginDTO), authCtrl.loginUser)
authRouter.get('/me', loginCheck(), authCtrl.getLoggedInUserProfile)

// edit user
authRouter.patch('/edit-user/:userId', uploader().single('image'), loginCheck(), authCtrl.updateUserProfile)

// logout
authRouter.post('/logout', loginCheck(), authCtrl.logoutUser)

module.exports = authRouter