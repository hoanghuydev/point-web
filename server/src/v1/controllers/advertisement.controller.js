import createHttpError from 'http-errors';
import advertisementService from '../services/advertisement.service';
import { advertisementSchema, advertisementUpdateSchema } from '../validators/advertisement.validate';
import { validateSchema } from '../utils/validate.util';

class AdvertisementController {
    constructor() {
    }

    // Tạo quảng cáo mới
    async createAdvertisement(req, res, next) {
        try {

            await validateSchema(advertisementSchema, req.body);
            if(!req.file) {
                throw createHttpError.BadRequest('Image is required');
            }
            const advertisement = await advertisementService.create(req.body, req.user, req.file); // Tạo quảng cáo
            return res.status(201).json({
                err: 0,
                mes: 'Advertisement created successfully',
                data: advertisement,
            });
        } catch (error) {
            next(error); // Xử lý lỗi
        }
    }

    // Lấy danh sách tất cả quảng cáo
    async getAllAdvertisements(req, res, next) {
        try {
            const advertisements = await advertisementService.findAll(req.query); // Lấy danh sách quảng cáo
            return res.status(200).json({
                err: 0,
                mes: 'Advertisements retrieved successfully',
                data: advertisements,
            });
        } catch (error) {
            next(error); // Xử lý lỗi
        }
    }

    // Lấy thông tin chi tiết của một quảng cáo
    async getAdvertisementById(req, res, next) {
        try {
            const advertisement = await advertisementService.findOne(req.params.id); // Lấy quảng cáo theo ID
            return res.status(200).json({
                err: 0,
                mes: 'Advertisement retrieved successfully',
                data: advertisement,
            });
        } catch (error) {
            next(error); // Xử lý lỗi
        }
    }

    // Cập nhật quảng cáo
    async updateAdvertisement(req, res, next) {
        try {
            await validateSchema(advertisementUpdateSchema, req.body); // Validate dữ liệu đầu vào
            const updatedAdvertisement = await advertisementService.update(req.params.id, req.body, req.file); // Cập nhật quảng cáo
            return res.status(200).json({
                err: 0,
                mes: 'Advertisement updated successfully',
                data: updatedAdvertisement,
            });
        } catch (error) {
            next(error); // Xử lý lỗi
        }
    }

    // Xóa quảng cáo
    async deleteAdvertisement(req, res, next) {
        try {
            await advertisementService.delete(req.params.id); // Xóa quảng cáo
            return res.status(200).json({
                err: 0,
                mes: 'Advertisement deleted successfully',
            });
        } catch (error) {
            next(error); // Xử lý lỗi
        }
    }
}

export default new AdvertisementController();