const bcrypt = require('bcryptjs')
const { Status, UserRoles } = require('../config/constants')
const { RandomStringGenerator } = require('../utilities/helpers')
const { UserModel } = require('../model')
const { AppConfig } = require('../config/app.config')
const mailerService = require('./mailer.service')
const cloudinaryService = require('./cloudinary.service')

const emailCss = `<style>
                    /* Reset */
                    body, html {
                        margin: 0;
                        padding: 0;
                        font-family: 'Manrope', sans-serif;
                        background-color: #f9f9f9;
                    }

                    /* Container */
                    .email-wrapper {
                        width: 100%;
                        display: flex;
                        justify-content: center;
                        background-color: #f9f9f9;
                        padding: 2rem 0;
                    }

                    .email-card {
                        background-color: #ffffff;
                        border-radius: 1.5rem;
                        max-width: 600px;
                        width: 90%;
                        padding: 2rem;
                        margin: auto;
                        box-shadow: 0 10px 25px rgba(123, 85, 75, 0.08);
                    }

                    .header {
                        text-align: center;
                        font-family: 'Noto Serif', serif;
                        font-size: 1.8rem;
                        color: #000000; 
                        margin-bottom: 1rem;
                    }

                    .subheader {
                        text-align: center;
                        font-size: 1rem;
                        color: #6f5957; /* Primary */
                        margin-bottom: 2rem;
                    }

                    .content {
                        font-size: 1rem;
                        color: #1a1c1c; /* On-surface */
                        line-height: 1.6;
                        text-align: center;
                    }

                    .activation-button {
                        display: inline-block;
                        margin: 2rem 0;
                        padding: 0.8rem 2rem;
                        background: #735c00;
                        color: white;
                        font-weight: 600;
                        font-family: 'Plus Jakarta', sans-serif;
                        font-size: 1rem;
                        text-decoration: none;
                        border-radius: 1rem;
                        transition: transform 0.2s;
                    }

                    .activation-button:hover {
                        transform: scale(1.05);
                    }

                    .footer {
                        font-size: 0.85rem;
                        color: #4f4443; /* Surface variant */
                        text-align: center;
                        margin-top: 2rem;
                    }

                    .highlight {
                        color: #D4AF37; /* Accent Gold */
                        font-weight: bold;
                    }

                    /* Mobile */
                    @media screen and (max-width: 480px) {
                        .email-card {
                            padding: 1.5rem;
                        }

                        .header {
                            font-size: 1.5rem;
                        }

                        .activation-button {
                            width: 100%;
                            padding: 1rem 0;
                        }
                    }
                </style>`

class UserService {
    async transformForUserCreate(req) {
        try {
            const data = req.body
            if (req.file) {
                data.image = await cloudinaryService.uploadSingleFile(
                    req.file.path,
                    "/users"
                )
            }
            // salt rounds = 12. repeat hashing 12 times
            data.password = bcrypt.hashSync(data.password, 12)

            // activation step
            data.status = Status.INACTIVE
            data.activationToken = RandomStringGenerator()
            data.expiryTime = new Date(Date.now() + 86400000)

            return data

        } catch (exception) {
            throw (exception)
        }
    }

    async transformForUserUpdate(req) {
        try {
            const data = req.body
            if (req.file) {
                data.image = await cloudinaryService.uploadSingleFile(
                    req.file.path,
                    "/users"
                )
            }
            // salt rounds = 12. repeat hashing 12 times
            if (data.password) {
                data.password = bcrypt.hashSync(data.password, 12)
            }

            // only for admin
            if (req.loggedInUser.role === UserRoles.ADMIN &&
                req.loggedInUser.role === UserRoles.SUPERADMIN) {
                delete data.status
            }

            return data
        } catch (exception) {
            throw exception
        }
    }

    async createUser(data) {
        try {
            const userObj = await UserModel.create(data)
            return userObj
        } catch (exception) {
            throw (exception)
        }
    }

    async sendActivationEmail(userObj) {
        try {
            return await mailerService.sendEmail({
                to: userObj.email,
                subject: "Activate your account",
                message: `
                    <!DOCTYPE html>
                    <html lang="en">
                        <head>
                            <meta charset="UTF-8">
                            <meta name="viewport" content="width=device-width, initial-scale=1.0">
                            <title>Activate Your Account</title>
                            ${emailCss}
                        </head>
                        <body>
                            <div class="email-wrapper" style="justify-content: center !important;">
                                <div class="email-card" >
                                    <div class="header">Welcome to <span class="highlight">New Jashmine Beauty Parlour</span></div>
                                    <div class="subheader">Activate your account to get started</div>

                                    <div class="content">
                                        Hello <strong>${userObj.name}</strong>,<br><br>
                                        Thank you for signing up! To complete your registration and start using your account, please click the button below to activate your account:
                                    </div>

                                    <div style="text-align:center;">
                                        <a href="${AppConfig.appUrl}/auth/activate/${userObj.activationToken}" class="activation-button" style="color:#fff;">Activate Account</a>
                                    </div>

                                    <div class="content">
                                        If the button doesn’t work, copy and paste the following link into your browser:<br>
                                        <a href="${AppConfig.appUrl}/auth/activate/${userObj.activationToken}" style="color:#735c00;">${AppConfig.appUrl}/auth/activate/${userObj.activationToken}</a>
                                    </div>

                                    <div class="footer">
                                        &copy; ${new Date().getFullYear()} Your Beauty Parlour. All rights reserved.<br>
                                        If you did not sign up for this account, please ignore this email.
                                    </div>
                                </div>
                            </div>
                        </body>
                    </html>
                `
            })
        } catch (exception) {
            throw (exception)
        }
    }

    async sendReactivationEmail(userObj) {
        try {
            return await mailerService.sendEmail({
                to: userObj.email,
                subject: "Reactivate your account",
                message: `
                    <!DOCTYPE html>
                    <html lang="en">
                        <head>
                            <meta charset="UTF-8">
                            <meta name="viewport" content="width=device-width, initial-scale=1.0">
                            <title>Activate Your Account</title>
                            ${emailCss}
                        </head>
                        <body>
                            <div class="email-wrapper" style="justify-content: center !important;">
                                <div class="email-card" >
                                    <div class="header">Welcome to <span class="highlight">New Jashmine Beauty Parlour</span></div>
                                    <div class="subheader">Reactivate your account to get started</div>

                                    <div class="content">
                                        Hello <strong>${userObj.name}</strong>,<br><br>
                                        Thank you for signing up! To complete your registration and start using your account, please click the button below to activate your account:
                                    </div>

                                    <div style="text-align:center;">
                                        <a href="${AppConfig.appUrl}/auth/reactivate/${userObj.activationToken}" class="activation-button" style="color:#fff;">Activate Account</a>
                                    </div>

                                    <div class="content">
                                        If the button doesn’t work, copy and paste the following link into your browser:<br>
                                        <a href="${AppConfig.appUrl}/auth/reactivate/${userObj.activationToken}" style="color:#735c00;">${AppConfig.appUrl}/auth/reactivate/${userObj.activationToken}</a>
                                    </div>

                                    <div class="footer">
                                        &copy; ${new Date().getFullYear()} Your Beauty Parlour. All rights reserved.<br>
                                        If you did not sign up for this account, please ignore this email.
                                    </div>
                                </div>
                            </div>
                        </body>
                    </html>
                `
            })
        } catch (exception) {
            throw (exception)
        }
    }

    getPublicProfileFromUser(userObj) {
        return {
            id: userObj.id,
            name: userObj.name,
            email: userObj.email,
            role: userObj.role,
            address: userObj.address,
            phone: userObj.phone,
            image: userObj.image,
            status: userObj.status,
            createdAt: userObj.createdAt,
            updatedAt: userObj.updatedAt
        }
    }

    async getSingleUserByFilter(filter) {
        try {
            const userDetail = await UserModel.findOne({
                where: filter
            })
            return userDetail
        } catch (exception) {
            throw (exception)
        }
    }

    async updateSingleUserByFilter(filter, data) {
        try {
            const [row, [updatedUser]] = await UserModel.update(
                data,
                { where: filter, returning: true }
            )
            console.log(updatedUser)
            return updatedUser
        } catch (exception) {
            throw (exception)
        }
    }

}

module.exports = new UserService()