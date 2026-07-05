const router = require('express').Router()
const { getDashboardStats, getAllUsers, updateUserRole, banUser, getAllProblems, getAnalytics } = require('../controllers/admin.controller')
const { authenticate } = require('../middleware/auth.middleware')
const { authorize } = require('../middleware/rbac.middleware')

router.use(authenticate, authorize('admin'))

router.get('/dashboard', getDashboardStats)
router.get('/users', getAllUsers)
router.put('/users/:id/role', updateUserRole)
router.put('/users/:id/ban', banUser)
router.get('/problems', getAllProblems)
router.get('/analytics', getAnalytics)

module.exports = router
