const mongoose = require('mongoose')

const contestSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  problems: [{
    problemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Problem' },
    points: { type: Number, default: 100 },
    order: { type: Number, default: 0 },
  }],
  participants: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    joinedAt: { type: Date, default: Date.now },
    score: { type: Number, default: 0 },
    rank: { type: Number, default: 0 },
    solvedProblems: [{
      problemId: mongoose.Schema.Types.ObjectId,
      solvedAt: Date,
      attempts: { type: Number, default: 1 },
      penalty: { type: Number, default: 0 },
    }],
  }],
  type: { type: String, enum: ['live', 'virtual'], default: 'live' },
  isPublic: { type: Boolean, default: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['upcoming', 'live', 'ended'], default: 'upcoming' },
  ratingChanges: [{
    userId: mongoose.Schema.Types.ObjectId,
    oldRating: Number,
    newRating: Number,
    delta: Number,
  }],
}, {
  timestamps: true,
})

// Auto-update status
contestSchema.virtual('currentStatus').get(function () {
  const now = new Date()
  if (now < this.startTime) return 'upcoming'
  if (now > this.endTime) return 'ended'
  return 'live'
})

contestSchema.index({ startTime: 1 })
contestSchema.index({ status: 1 })

module.exports = mongoose.model('Contest', contestSchema)
