// backend/middleware/permissionMiddleware.js
const checkPermission = (requiredRole) => {
  return (req, res, next) => {
    // Admin can do everything
    if (req.user.role === 'admin') {
      return next();
    }
    
    // Check if user has the required role
    if (req.user.role === requiredRole) {
      return next();
    }
    
    // Check role hierarchy
    const roleHierarchy = {
      'admin': 4,
      'project_manager': 3,
      'team_member': 2,
      'viewer': 1
    };
    
    const userLevel = roleHierarchy[req.user.role] || 0;
    const requiredLevel = roleHierarchy[requiredRole] || 0;
    
    if (userLevel >= requiredLevel) {
      return next();
    }
    
    res.status(403).json({ 
      message: 'Insufficient permissions. Required role: ' + requiredRole 
    });
  };
};

// Specific permission checks
const canDeleteProject = (req, res, next) => {
  if (req.user.role === 'admin') {
    return next();
  }
  
  // Project managers can delete projects they own
  if (req.user.role === 'project_manager') {
    // Check if user is the project owner
    const project = req.project; // This will be set by project middleware
    if (project && project.owner.toString() === req.user._id.toString()) {
      return next();
    }
  }
  
  res.status(403).json({ message: 'Only admins and project owners can delete projects' });
};

const canDeleteTask = (req, res, next) => {
  if (req.user.role === 'admin') {
    return next();
  }
  
  // Project managers and team members can delete tasks they created
  if (['project_manager', 'team_member'].includes(req.user.role)) {
    const task = req.task; // This will be set by task middleware
    if (task && task.user.toString() === req.user._id.toString()) {
      return next();
    }
  }
  
  res.status(403).json({ message: 'Only admins and task creators can delete tasks' });
};

module.exports = {
  checkPermission,
  canDeleteProject,
  canDeleteTask
}; 