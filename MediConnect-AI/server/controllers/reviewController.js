const Review = require('../models/Review');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

/**
 * @desc    Create a review
 * @route   POST /api/reviews
 * @access  Private (patient)
 */
const createReview = catchAsync(async (req, res, next) => {
  const { targetType, targetId, rating, comment, images } = req.body;

  // Check if user already reviewed this target
  const existingReview = await Review.findOne({
    user: req.userId,
    targetType,
    targetId,
  });

  if (existingReview) {
    return next(new AppError('You have already reviewed this', 400));
  }

  const review = await Review.create({
    user: req.userId,
    targetType,
    targetId,
    rating,
    comment,
    images: images || [],
  });

  res.status(201).json({
    success: true,
    message: 'Review submitted successfully',
    data: review,
  });
});

/**
 * @desc    Get reviews for a target (doctor/hospital)
 * @route   GET /api/reviews/:targetType/:targetId
 * @access  Public
 */
const getReviews = catchAsync(async (req, res, next) => {
  const { targetType, targetId } = req.params;
  const { page = 1, limit = 10, sort } = req.query;

  if (!['doctor', 'hospital'].includes(targetType)) {
    return next(new AppError('Invalid target type', 400));
  }

  let sortOption = { createdAt: -1 };
  if (sort === 'rating_high') sortOption = { rating: -1 };
  if (sort === 'rating_low') sortOption = { rating: 1 };
  if (sort === 'helpful') sortOption = { helpfulCount: -1 };

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const reviews = await Review.find({ targetType, targetId })
    .populate('user', 'name profileImage')
    .sort(sortOption)
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Review.countDocuments({ targetType, targetId });

  // Calculate rating distribution
  const distribution = await Review.aggregate([
    { $match: { targetType, targetId } },
    {
      $group: {
        _id: '$rating',
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: -1 } },
  ]);

  const ratingDist = {
    5: 0, 4: 0, 3: 0, 2: 0, 1: 0,
  };
  distribution.forEach((d) => {
    ratingDist[d._id] = d.count;
  });

  res.status(200).json({
    success: true,
    count: reviews.length,
    total,
    totalPages: Math.ceil(total / parseInt(limit)),
    currentPage: parseInt(page),
    ratingDistribution: ratingDist,
    data: reviews,
  });
});

/**
 * @desc    Update review
 * @route   PUT /api/reviews/:id
 * @access  Private (review owner)
 */
const updateReview = catchAsync(async (req, res, next) => {
  const { rating, comment, images } = req.body;

  const review = await Review.findById(req.params.id);

  if (!review) {
    return next(new AppError('Review not found', 404));
  }

  if (review.user.toString() !== req.userId.toString()) {
    return next(new AppError('Not authorized to update this review', 403));
  }

  if (rating) review.rating = rating;
  if (comment) review.comment = comment;
  if (images) review.images = images;

  await review.save();

  res.status(200).json({
    success: true,
    message: 'Review updated',
    data: review,
  });
});

/**
 * @desc    Delete review
 * @route   DELETE /api/reviews/:id
 * @access  Private (review owner or admin)
 */
const deleteReview = catchAsync(async (req, res, next) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    return next(new AppError('Review not found', 404));
  }

  if (
    review.user.toString() !== req.userId.toString() &&
    req.userRole !== 'admin'
  ) {
    return next(new AppError('Not authorized to delete this review', 403));
  }

  await review.remove();

  res.status(200).json({
    success: true,
    message: 'Review deleted',
  });
});

/**
 * @desc    Mark review as helpful
 * @route   PUT /api/reviews/:id/helpful
 * @access  Private
 */
const markHelpful = catchAsync(async (req, res, next) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    return next(new AppError('Review not found', 404));
  }

  const hasLiked = review.likes.includes(req.userId);
  if (hasLiked) {
    review.likes.pull(req.userId);
    review.helpfulCount = Math.max(0, review.helpfulCount - 1);
  } else {
    review.likes.push(req.userId);
    review.helpfulCount += 1;
  }

  await review.save();

  res.status(200).json({
    success: true,
    helpfulCount: review.helpfulCount,
    isHelpful: !hasLiked,
  });
});

module.exports = {
  createReview,
  getReviews,
  updateReview,
  deleteReview,
  markHelpful,
};

