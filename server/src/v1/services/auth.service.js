import createHttpError from 'http-errors';
import bcrypt from 'bcrypt';
import tokenService from './token.service';
import userRepository from '../repositories/user.repository';

class AuthService {
    async register({ username, password, fullname, email, phoneNumber }) {
        if (!username || !password) {
            throw createHttpError.BadRequest(
                'Username and password are required'
            );
        }

        const hasUser = await userRepository.findOne({ username });
        if (hasUser)
            throw createHttpError.BadRequest('Username has been used already');

        const hashedPassword = await bcrypt.hash(password, 10);
        const userData = {
            username,
            fullName: fullname,
            email,
            phone: phoneNumber,
            password: hashedPassword,
        };

        try {
            const user = await userRepository.create(userData);
            return user;
        } catch (error) {
            if (error.name === 'ValidationError') {
                throw createHttpError(200, 'Register successfully', {
                    status: 200,
                });
            }
            throw error;
        }
    }

    async login({ username, password }) {
        const user = await userRepository.findOne({ username });
        if (!user)
            throw createHttpError.Unauthorized('Invalid username or password');

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch)
            throw createHttpError.Unauthorized('Invalid username or password');
        const { password: _, ...others } = user;
        const accessToken = await tokenService.generateAccessToken(user);
        const refreshToken = await tokenService.generateRefreshToken(user);

        return { user: { ...others }, accessToken, refreshToken };
    }
    async logout(user) {
        if (!user)
            throw createHttpError.Unauthorized('You have not logged in yet');
        await tokenService.removeRefreshTokenByUserId(user.id);
    }
}

export default new AuthService();
