const Notification = require('../models/Notification');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

/**
 * @desc    Get user's notifications
 * @route   GET /api/notifications
 * @access  Private
 */
const getNotifications = catchAsync(async (req, res, next) => {
  const { isRead, type, page = 1, limit = 20 } = req.query;

  const query = { user: req.userId };

  if (isRead !== undefined) query.isRead = isRead === 'true';
  if (type) query.type = type;

  const notifications = await Notification.find(query)
    .sort({ createdAt: -1 })
    .skip((parseInt(page) - 1) * parseInt(limit))
    .limit(parseInt(limit));

  const total = await Notification.countDocuments(query);
  const unreadCount = await Notification.countDocuments({
    user: req.userId,
    isRead: false,
  });

  res.status(200).json({
    success: true,
    count: notifications.length,
    total,
    unreadCount,
    totalPages: Math.ceil(total / parseInt(limit)),
    currentPage: parseInt(page),
    data: notifications,
  });
});

/**
 * @desc    Mark notification as read
 * @route   PUT /api/notifications/:id/read
 * @access  Private
 */
const markAsRead = catchAsync(async (req, res, next) => {
  const notification = await Notification.findOneAndUpdate(
    { _id: req.params.id, user: req.userId },
    { isRead: true, readAt: new Date() },
    { new: true }
  );

  if (!notification) {
    return next(new AppError('Notification not found', 404));
  }

  res.status(200).json({
    success: true,
    data: notification,
  });
});

/**
 * @desc    Mark all notifications as read
 * @route   PUT /api/notifications/read-all
 * @access  Private
 */
const markAllAsRead = catchAsync(async (req, res, next) => {
  await Notification.updateMany(
    { user: req.userId, isRead: false },
    { isRead: true, readAt: new Date() }
  );

  res.status(200).json({
    success: true,
    message: 'All notifications marked as read',
  });
});

/**
 * @desc    Delete notification
 * @route   DELETE /api/notifications/:id
 * @access  Private
 */
const deleteNotification = catchAsync(async (req, res, next) => {
  const notification = await Notification.findOneAndDelete({
    _id: req.params.id,
    user: req.userId,
  });

  if (!notification) {
    return next(new AppError('Notification not found', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Notification deleted',
  });
});

/**
 * @desc    Create notification (internal)
 */
const createNotification = async (userId, type, title, message, priority = 'low', data = {}) => {
  try {
    return await Notification.create({
      user: userId,
      type,
      title,
      message,
      priority,
      data,
    });
  } catch (error) {
    console.error('Failed to create notification:', error);
  }
};

/**
 * @desc    Get notification preferences
 * @route   GET /api/notifications/preferences
 * @access  Private
 */
const getPreferences = catchAsync(async (req, res, next) => {
  // In a real app, this would come from user settings
  const preferences = {
    email: true,
    sms: false,
    push: true,
    inApp: true,
    appointmentReminders: true,
    emergencyAlerts: true,
    healthTips: false,
    promotions: false,
  };

  res.status(200).json({
    success: true,
    data: preferences,
  });
});

module.exports = {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  createNotification,
  getPreferences,
};

