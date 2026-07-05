'use strict';

const { getRedis: getRedisClient } = require('../config/redis');
const logger = require('../utils/logger');

/**
 * @module services/cache
 * @description Redis caching service with in-memory Map fallback
 */

// Default TTL: 5 minutes
const DEFAULT_TTL = 300;

/**
 * Get a cached value by key
 * @param {string} key - Cache key
 * @returns {Promise<any|null>} Parsed value or null if not found
 */
const get = async (key) => {
  try {
    const client = getRedisClient();
    const data = await client.get(key);
    if (!data) return null;
    try {
      return JSON.parse(data);
    } catch {
      return data; // Return raw string if not JSON
    }
  } catch (err) {
    logger.warn(`Cache GET error for key "${key}": ${err.message}`);
    return null;
  }
};

/**
 * Set a cached value with optional TTL
 * @param {string} key - Cache key
 * @param {any} value - Value to cache (will be JSON serialized)
 * @param {number} [ttl=300] - Time-to-live in seconds
 * @returns {Promise<boolean>} Success status
 */
const set = async (key, value, ttl = DEFAULT_TTL) => {
  try {
    const client = getRedisClient();
    const serialized = JSON.stringify(value);
    if (ttl > 0) {
      await client.setex(key, ttl, serialized);
    } else {
      await client.set(key, serialized);
    }
    return true;
  } catch (err) {
    logger.warn(`Cache SET error for key "${key}": ${err.message}`);
    return false;
  }
};

/**
 * Delete a cached value by key
 * @param {string} key - Cache key
 * @returns {Promise<boolean>} Success status
 */
const del = async (key) => {
  try {
    const client = getRedisClient();
    await client.del(key);
    return true;
  } catch (err) {
    logger.warn(`Cache DEL error for key "${key}": ${err.message}`);
    return false;
  }
};

/**
 * Delete multiple keys matching a pattern
 * @param {string} pattern - Key pattern (e.g., 'problems:*')
 * @returns {Promise<number>} Number of keys deleted
 */
const delPattern = async (pattern) => {
  try {
    const client = getRedisClient();
    const keys = await client.keys(pattern);
    if (keys.length > 0) {
      await client.del(...keys);
      return keys.length;
    }
    return 0;
  } catch (err) {
    logger.warn(`Cache DEL pattern error for "${pattern}": ${err.message}`);
    return 0;
  }
};

/**
 * Flush all cache (use carefully!)
 * @returns {Promise<boolean>}
 */
const flush = async () => {
  try {
    const client = getRedisClient();
    await client.flushdb();
    return true;
  } catch (err) {
    logger.warn(`Cache FLUSH error: ${err.message}`);
    return false;
  }
};

/**
 * Check if a key exists in cache
 * @param {string} key - Cache key
 * @returns {Promise<boolean>}
 */
const exists = async (key) => {
  try {
    const client = getRedisClient();
    const result = await client.exists(key);
    return result === 1;
  } catch (err) {
    logger.warn(`Cache EXISTS error for key "${key}": ${err.message}`);
    return false;
  }
};

/**
 * Wrap a function with caching
 * @param {string} key - Cache key
 * @param {Function} fn - Async function to cache result of
 * @param {number} [ttl=300] - Cache TTL in seconds
 * @returns {Promise<any>}
 */
const remember = async (key, fn, ttl = DEFAULT_TTL) => {
  const cached = await get(key);
  if (cached !== null) {
    logger.debug(`Cache HIT: ${key}`);
    return cached;
  }

  logger.debug(`Cache MISS: ${key}`);
  const result = await fn();
  await set(key, result, ttl);
  return result;
};

/**
 * Increment a counter
 * @param {string} key - Counter key
 * @param {number} [ttl] - Optional TTL (only set on first increment)
 * @returns {Promise<number>} New counter value
 */
const incr = async (key, ttl = null) => {
  try {
    const client = getRedisClient();
    const value = await client.incr(key);
    if (ttl && value === 1) {
      await client.expire(key, ttl);
    }
    return value;
  } catch (err) {
    logger.warn(`Cache INCR error for key "${key}": ${err.message}`);
    return 0;
  }
};

module.exports = { get, set, del, delPattern, flush, exists, remember, incr };
