'use strict';

const User = require('../models/User.model');
const logger = require('../utils/logger');

/**
 * @module services/streak
 * @description User daily coding streak calculation and update service
 */

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/**
 * Check if two dates are on consecutive days
 * @param {Date} date1
 * @param {Date} date2
 * @returns {boolean}
 */
const isConsecutiveDay = (date1, date2) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  d1.setHours(0, 0, 0, 0);
  d2.setHours(0, 0, 0, 0);
  const diffMs = Math.abs(d2 - d1);
  return diffMs === MS_PER_DAY;
};

/**
 * Check if two dates are on the same day
 * @param {Date} date1
 * @param {Date} date2
 * @returns {boolean}
 */
const isSameDay = (date1, date2) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
};

/**
 * Update user's coding streak based on activity
 * Called after a successful submission
 * @param {string} userId - User's MongoDB ObjectId string
 * @returns {Promise<{streak: number, maxStreak: number, isNewDay: boolean, streakBroken: boolean}>}
 */
const updateStreak = async (userId) => {
  try {
    const user = await User.findById(userId).select('stats');
    if (!user) {
      throw new Error(`User not found: ${userId}`);
    }

    const now = new Date();
    const lastActive = user.stats.lastActiveDate;
    let { streak, maxStreak } = user.stats;
    let isNewDay = false;
    let streakBroken = false;

    if (!lastActive) {
      // First activity
      streak = 1;
      maxStreak = Math.max(maxStreak, 1);
      isNewDay = true;
    } else if (isSameDay(lastActive, now)) {
      // Same day activity - streak unchanged
      isNewDay = false;
    } else if (isConsecutiveDay(lastActive, now)) {
      // Activity on consecutive day - increment streak
      streak += 1;
      maxStreak = Math.max(maxStreak, streak);
      isNewDay = true;
    } else {
      // Gap in activity - streak broken
      streakBroken = streak > 0;
      streak = 1;
      isNewDay = true;
    }

    await User.findByIdAndUpdate(userId, {
      $set: {
        'stats.streak': streak,
        'stats.maxStreak': maxStreak,
        'stats.lastActiveDate': now,
      },
    });

    logger.debug(
      `📅 Streak updated for user ${userId}: ${streak} days (max: ${maxStreak}, isNewDay: ${isNewDay}, broken: ${streakBroken})`
    );

    return { streak, maxStreak, isNewDay, streakBroken };
  } catch (err) {
    logger.error(`❌ updateStreak error for user ${userId}: ${err.message}`);
    throw err;
  }
};

/**
 * Get current streak data for a user
 * @param {string} userId - User's MongoDB ObjectId string
 * @returns {Promise<{streak: number, maxStreak: number, lastActiveDate: Date|null, isActiveToday: boolean}>}
 */
const getStreakData = async (userId) => {
  try {
    const user = await User.findById(userId).select('stats.streak stats.maxStreak stats.lastActiveDate');
    if (!user) {
      throw new Error(`User not found: ${userId}`);
    }

    const now = new Date();
    const lastActive = user.stats.lastActiveDate;
    const isActiveToday = lastActive ? isSameDay(lastActive, now) : false;

    // Check if streak has expired (no activity for more than 1 day)
    let currentStreak = user.stats.streak;
    if (lastActive && !isActiveToday && !isConsecutiveDay(lastActive, now)) {
      currentStreak = 0; // Streak expired (display as 0 but don't save yet)
    }

    return {
      streak: currentStreak,
      maxStreak: user.stats.maxStreak,
      lastActiveDate: lastActive,
      isActiveToday,
    };
  } catch (err) {
    logger.error(`❌ getStreakData error for user ${userId}: ${err.message}`);
    throw err;
  }
};

/**
 * Get calendar heatmap data for a user (last year of activity)
 * @param {string} userId
 * @returns {Promise<Array<{date: string, count: number}>>}
 */
const getCalendarData = async (userId) => {
  const Submission = require('../models/Submission.model');

  try {
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    const submissions = await Submission.aggregate([
      {
        $match: {
          userId: require('mongoose').Types.ObjectId.createFromHexString(userId),
          status: 'Accepted',
          createdAt: { $gte: oneYearAgo },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
            day: { $dayOfMonth: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          date: {
            $dateToString: {
              format: '%Y-%m-%d',
              date: {
                $dateFromParts: {
                  year: '$_id.year',
                  month: '$_id.month',
                  day: '$_id.day',
                },
              },
            },
          },
          count: 1,
        },
      },
      { $sort: { date: 1 } },
    ]);

    return submissions;
  } catch (err) {
    logger.error(`❌ getCalendarData error for user ${userId}: ${err.message}`);
    return [];
  }
};

module.exports = { updateStreak, getStreakData, getCalendarData, isSameDay, isConsecutiveDay };
