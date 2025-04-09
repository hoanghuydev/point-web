import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import db from './configs/db/mongo.connect.js';
import { globalErrorHandler } from './middlewares/error.middleware.js';
import route from './routes/index.route.js';
import cron from './crons/index.cron.js';
import indexScript from './scripts/index.script.js';
import * as TelegramBot from './telegram/bot';

cron.schedule();
indexScript.execute();
dotenv.config();
db.connet();

const app = express();
const port = process.env.PORT || 9000;
// Middleware
app.use(cookieParser());
app.use(
    cors({
        origin: function (origin, callback) {
            if (!origin) return callback(null, true);
            console.log();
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

// Socket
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

// Static
app.use('/media', express.static(process.env.STATIC_FOLDER));

// Route
route(app);

// Error Handler
app.use(globalErrorHandler);

TelegramBot.initializeTelegramBot();
