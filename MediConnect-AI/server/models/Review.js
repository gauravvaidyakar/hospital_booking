const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    targetType: {
      type: String,
      enum: ['doctor', 'hospital'],
      required: true,
    },
    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: 'targetType', // Dynamic ref based on targetType
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
    },
    comment: {
      type: String,
      maxlength: [1000, 'Comment cannot exceed 1000 characters'],
    },
    images: [
      {
        url: { type: String },
      },
    ],
    isVerified: {
      type: Boolean,
      default: false,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    helpfulCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Ensure one review per user per target
reviewSchema.index({ user: 1, targetType: 1, targetId: 1 }, { unique: true });
reviewSchema.index({ targetType: 1, targetId: 1, rating: -1 });
reviewSchema.index({ targetType: 1, targetId: 1, createdAt: -1 });

/**
 * Calculate and update average rating for target
 */
reviewSchema.statics.calculateAverageRating = async function (targetType, targetId) {
  const result = await this.aggregate([
    {
      $match: { targetType, targetId },
    },
    {
      $group: {
        _id: '$targetId',
        averageRating: { $avg: '$rating' },
        numReviews: { $sum: 1 },
      },
    },
  ]);

  if (result.length > 0) {
    const Model = mongoose.model(
      targetType.charAt(0).toUpperCase() + targetType.slice(1)
    );
    await Model.findByIdAndUpdate(targetId, {
      ratings: Math.round(result[0].averageRating * 10) / 10,
      reviewsCount: result[0].numReviews,
    });
  }
};

/**
 * Update rating after saving review
 */
reviewSchema.post('save', function () {
  this.constructor.calculateAverageRating(this.targetType, this.targetId);
});

/**
 * Update rating after removing review
 */
reviewSchema.post('remove', function () {
  this.constructor.calculateAverageRating(this.targetType, this.targetId);
});

module.exports = mongoose.model('Review', reviewSchema);

