import telegramUserModel from '../models/telegramUser';
import AbstractRepository from './abstract.repository';

class TelegramUserRepository extends AbstractRepository {
    constructor() {
        super(telegramUserModel);
    }
}

export default new TelegramUserRepository();
