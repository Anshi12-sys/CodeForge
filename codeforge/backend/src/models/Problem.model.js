const mongoose = require('mongoose')

const testCaseSchema = new mongoose.Schema({
  input: { type: String, required: true },
  output: { type: String, required: true },
  explanation: { type: String, default: '' },
}, { _id: false })

const starterCodeSchema = new mongoose.Schema({
  language: { type: String, required: true },
  code: { type: String, required: true },
}, { _id: false })

const problemSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, unique: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  description: { type: String, required: true }, // Markdown
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
  tags: [{ type: String }],
  companies: [{ type: String }],
  constraints: [{ type: String }],
  examples: [testCaseSchema],
  visibleTestCases: [testCaseSchema],
  hiddenTestCases: [testCaseSchema],
  hints: [{ type: String }],
  editorial: { type: String, default: '' }, // Markdown
  starterCode: [starterCodeSchema],
  acceptanceRate: { type: Number, default: 0, min: 0, max: 100 },
  totalSubmissions: { type: Number, default: 0 },
  totalAccepted: { type: Number, default: 0 },
  timeLimit: { type: Number, default: 2000 }, // ms
  memoryLimit: { type: Number, default: 256 }, // MB
  isPublished: { type: Boolean, default: false },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  order: { type: Number, default: 0 },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
})

// Auto-generate slug before save
problemSchema.pre('save', function () {
  if (this.isNew && this.title && !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim()
  }
})

// Update acceptance rate when submissions change
problemSchema.methods.updateAcceptanceRate = function () {
  if (this.totalSubmissions > 0) {
    this.acceptanceRate = Math.round((this.totalAccepted / this.totalSubmissions) * 100 * 10) / 10
  }
}

problemSchema.index({ difficulty: 1 })
problemSchema.index({ tags: 1 })
problemSchema.index({ companies: 1 })
problemSchema.index({ title: 'text', description: 'text', tags: 'text' })

module.exports = mongoose.model('Problem', problemSchema)
