import { RateLimiterRedis } from 'rate-limiter-flexible';
import client from '../../configs/db/redis.connect';
import createHttpError from 'http-errors';
import GATEWAY_RATE_LIMITER_CONFIG from '../../configs/limter/gateway.limiter.config';
const applyGatewayLimiter = () => {
    const config = GATEWAY_RATE_LIMITER_CONFIG.IP_BASED;

    const limiter = new RateLimiterRedis({
        storeClient: client,
        keyPrefix: config.keyPrefix,
        points: config.points,
        duration: config.duration,
        blockDuration: config.blockDuration,
    });

    return (req, res, next) => {
        const key = req.ip;
        limiter
            .consume(key)
            .then(() => next())
            .catch(() => {
                const error = createHttpError.TooManyRequests(
                    'Too many requests. Please try again.'
                );
                next(error);
            });
    };
};
module.exports = applyGatewayLimiter;
