import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import db from './configs/db/mongo.connect.js';
import { globalErrorHandler } from './middlewares/error.middleware.js';
import route from './routes/index.route.js';
import path from 'path';

dotenv.config();
db.connet();

const app = express();
const port = process.env.PORT || 9000;

app.use(cookieParser());
app.use(
    cors({
        origin: function (origin, callback) {
            if (!origin) return callback(null, true);

            const hostname = new URL(origin).hostname;
            const serverHostname = process.env.HOST || 'localhost';
            if (hostname === serverHostname) {
                callback(null, true);
            } else {
                callback(new Error('Not allowed by CORS'));
            }
        },
        credentials: true,
    })
);
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

const server = app.listen(port, function () {
    console.log('Server listening on port ' + port);
});

const io = new Server(server, {
    allowEIO3: true,
    cors: {
        origin: true,
        methods: ['GET', 'POST'],
        credentials: true,
    },
});

app.use((req, res, next) => {
    res.io = io;
    next();
});
console.log(path.join(__dirname, 'uploads'));
app.use('/uploads', express.static("./uploads"));

route(app);
app.use(globalErrorHandler);
