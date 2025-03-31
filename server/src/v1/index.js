import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import db from './configs/db/mongo.connect.js';
import { globalErrorHandler } from './middlewares/error.middleware.js';
import route from './routes/index.route.js';

dotenv.config();
db.connet();

const app = express();
const port = process.env.PORT || 9000;

app.use(cookieParser());
app.use(
    cors({
        origin: ['http://14.225.254.183', 'http://localhost'],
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

route(app);
app.use(globalErrorHandler);
