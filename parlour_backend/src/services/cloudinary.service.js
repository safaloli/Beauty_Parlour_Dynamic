const cloudinary = require('cloudinary').v2
const { CloudinaryConfig } = require('../config/app.config')
const fs = require('fs')

class CloudinaryService {
    constructor() {
        cloudinary.config({
            cloud_name: CloudinaryConfig.cloudName,
            api_key: CloudinaryConfig.apiKey,
            api_secret: CloudinaryConfig.apiSecret
        })
    }

    async uploadSingleFile(filepath, dir = "/") {
        try {
            const { public_id, secure_url } = await cloudinary.uploader.upload(filepath, {
                folder: "/beauty-parlour" + dir,
                unique_filename: true
            })

            const optimizedUrl = cloudinary.url(public_id, {
                transformation: [
                    { fetch_format: "auto", quality: "auto" },
                    { crop: "auto", gravity: "auto", width: 500, height: 500 }
                ]
            })

            return ({
                publicId: public_id,
                secureUrl: secure_url,
                optimizedUrl: optimizedUrl
            })
        } catch (exception) {
            throw { code: 500, message: "File upload failed in cloudinary", status: "CLOUDINARY_FILE_UPLOAD_ERR" }
        } finally {
            // delete temp file
            if (fs.existsSync(filepath)) {
                fs.unlinkSync(filepath)
            }
        }
    }

    async removeSingleFile(publicId) {
        try {
            if (!publicId) {
                throw { code: 404, message: "Public Id is required", status: "PUBLIC_ID_EMPTY_ERR" }
            }

            await cloudinary.uploader.destroy(publicId)
        } catch (exception) {
            console.log(exception)
            throw { code: 500, message: exception.message, status: "CLOUDINARY_DELETE_ERR" }
        }
    }
}

module.exports = new CloudinaryService()