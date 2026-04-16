const http = require('http')
const app = require('./src/config/express.config')
const { AppConfig } = require('./src/config/app.config')

// server instance adding express application
const server = http.createServer(app)

const HOST = "localhost"
const PORT = AppConfig.port

// listen
server.listen(PORT, (err) => {
    try {
        console.log("==> Server is running on PORT : ", PORT)
    } catch (exception) {
        console.log("*** Error while running server in PORT : ", PORT)
    }
})