const { SessionModel, UserModel } = require("../model")

class SessionService {
    async storeSession(data) {
        try {
            const session = await SessionModel.create(data)
            return session
        } catch (exception) {
            throw (exception)
        }
    }

    async getSingleRowByFilter(filter) {
        try {
            const data = await SessionModel.findOne({
                where: filter,
                include: [
                    {
                        model: UserModel,
                        as: "user"
                    }
                ]
            })
            return data
        } catch (exception) {
            throw (exception)
        }
    }

    async deleteSingleRowByFilter(filter) {
        try {
            const row = await SessionModel.destroy({ where: filter })
        } catch (exception) {
            throw exception
        }
    }
}

module.exports = new SessionService()