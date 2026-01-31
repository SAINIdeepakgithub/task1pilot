// backend/routes/projectRoutes.js
const express = require('express');
const router = express.Router();
const {
  createProject,
  getProjects,
  addProjectMember,
  deleteProject,
} = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');
const { checkPermission } = require('../middleware/permissionMiddleware');

// All these routes are protected by the 'protect' middleware

// Route for GET /api/projects and POST /api/projects
router.route('/')
  .post(protect, checkPermission('project_manager'), createProject)
  .get(protect, getProjects);

// Route for PUT /api/projects/:id/members
router.route('/:id/members')
  .put(protect, checkPermission('project_manager'), addProjectMember);

// Route for DELETE /api/projects/:id
router.route('/:id')
  .delete(protect, deleteProject);

module.exports = router;