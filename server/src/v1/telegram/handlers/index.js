import authHandler from './auth.handler';
import userHandler from './user.handler';

export default {
    ...authHandler,
    ...userHandler,
};
