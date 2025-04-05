import path from 'path';
import fs from 'fs';
import redisStorage from '../storages/redis.storage';
import * as jwt from 'jsonwebtoken';
class TokenService {
    constructor() {
        this.privateKeyPath = path.join(
            process.cwd(),
            'key',
            'jwt',
            'private.pem'
        );
        this.publicKeyPath = path.join(
            process.cwd(),
            'key',
            'jwt',
            'public.crt'
        );
        this.privateKey = fs.readFileSync(this.privateKeyPath, 'utf8');
        this.publicKey = fs.readFileSync(this.publicKeyPath, 'utf8');
    }
    async generateAccessToken(user) {
        return (
            'Bearer ' +
            jwt.sign(
                {
                    _id: user._id,
                    username: user.username,
                    role: user.role,
                    status: user.status,
                },
                this.privateKey,
                { expiresIn: '2d', algorithm: 'RS256' }
            )
        );
    }
    async generateRefreshToken(user) {
        const refreshToken = await jwt.sign(
            {
                _id: user._id,
                username: user.username,
                role: user.role,
                status: user.status,
            },
            this.privateKey,
            { expiresIn: '365d', algorithm: 'RS256' }
        );
        const oneYear = 356 * 24 * 60 * 60;
        const key = `refreshToken:userId:${user._id}`;
        await redisStorage.save(key, refreshToken, oneYear);
        return refreshToken;
    }
    async removeRefreshTokenByUserId(userId) {
        const key = `refreshToken:userId:${userId}`;
        return await redisStorage.del(key);
    }
    async getRefreshTokenByUserId(userId) {
        const key = `refreshToken:userId:${userId}`;
        return await redisStorage.get(key);
    }
}
export default new TokenService();
