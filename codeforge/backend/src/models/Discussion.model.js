const mongoose = require('mongoose')

const commentSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  body: { type: String, required: true, trim: true },
  upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  downvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true })

const discussionSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 200 },
  body: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  problem: { type: mongoose.Schema.Types.ObjectId, ref: 'Problem', default: null },
  type: { type: String, enum: ['question', 'editorial', 'general', 'announcement'], default: 'question' },
  tags: [String],
  upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  downvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  comments: [commentSchema],
  views: { type: Number, default: 0 },
  isPinned: { type: Boolean, default: false },
  isLocked: { type: Boolean, default: false },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
})

discussionSchema.virtual('voteScore').get(function () {
  return (this.upvotes?.length || 0) - (this.downvotes?.length || 0)
})

discussionSchema.index({ author: 1 })
discussionSchema.index({ problem: 1 })
discussionSchema.index({ type: 1 })
discussionSchema.index({ createdAt: -1 })
discussionSchema.index({ title: 'text', body: 'text' })

module.exports = mongoose.model('Discussion', discussionSchema)
