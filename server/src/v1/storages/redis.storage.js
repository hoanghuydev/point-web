// RedisStorage.js
import client from '../configs/db/redis.connect';

class RedisStorage {
    /**
     * Save data to Redis. Data can be a string or object.
     * @param {string} key - Redis key.
     * @param {any} value - Value (string or object).
     * @param {number} ex - Expiration time in seconds (optional).
     */
    async save(key, value, ex) {
        try {
            const serializedValue =
                typeof value === 'object' ? JSON.stringify(value) : value;

            if (ex) {
                await client.set(key, serializedValue, { EX: ex });
            } else {
                await client.set(key, serializedValue);
            }
            return true;
        } catch (err) {
            throw new Error(`Error saving to Redis: ${err.message}`);
        }
    }

    /**
     * Get data from Redis. If data is an object, it will be parsed.
     * @param {string} key - Redis key.
     * @returns {any} - Deserialized value (object or string).
     */
    async get(key) {
        try {
            const data = await client.get(key);
            if (data) {
                try {
                    return JSON.parse(data);
                } catch (e) {
                    return data;
                }
            }
            return null;
        } catch (err) {
            throw new Error(`Error retrieving from Redis: ${err.message}`);
        }
    }

    /**
     * Delete data in Redis.
     * @param {string} key - Redis key.
     * @returns {boolean} - Returns true if successful, false if key not found.
     */
    async del(key) {
        try {
            const result = await client.del(key);
            return result > 0;
        } catch (err) {
            throw new Error(`Error deleting from Redis: ${err.message}`);
        }
    }
}

export default new RedisStorage();
