const { createClient } = require('redis');

let client;

const getClient = async () => {
  if (!client) {
    client = createClient({ url: process.env.REDIS_URL });
    client.on('error', (err) => console.error('Redis error:', err));
    await client.connect();
  }
  return client;
};

/**
 * Redis Cache Middleware Factory
 * @param {number} ttl - Time to live in seconds
 * Usage: router.get('/products', cache(300), controller)
 */
const cache = (ttl = 60) => async (req, res, next) => {
  try {
    const redis = await getClient();
    const key = `cache:${req.originalUrl}`;
    const cached = await redis.get(key);

    if (cached) {
      return res.json(JSON.parse(cached));
    }

    // Override res.json to cache the response
    res.sendResponse = res.json.bind(res);
    res.json = async (body) => {
      await redis.setEx(key, ttl, JSON.stringify(body));
      res.sendResponse(body);
    };

    next();
  } catch (err) {
    // If Redis fails, continue without caching
    console.error('Cache middleware error:', err.message);
    next();
  }
};

module.exports = cache;
