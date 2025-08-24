import dotenv from 'dotenv'
dotenv.config()

import jwt from 'jsonwebtoken'

export default function Authentication(req, res, next) {
    const auth_token = req.headers.authorization
    if (!auth_token) {
        return res.status(401).json({ error: "Something Went Wrong , Please Log In Again" })
    }
    const auth_result = authCheck(auth_token)
    if (!auth_result) {
        return res.status(401).json({ error: "Something Went Wrong , Please Log In Again" })
    }
    next()
}


function authCheck(auth_token) {
    try {
        jwt.verify(auth_token, process.env.JWT_SECRET)
        return true
    } catch (error) {
        return false
    }
}

