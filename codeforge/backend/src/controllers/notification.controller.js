const Notification = require('../models/Notification.model')
const { success, error, paginated } = require('../utils/apiResponse')
const { asyncHandler } = require('../middleware/errorHandler.middleware')

/** GET /api/notifications */
const getNotifications = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20 } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  const [notifications, total, unreadCount] = await Promise.all([
    Notification.find({ userId: req.user._id }).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Notification.countDocuments({ userId: req.user._id }),
    Notification.countDocuments({ userId: req.user._id, isRead: false }),
  ])

  return success(res, { notifications, unreadCount, pagination: { page: Number(page), limit: Number(limit), total } })
})

/** PUT /api/notifications/:id/read */
const markAsRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { isRead: true },
    { new: true }
  )
  if (!notification) return error(res, 'Notification not found', 404)
  return success(res, notification)
})

/** PUT /api/notifications/read-all */
const markAllAsRead = asyncHandler(async (req, res) => {
  await Notification.updateMany({ userId: req.user._id, isRead: false }, { isRead: true })
  return success(res, null, 'All notifications marked as read')
})

/** DELETE /api/notifications/:id */
const deleteNotification = asyncHandler(async (req, res) => {
  await Notification.findOneAndDelete({ _id: req.params.id, userId: req.user._id })
  return success(res, null, 'Notification deleted')
})

module.exports = { getNotifications, markAsRead, markAllAsRead, deleteNotification }
