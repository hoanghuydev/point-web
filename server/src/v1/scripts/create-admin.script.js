import bcrypt from 'bcrypt';
import userRepository from '../repositories/user.repository';
import ROLES from '../configs/constant/role.constant';

/**
 * Script để tạo tài khoản admin mặc định nếu chưa tồn tại
 */
const createDefaultAdmin = async () => {
    try {
        console.log('Checking for default admin account...');

        const existingAdmin = await userRepository.findOne({
            role: ROLES.ADMIN,
        });

        if (existingAdmin) {
            console.log('Admin account already exists, skipping creation.');
            return;
        }

        const adminUsername = process.env.DEFAULT_ADMIN_USERNAME || 'admin';
        const adminPassword = process.env.DEFAULT_ADMIN_PASSWORD || 'admin123';
        const adminEmail =
            process.env.DEFAULT_ADMIN_EMAIL || 'admin@credit-system.com';

        const existingUser = await userRepository.findOne({
            username: adminUsername,
        });
        if (existingUser) {
            console.log(
                `User with username "${adminUsername}" already exists. Cannot create admin account.`
            );
            return;
        }

        const hashedPassword = await bcrypt.hash(adminPassword, 10);

        const adminUser = await userRepository.create({
            username: adminUsername,
            password: hashedPassword,
            email: adminEmail,
            role: ROLES.ADMIN,
            verified: true,
            fullName: 'System Administrator',
        });

        console.log(
            `Default admin account created successfully: ${adminUser.username}`
        );
    } catch (error) {
        console.error('Error creating default admin account:', error);
    }
};

export default createDefaultAdmin;
