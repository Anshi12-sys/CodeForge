const mongoose = require('mongoose')

const submissionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  problemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Problem', required: true },
  code: { type: String, required: true },
  language: {
    type: String, required: true,
    enum: ['javascript', 'python', 'java', 'cpp', 'c', 'csharp', 'go', 'kotlin', 'rust', 'swift', 'php'],
  },
  status: {
    type: String, required: true,
    enum: ['Accepted', 'Wrong Answer', 'Time Limit Exceeded', 'Memory Limit Exceeded', 'Runtime Error', 'Compilation Error', 'Pending', 'Running'],
    default: 'Pending',
  },
  runtime: { type: String, default: '—' },   // e.g. "68ms"
  memory: { type: String, default: '—' },     // e.g. "42.1 MB"
  testCasesPassed: { type: Number, default: 0 },
  totalTestCases: { type: Number, default: 0 },
  errorMessage: { type: String, default: '' },
  output: { type: String, default: '' },
  judgeToken: { type: String, default: '' },  // Judge0 token
  isHidden: { type: Boolean, default: false }, // Hide from public profile
  aiReview: {
    summary: String,
    timeComplexity: String,
    spaceComplexity: String,
    suggestions: [String],
  },
}, {
  timestamps: true,
})

submissionSchema.index({ userId: 1, problemId: 1 })
submissionSchema.index({ userId: 1, createdAt: -1 })
submissionSchema.index({ problemId: 1, status: 1 })

module.exports = mongoose.model('Submission', submissionSchema)
