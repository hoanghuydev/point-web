import { validate } from '../models/task';
import userRepository from '../repositories/user.repository';
import authService from '../services/auth.service';
import { validateSchema } from '../utils/validate.util';
import { loginSchema, registerSchema } from '../validators/auth.validate';

class AuthController {
    async register(req, res, next) {
        try {
            console.log(req.body);
            await validateSchema(registerSchema, req.body);
            const user = await authService.register(req.body);
            return res.status(200).json({
                err: 0,
                mes: 'Register user successfully',
                data : user,
            });
        } catch (error) {
            next(error);
        }
    }
    async login(req, res, next) {
        try {
            await validateSchema(loginSchema, req.body);
            const { user, accessToken, refreshToken } = await authService.login(
                req.body
            );
            res.cookie('refreshToken', refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                path: '/',
            });
            return res.status(200).json({
                err: 0,
                mes: 'Login successful',
                data : user,
                accessToken,
            });
        } catch (error) {
            next(error);
        }
    }
    async logout(req, res, next) {
        console.log(req.user);
        try {
            await authService.logout(req.user);
            res.clearCookie('refreshToken');
            return res.status(200).json({
                err: 0,
                mes: 'Logout successful',
            });
        } catch (error) {
            next(error);
        }
    }
}
export default new AuthController();
