import { google } from 'googleapis';
import googleDriveStorage from '../storages/googleDrive.storage';

class TestController {

  async testUploadFileToDrive(req, res, next){
      try {


      const r = await googleDriveStorage.upload(req.file, req.file.originalname, '1oHub__aqZKS4lPiEtM079vDKWw_M36JJ');
        return res.status(201).json({
          err: 0,
          mes: 'Task created successfully',
          data: r,
        });
    } catch (e){
      next(e)
    }
  }

}


export default new TestController();