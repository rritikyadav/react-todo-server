import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import route from './routes/route.js';
import login_route from './routes/login.js'
import ConnectDB from './Db/db.js'

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use('/todo', route);
app.use('/login', login_route)

ConnectDB()
    .then(() => {
        app.listen(port, () => {
            console.log(`server running on http://localhost:${port}`)
        });
    })
    .catch((err) => {
        console.log("error in running the server", err)
    })

