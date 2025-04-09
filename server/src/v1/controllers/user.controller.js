import userService from '../services/user.service';
import { validateSchema } from '../utils/validate.util';
import { updateUserSchema, userQuerySchema } from '../validators/user.validate';

class UserController {
    async getProfile(req, res, next) {
        try {
            const user = await userService.getUser(req.user._id);
            res.json({
                err: 0,
                mes: 'User retrieved successfully',
                data: user,
            });
        } catch (error) {
            next(error);
        }
    }

    async getUser(req, res, next) {
        try {
            const user = await userService.getUser(req.params.id);
            res.json({
                err: 0,
                mes: 'User retrieved successfully',
                data: user,
            });
        } catch (error) {
            next(error);
        }
    }

    async getAllUsers(req, res, next) {
        try {
            await validateSchema(userQuerySchema, req.query);
            const users = await userService.getAllUsers(req.query);
            res.json({
                err: 0,
                mes: 'Users retrieved successfully',
                data: users,
            });
        } catch (error) {
            next(error);
        }
    }

    async updateUser(req, res, next) {
        try {
            console.log(req.body);
            await validateSchema(updateUserSchema, req.body);
            const updatedUser = await userService.updateUser(
                req.user,
                req.params.id,
                req.body
            );
            res.json({
                err: 0,
                mes: 'User updated successfully',
                data: updatedUser,
            });
        } catch (error) {
            next(error);
        }
    }

    async deleteUser(req, res, next) {
        try {
            const result = await userService.deleteUser(
                req.user,
                req.params.id
            );
            res.json({
                err: 0,
                mes: 'User deleted successfully',
                data: result.message,
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new UserController();
