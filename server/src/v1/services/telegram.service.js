import telegramConfig from '../configs/telegram.config';
import { TELEGRAM_MESSAGES } from '../configs/constant/telegram.constant';
import TelegramUserRepository from '../repositories/telegramUser.repository';
import userRepository from '../repositories/user.repository';
import bcrypt from 'bcrypt';
import telegramUserRepository from '../repositories/telegramUser.repository';
import * as TelegramBot from '../telegram/bot';

class TelegramService {
    /**
     * Xác thực và đăng nhập user qua Telegram
     * @param {string} username - Username
     * @param {string} password - Password
     * @param {object} telegramInfo - Thông tin từ Telegram
     * @returns {Promise<object>} - Kết quả đăng nhập
     */
    async authenticateUser(username, password, telegramInfo) {
        try {
            // Tìm user trong database
            const user = await userRepository.findOne({ username });

            if (!user) {
                return {
                    success: false,
                    message: TELEGRAM_MESSAGES.LOGIN_FAILED,
                };
            }

            // Kiểm tra mật khẩu
            const isPasswordValid = await bcrypt.compare(
                password,
                user.password
            );

            if (!isPasswordValid) {
                return {
                    success: false,
                    message: TELEGRAM_MESSAGES.LOGIN_FAILED,
                };
            }

            // Kiểm tra xem user đã kết nối Telegram chưa
            let telegramUser = await TelegramUserRepository.findOne({
                userId: user._id,
            });

            if (telegramUser) {
                // Nếu đã tồn tại chat ID khác, cập nhật chat ID mới
                telegramUser.chatId = telegramInfo.chatId;
                telegramUser.telegramUsername = telegramInfo.telegramUsername;
                telegramUser.lastInteraction = new Date();
                await telegramUserRepository.update(telegramUser._id, {
                    chatId: telegramInfo.chatId,
                    telegramUsername: telegramInfo.telegramUsername,
                    lastInteraction: new Date(),
                });
            } else {
                // Tạo mới liên kết
                telegramUser = await TelegramUserRepository.create({
                    userId: user._id,
                    chatId: telegramInfo.chatId,
                    telegramUsername: telegramInfo.telegramUsername,
                });
            }

            return {
                success: true,
                message: TELEGRAM_MESSAGES.LOGIN_SUCCESS,
                user: {
                    _id: user._id,
                    username: user.username,
                    fullName: user.fullName,
                    role: user.role,
                },
            };
        } catch (error) {
            console.error('Telegram authentication error:', error);
            return {
                success: false,
                message: TELEGRAM_MESSAGES.LOGIN_FAILED,
            };
        }
    }

    /**
     * Đăng xuất user khỏi Telegram Bot
     * @param {string} chatId - Chat ID của Telegram
     * @returns {Promise<object>} - Kết quả đăng xuất
     */
    async logoutUser(chatId) {
        try {
            const telegramUser = await TelegramUserRepository.findOne({
                chatId,
            });

            if (!telegramUser) {
                return {
                    success: false,
                    message: TELEGRAM_MESSAGES.LOGOUT_FAILED,
                };
            }

            await TelegramUserRepository.delete(telegramUser._id);

            return {
                success: true,
                message: TELEGRAM_MESSAGES.LOGOUT_SUCCESS,
            };
        } catch (error) {
            console.error('Telegram logout error:', error);
            return {
                success: false,
                message: TELEGRAM_MESSAGES.LOGOUT_FAILED,
            };
        }
    }

    /**
     * Kiểm tra xem chat ID đã đăng nhập chưa
     * @param {string} chatId - Chat ID của Telegram
     * @returns {Promise<object>} - Thông tin người dùng nếu đã đăng nhập
     */
    async checkLoggedIn(chatId) {
        try {
            const telegramUser = await TelegramUserRepository.findOne(
                {
                    chatId,
                },
                {
                    populate: 'userId',
                }
            );

            if (telegramUser) {
                return {
                    loggedIn: true,
                    user: {
                        _id: telegramUser.userId._id,
                        username: telegramUser.userId.username,
                        fullName: telegramUser.userId.fullName,
                        role: telegramUser.userId.role,
                    },
                };
            }

            return { loggedIn: false };
        } catch (error) {
            console.error('Check login status error:', error);
            return { loggedIn: false };
        }
    }

    /**
     * Gửi thông báo tới người dùng
     * @param {string} userId - ID của người dùng
     * @param {string} message - Nội dung thông báo
     * @returns {Promise<object>} - Kết quả gửi thông báo
     */
    async sendNotification(userId, message) {
        const telegramUser = await TelegramUserRepository.findOne({
            userId,
        });

        if (!telegramUser || !telegramUser.isActive) {
            return {
                success: false,
                message: 'User not connected to Telegram',
            };
        }
        await TelegramBot.sendMessage(telegramUser.chatId, message);
        return {
            success: true,
            chatId: telegramUser.chatId,
            message,
        };
    }

    /**
     * Gửi thông báo tới tất cả Admin
     * @param {string} message - Nội dung thông báo
     * @returns {Array} - Danh sách chat ID của admin
     */
    async sendAdminNotification(message) {
        try {
            const telegramUsers =
                (await TelegramUserRepository.findAll(
                    {},
                    {
                        limit: 9999,
                    }
                )) ?? [];

            const loggedInChatIds = telegramUsers.data.map(
                (user) => user?.chatId
            );

            const adminChatIds = telegramConfig.TELEGRAM_ADMIN_CHAT_IDS;

            const chatIds = [...new Set([...adminChatIds, ...loggedInChatIds])];

            const validChatIds = chatIds.filter(
                (chatId) => chatId && chatId.trim() !== ''
            );

            for (const chatId of validChatIds) {
                try {
                    await TelegramBot.sendMessage(chatId, message);
                } catch (err) {
                    console.error(
                        `Failed to send message to chat ID ${chatId}:`,
                        err
                    );
                }
            }

            return {
                success: true,
                chatIds: validChatIds,
                message: 'We received your request, we will contact you soon',
            };
        } catch (error) {
            console.error('Send admin notification error:', error);
            return {
                success: false,
                message: 'Failed to send admin notification',
            };
        }
    }

    async callBack(phone, ip, userAgent) {
        // Tạo thông điệp với định dạng rõ ràng hơn
        const currentTime = new Date().toLocaleString('vi-VN');
        const ipInfo = `https://ipinfo.io/${ip}`;

        const message =
            `🔔 YÊU CẦU TƯ VẤN MỚI 🔔\n\n` +
            `📱 Số điện thoại: ${phone}\n` +
            `🌐 IP: ${ip}\n` +
            `🔍 Kiểm tra IP: ${ipInfo}\n` +
            `📱 Thiết bị: ${userAgent}\n` +
            `⏰ Thời gian: ${currentTime}`;
        return await this.sendAdminNotification(message);
    }
}

export default new TelegramService();
