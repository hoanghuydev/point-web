import { createClient } from 'redis';
import dotenv from 'dotenv';
dotenv.config();
const client = createClient({
    // password: process.env.REDIS_PASSWORD,
    socket: {
        host: process.env.REDIS_HOST,
        port: process.env.REDIS_PORT,
        connectTimeout: 10000, // 10 seconds
        reconnectStrategy: (retries) => {
            if (retries > 10) {
                console.log(
                    'Max reconnection attempts reached. Stopping reconnection.'
                );
                return new Error('Max reconnection attempts reached');
            }
            // Retry with exponential backoff
            return Math.min(retries * 100, 3000);
        },
    },
});

client.on('error', (err) => {
    console.error('Redis Client Error', err);
});

// Improve connection handling
const connectRedis = async () => {
    try {
        await client.connect();
        console.log('Connected to Redis');
        const pong = await client.ping();
        console.log('Redis ping response:', pong);
    } catch (err) {
        console.error('Error connecting to Redis:', err);
        // Optional: process.exit(1) if Redis is critical for your application
    }
};

connectRedis();

export default client;
