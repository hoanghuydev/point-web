import { google } from 'googleapis';
import googleDriveStorage from '../storages/googleDrive.storage';

class TestController {

  async testUploadFileToDrive(req, res, next){
      try {

        console.log(req.file);
        return res.status(201).json({
          err: 0,
          mes: 'Task created successfully',
        });
    } catch (e){
      next(e)
    }
  }

}


export default new TestController();