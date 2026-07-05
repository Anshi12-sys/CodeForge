const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const userSchema = new mongoose.Schema({
  username: {
    type: String, required: true, unique: true, trim: true,
    minlength: 3, maxlength: 20,
    match: [/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, underscores'],
  },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, minlength: 8 },
  role: { type: String, enum: ['user', 'moderator', 'admin'], default: 'user' },
  isBanned: { type: Boolean, default: false },

  // OAuth
  googleId: { type: String, sparse: true },
  githubId: { type: String, sparse: true },

  // Email verification
  isEmailVerified: { type: Boolean, default: false },
  emailVerificationToken: String,
  emailVerificationExpires: Date,

  // Password reset
  passwordResetToken: String,
  passwordResetExpires: Date,

  // Auth tokens
  refreshTokens: [{ token: String, createdAt: { type: Date, default: Date.now } }],

  // Profile
  profile: {
    avatar: { type: String, default: '' },
    bio: { type: String, maxlength: 300, default: '' },
    country: { type: String, default: '' },
    website: { type: String, default: '' },
    skills: [String],
    socialLinks: {
      github: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      twitter: { type: String, default: '' },
    },
    resumeUrl: { type: String, default: '' },
  },

  // Statistics
  stats: {
    problemsSolved: { type: Number, default: 0 },
    totalSubmissions: { type: Number, default: 0 },
    acceptedSubmissions: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    maxStreak: { type: Number, default: 0 },
    lastActiveDate: { type: Date, default: null },
    ranking: { type: Number, default: 0 },
    rating: { type: Number, default: 1200 },
    contestsParticipated: { type: Number, default: 0 },
    easyCount: { type: Number, default: 0 },
    mediumCount: { type: Number, default: 0 },
    hardCount: { type: Number, default: 0 },
  },

  badges: [{ name: String, description: String, icon: String, earnedAt: Date }],
  achievements: [{ title: String, description: String, earnedAt: Date }],
  solvedProblems: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Problem' }],
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
})

// Virtual: display name
userSchema.virtual('displayName').get(function () {
  return this.username
})

// Pre-save: hash password
userSchema.pre('save', async function () {
  if (!this.isModified('password') || !this.password) return
  const salt = await bcrypt.genSalt(12)
  this.password = await bcrypt.hash(this.password, salt)
})

// Method: compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password)
}

// Method: toSafeObject (remove sensitive fields)
userSchema.methods.toSafeObject = function () {
  const obj = this.toObject()
  delete obj.password
  delete obj.refreshTokens
  delete obj.emailVerificationToken
  delete obj.passwordResetToken
  return obj
}

// Index for search
userSchema.index({ username: 'text', email: 'text' })
userSchema.index({ 'stats.rating': -1 })
userSchema.index({ 'stats.ranking': 1 })

module.exports = mongoose.model('User', userSchema)
