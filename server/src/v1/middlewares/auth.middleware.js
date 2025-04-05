import ROLES from '../configs/constant/role.constant';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';
import createHttpError from 'http-errors';
import { USER_STATUS } from '../configs/constant/user.constant';

class AuthMiddleware {
    constructor() {
        this.origin = this.origin.bind(this);
    }
    origin(req, res, next) {
        const token = req.headers.authorization;
        if (!token)
            throw createHttpError.Unauthorized(`You're not authenticated`);
        const accessToken = token.split(' ')[1];

        jwt.verify(
            accessToken,
            fs.readFileSync(
                path.join(process.cwd(), 'key', 'jwt', 'public.crt')
            ),
            { algorithm: 'RS256' },
            (err, user) => {
                if (err) throw createHttpError.Forbidden('Token is invalid');
                req.user = user;
                if (user.status === USER_STATUS.BANNED)
                    throw createHttpError.Forbidden('You are banned');
                if (user.status === USER_STATUS.INACTIVE)
                    throw createHttpError.Forbidden('You are inactive');
                next();
            }
        );
    }

    // Middleware to set req.user if the user is logged in (optional)
    optionalOrigin(req, res, next) {
        const token = req.headers.authorization;
        if (token) return new AuthMiddleware().origin(req, res, next);
        next();
    }
    hasRole(...requiredRoles) {
        return (req, res, next) => {
            this.origin(req, res, () => {
                if (req.user?.role === ROLES.ADMIN) {
                    next();
                    return;
                }
                if (!req.user?.role)
                    throw createHttpError.Forbidden('Role is missing');

                if (!Object.values(ROLES).includes(req.user.role))
                    throw createHttpError.Forbidden('Invalid role');

                if (!requiredRoles.includes(req.user.role))
                    throw createHttpError.Forbidden(
                        'You are not allowed to access',
                        res
                    );

                next();
            });
        };
    }
}

export default new AuthMiddleware();
