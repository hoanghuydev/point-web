import express from 'express';
import authMiddleware from '../middlewares/auth.middleware';
import TestController from '../controllers/test.controller';
import multer from 'multer';
import path from 'path';

const testRouter = express.Router();


const upload = multer({ storage: multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, "./uploads")
        },
        filename: function (req, file, cb) {
            cb(null, Date.now() + path.extname(file.originalname)); // save the file with a unique name
        }
    }) })
testRouter.post('/upload', upload.single('file'),TestController.testUploadFileToDrive)

export default testRouter