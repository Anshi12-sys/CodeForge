import api from './axios'

export const problemsAPI = {
  getProblems: (params) => api.get('/problems', { params }),
  getProblem: (slug) => api.get(`/problems/${slug}`),
  getRandomProblem: () => api.get('/problems/random'),
  createProblem: (data) => api.post('/problems', data),
  updateProblem: (id, data) => api.put(`/problems/${id}`, data),
  deleteProblem: (id) => api.delete(`/problems/${id}`),
}

export const submissionsAPI = {
  runCode: (data) => api.post('/submissions/run', data),
  submitCode: (data) => api.post('/submissions/submit', data),
  getSubmissions: (params) => api.get('/submissions', { params }),
  getSubmissionsByProblem: (problemId) => api.get(`/submissions/problem/${problemId}`),
  getSubmission: (id) => api.get(`/submissions/${id}`),
}

export const usersAPI = {
  getProfile: (username) => api.get(`/users/profile/${username}`),
  getStats: () => api.get('/users/stats'),
  getLeaderboard: (params) => api.get('/users/leaderboard', { params }),
  getCalendar: () => api.get('/users/calendar'),
  updateProfile: (data) => api.put('/users/profile', data),
}

export const contestsAPI = {
  getContests: (params) => api.get('/contests', { params }),
  getContest: (id) => api.get(`/contests/${id}`),
  createContest: (data) => api.post('/contests', data),
  joinContest: (id) => api.post(`/contests/${id}/join`),
  submitSolution: (id, data) => api.post(`/contests/${id}/submit`, data),
  getLeaderboard: (id) => api.get(`/contests/${id}/leaderboard`),
}

export const discussionsAPI = {
  getDiscussions: (params) => api.get('/discussions', { params }),
  getDiscussion: (id) => api.get(`/discussions/${id}`),
  createDiscussion: (data) => api.post('/discussions', data),
  updateDiscussion: (id, data) => api.put(`/discussions/${id}`, data),
  deleteDiscussion: (id) => api.delete(`/discussions/${id}`),
  vote: (id, type) => api.post(`/discussions/${id}/vote`, { type }),
  addComment: (id, data) => api.post(`/discussions/${id}/comments`, data),
}

export const aiAPI = {
  explainError: (data) => api.post('/ai/explain-error', data),
  reviewCode: (data) => api.post('/ai/review-code', data),
  generateHint: (data) => api.post('/ai/hint', data),
  analyzeComplexity: (data) => api.post('/ai/complexity', data),
  findBugs: (data) => api.post('/ai/find-bugs', data),
  optimizeCode: (data) => api.post('/ai/optimize', data),
  startInterview: (data) => api.post('/ai/interview/start', data),
  submitInterviewAnswer: (data) => api.post('/ai/interview/submit', data),
}

export const notificationsAPI = {
  getNotifications: () => api.get('/notifications'),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
  markAllAsRead: () => api.put('/notifications/read-all'),
  deleteNotification: (id) => api.delete(`/notifications/${id}`),
}

export const adminAPI = {
  getAllUsers: (params) => api.get('/admin/users', { params }),
  updateUserRole: (id, role) => api.put(`/admin/users/${id}/role`, { role }),
  banUser: (id) => api.put(`/admin/users/${id}/ban`),
  getAnalytics: () => api.get('/admin/analytics'),
  getDashboardStats: () => api.get('/admin/dashboard'),
  getSystemLogs: () => api.get('/admin/logs'),
}
