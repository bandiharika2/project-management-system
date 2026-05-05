const Task = require('../models/Task');
const Project = require('../models/Project');

// @desc    Create a task
// @route   POST /api/tasks
// @access  Private/Admin
const createTask = async (req, res) => {
  try {
    const { title, description, projectId, assignedTo, status, dueDate } = req.body;

    const projectExists = await Project.findById(projectId);
    if (!projectExists) {
      return res.status(404).json({ message: 'Project not found' });
    }

    const task = new Task({
      title,
      description,
      projectId,
      assignedTo,
      status,
      dueDate,
    });

    const createdTask = await task.save();
    res.status(201).json(createdTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get tasks for a project
// @route   GET /api/tasks?projectId=...
// @access  Private
const getTasks = async (req, res) => {
  try {
    const projectId = req.query.projectId;
    let query = {};
    
    if (projectId) {
      query.projectId = projectId;
    }

    // If member, only see tasks assigned to them or within their project (based on requirements: member views assigned tasks)
    if (req.user.role === 'Member') {
      // Find all projects the member is a part of
      const memberProjects = await Project.find({ members: req.user._id }).select('_id');
      const projectIds = memberProjects.map(p => p._id);
      
      // If querying a specific project, ensure they are a member
      if (projectId && !projectIds.some(id => id.equals(projectId))) {
        return res.status(403).json({ message: 'Not authorized' });
      }

      // Show tasks assigned to them or in their projects
      query.projectId = projectId ? projectId : { $in: projectIds };
    }

    const tasks = await Task.find(query).populate('assignedTo', 'name email').populate('projectId', 'title');
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a task (Admin can update all, Member can only update status)
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
  try {
    const { title, description, assignedTo, status, dueDate } = req.body;
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (req.user.role === 'Admin') {
      task.title = title || task.title;
      task.description = description || task.description;
      task.assignedTo = assignedTo || task.assignedTo;
      task.status = status || task.status;
      task.dueDate = dueDate || task.dueDate;
    } else {
      // Member can only update status
      // Also ensure the member is actually assigned to this task or in the project
      if (task.assignedTo && task.assignedTo.equals(req.user._id)) {
        task.status = status || task.status;
      } else {
         return res.status(403).json({ message: 'Not authorized to update this task' });
      }
    }

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private/Admin
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (task) {
      await task.deleteOne();
      res.json({ message: 'Task removed' });
    } else {
      res.status(404).json({ message: 'Task not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask
};
