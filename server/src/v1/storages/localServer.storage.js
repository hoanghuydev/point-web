import fs from 'fs';

class LocalServerStorage{
    deleteFile = (filename) => {
        let filePath = process.env.STATIC_FOLDER + "/" + filename;
        fs.unlink(filePath, (err) => {
            if (err) {
                console.error(`Error deleting file: ${filePath}`, err);
            } else {
                console.log(`File deleted: ${filePath}`);
            }
        });
    };
}

export default new LocalServerStorage();