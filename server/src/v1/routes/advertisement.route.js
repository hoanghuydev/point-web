import express from 'express';
import authMiddleware from '../middlewares/auth.middleware';
import ROLES from '../configs/constant/role.constant';
import advertisementController from '../controllers/advertisement.controller';
import { upload } from '../middlewares/uploadImage.middleware';

const advertisementRouter = express.Router();


advertisementRouter.post(
    '/',
    upload.single("image"),
    authMiddleware.hasRole(ROLES.ADMIN), // Chỉ ADMIN hoặc MANAGER mới được phép tạo quảng cáo
    advertisementController.createAdvertisement // Controller xử lý tạo quảng cáo
);

// Lấy danh sách tất cả quảng cáo
advertisementRouter.get(
    '/',
    advertisementController.getAllAdvertisements // Controller xử lý lấy danh sách quảng cáo
);

// Lấy chi tiết một quảng cáo theo ID
advertisementRouter.get(
    '/:id',
    authMiddleware.hasRole(ROLES.ADMIN), // Tất cả vai trò đều được phép xem chi tiết quảng cáo
    advertisementController.getAdvertisementById // Controller xử lý lấy quảng cáo theo ID
);

// Cập nhật quảng cáo
advertisementRouter.put(
    '/:id',
    upload.single("image"),
    authMiddleware.hasRole(ROLES.ADMIN), // Chỉ ADMIN hoặc MANAGER mới được phép cập nhật quảng cáo
    advertisementController.updateAdvertisement // Controller xử lý cập nhật quảng cáo
);

// Xóa quảng cáo
advertisementRouter.delete(
    '/:id',
    authMiddleware.hasRole(ROLES.ADMIN), // Chỉ ADMIN mới được phép xóa quảng cáo
    advertisementController.deleteAdvertisement // Controller xử lý xóa quảng cáo
);

export default advertisementRouter;
