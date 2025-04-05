import multer from 'multer';
import path from 'path';

const allowedImageTypes = process.env.ALLOWED_IMAGE_TYPES.split(",");

export const upload = multer({
    storage: multer.diskStorage({
        destination: function(req, file, cb) {
            cb(null, process.env.STATIC_FOLDER);
        },
        filename: function(req, file, cb) {
            console.log(process.env.STATIC_FOLDER);
            cb(null, Date.now() + path.extname(file.originalname)); // save the file with a unique name
        },
    }),
    fileFilter: (req, file, cb) => {
        if (allowedImageTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type'), false);
        }
    },
    limits: { fileSize: 5 * 1024 * 1024 },
})

