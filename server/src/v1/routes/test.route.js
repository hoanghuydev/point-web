import express from 'express';
import authMiddleware from '../middlewares/auth.middleware';
import TestController from '../controllers/test.controller';
import multer from 'multer';

const testRouter = express.Router();

const upload = multer({ dest: 'uploads/' });
testRouter.post('/upload', upload.single('file'),TestController.testUploadFileToDrive)

export default testRouter