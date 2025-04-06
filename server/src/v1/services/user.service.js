import createHttpError from 'http-errors';
import userRepository from '../repositories/user.repository';
import ROLES from '../configs/constant/role.constant';

class UserService {
    async getUser(userId) {
        const user = await userRepository.findById(userId, { password: 0 });
        if (!user) {
            throw createHttpError.NotFound('User not found');
        }
        return user;
    }

    async getAllUsers(query) {
        const {
            page = 1,
            limit = 10,
            username,
            email,
            role,
            status,
            fullName,
        } = query;

        const filter = {};
        if (username) filter.username = { $regex: username, $options: 'i' };
        if (email) filter.email = { $regex: email, $options: 'i' };
        if (role) filter.role = { $in: role };
        if (status) filter.status = { $in: status };
        if (fullName) filter.fullName = { $regex: fullName, $options: 'i' };
        const options = {
            page: parseInt(page),
            limit: parseInt(limit),
            select: '-password',
            sort: { createdAt: -1 },
        };

        return await userRepository.findAll(filter, options);
    }

    async updateUser(currentUser, userId, userData) {
        // Check if user exists
        const user = await userRepository.findById(userId);
        if (!user) throw createHttpError.NotFound('User not found');

        // Check permission
        if (
            currentUser.role !== ROLES.ADMIN &&
            currentUser._id.toString() !== userId
        )
            throw createHttpError.Forbidden(
                'You do not have permission to update this user'
            );

        // Check if username is unique
        if (userData.username) {
            const existingUser = await userRepository.findOne({
                username: userData.username,
            });
            if (existingUser && existingUser._id.toString() !== userId)
                throw createHttpError.BadRequest('Username already exists');
        }

        // Remove sensitive fields if not admin
        if (currentUser.role !== ROLES.ADMIN) {
            delete userData.role;
            delete userData.status;
        }

        // Update user
        const updatedUser = await userRepository.update(userId, userData, {
            select: '-password',
        });

        return updatedUser;
    }

    async deleteUser(currentUser, userId) {
        // Check if user exists
        const user = await userRepository.findById(userId);
        if (!user) {
            throw createHttpError.NotFound('User not found');
        }

        // Check permission
        if (
            currentUser.role !== ROLES.ADMIN &&
            currentUser._id.toString() !== userId
        ) {
            throw createHttpError.Forbidden(
                'You do not have permission to delete this user'
            );
        }

        await userRepository.delete(userId);
        return { message: 'User deleted successfully' };
    }
}

export default new UserService();
