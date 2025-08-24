import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import mongoose from 'mongoose'
import jwt from 'jsonwebtoken'

const login_route = express.Router()

login_route.post('/', async (req, res) => {
    const recieved_username = req.body.Username
    const recieved_password = req.body.Password
    const User = mongoose.connection.collection('Users')
    const matched_user = await User.findOne({ username: recieved_username })

    if (!matched_user) {
        return res.status(404).json({ error: "user not found" })
    }

    if (recieved_password !== matched_user.password) {
        return res.status(404).json({ error: "incorrect password" })
    }

    const token = jwt.sign({ recieved_username }, process.env.JWT_SECRET, { expiresIn: "1h" })

    res.json(token)
})

export default login_route
