const Redis = require('ioredis')
const logger = require('../utils/logger')

let redisClient = null

// In-memory fallback when Redis is not available
const memoryStore = new Map()
const memoryTTL = new Map()

const memoryFallback = {
  get: async (key) => {
    if (memoryTTL.has(key) && memoryTTL.get(key) < Date.now()) {
      memoryStore.delete(key); memoryTTL.delete(key); return null
    }
    return memoryStore.get(key) ?? null
  },
  set: async (key, value, ex, seconds) => {
    memoryStore.set(key, value)
    if (ex === 'EX') memoryTTL.set(key, Date.now() + seconds * 1000)
    return 'OK'
  },
  del: async (key) => { memoryStore.delete(key); memoryTTL.delete(key); return 1 },
  flushall: async () => { memoryStore.clear(); memoryTTL.clear(); return 'OK' },
}

const connectRedis = async () => {
  const redisUrl = process.env.REDIS_URL
  if (!redisUrl) {
    logger.warn('⚠️  REDIS_URL not set — using in-memory cache fallback')
    redisClient = memoryFallback
    return
  }
  try {
    const client = new Redis(redisUrl, {
      lazyConnect: true,
      maxRetriesPerRequest: 3,
      retryStrategy: (times) => (times > 3 ? null : Math.min(times * 100, 3000)),
    })
    await client.connect()
    redisClient = client
    logger.info('✅ Redis connected')
    client.on('error', (err) => logger.error(`Redis error: ${err.message}`))
  } catch (err) {
    logger.warn(`⚠️  Redis connection failed (${err.message}) — using in-memory fallback`)
    redisClient = memoryFallback
  }
}

const getRedis = () => redisClient || memoryFallback

module.exports = { connectRedis, getRedis }
