// backend/controllers/taskController.js
const Task = require('../models/Task');
const Project = require('../models/Project');

// @desc    Get all tasks a user is allowed to see, with filtering
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res) => {
  try {
    // 1. Find all projects the current user is a member of.
    const userProjects = await Project.find({ members: req.user._id }).select('_id');
    const projectIds = userProjects.map(p => p._id);

    // 2. Build the base filter. A user can see a task if:
    //    a) They created it themselves (and it's not in a project), OR
    //    b) It's in a project they are a member of.
    const filter = {
      $or: [
        { user: req.user._id, project: { $exists: false } },
        { project: { $in: projectIds } }
      ]
    };

    // 3. Add the priority filter IF it was provided in the query.
    //    This will be combined with the base filter.
    if (req.query.priority) {
      filter.priority = req.query.priority;
    }

    // 4. Add a project filter IF it was provided.
    //    This is used by the frontend to show tasks for a specific project board.
    if (req.query.project) {
      // We replace the '$or' with a more specific filter
      delete filter.$or;
      filter.project = req.query.project;
      // Also ensure the user has access to this project
      filter.user = req.user._id;
    }


    const tasks = await Task.find(filter);

    // In some edge cases, a task could be fetched twice if the user created a task
    // in a project they are a member of. This ensures we only send unique tasks.
    const uniqueTasks = Array.from(new Set(tasks.map(t => t._id.toString())))
      .map(id => tasks.find(t => t._id.toString() === id));

    res.json(uniqueTasks);
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};


// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res) => {
  const { title, priority, deadline, description, project } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ message: 'Title is required' });
  }

  if (priority && !['High', 'Medium', 'Low'].includes(priority)) {
    return res.status(400).json({ message: 'Priority must be High, Medium, or Low' });
  }

  try {
    const task = new Task({
      title,
      description,
      priority,
      deadline,
      project,
      user: req.user._id, // Associate task with the logged-in user
    });

    const createdTask = await task.save();
    res.status(201).json(createdTask);
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
  const { title, priority, status, deadline, description } = req.body;

  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check if the user is authorized to update the task
    let isAuthorized = false;

    // 1. Task Creator is authorized
    if (task.user.toString() === req.user._id.toString()) {
      isAuthorized = true;
    }
    // 2. If part of a project, check Project Owner or Member
    else if (task.project) {
      const project = await Project.findById(task.project);
      if (project) {
        // Check if owner
        if (project.owner.toString() === req.user._id.toString()) {
          isAuthorized = true;
        }
        // Check if member
        else if (project.members.some(memberId => memberId.toString() === req.user._id.toString())) {
          isAuthorized = true;
        }
      }
    }

    if (!isAuthorized) {
      return res.status(401).json({ message: 'User not authorized to update this task' });
    }

    task.title = title || task.title;
    task.description = description || task.description;
    task.priority = priority || task.priority;
    task.status = status || task.status;
    task.deadline = deadline || task.deadline;

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await task.deleteOne();
    res.json({ message: 'Task removed' });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };