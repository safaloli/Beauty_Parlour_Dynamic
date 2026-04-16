const RandomStringGenerator = (length = 100) => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ01234567890"
    const len = chars.length
    let random = ""

    for (let i = 0; i < length; i++) {
        // random chars pick
        const posn = Math.ceil(Math.random() * (len - 1))
        random += chars[posn]
    }

    return random
}

module.exports = {
    RandomStringGenerator
}