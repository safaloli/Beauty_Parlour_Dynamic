const nodeMailer = require('nodemailer')
const { SMTPConfig } = require('../config/app.config')

class MailService {
    #transport

    constructor() {
        try {
            this.#transport = nodeMailer.createTransport({
                host: SMTPConfig.host,
                port: SMTPConfig.port,
                service: SMTPConfig.provider,
                auth: {
                    user: SMTPConfig.user,
                    pass: SMTPConfig.password,
                }
            })
            console.log("*** SMTP server connected ***")
        } catch (exception) {
            console.error("*** Error while connecting SMTP Server ***")
            throw ({
                code: 500,
                message: "SMTP server connection failed",
                status: "ERR_SMTP_CONNECT"
            })
        }
    }

    async sendEmail({ to, subject, message }) {
        try {
            return await this.#transport.sendMail({
                to: to,
                subject: subject,
                html: message,
                from: SMTPConfig.from
            })
        } catch (exception) {
            throw ({
                code: 500,
                message: "Email sending failed",
                status: "ERR_SENDING_EMAIL"
            })
        }
    }
}

module.exports = new MailService()