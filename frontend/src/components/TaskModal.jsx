import { useState, useEffect } from 'react';
import api from '../services/api';
import { FiX, FiZap, FiAlertTriangle, FiTag } from 'react-icons/fi';

const TASK_TEMPLATES = {
  'Design Review': {
    title: 'Design Review: [Component Name]',
    overview: 'Conduct a comprehensive review of the latest UI designs.',
    category: 'Design',
    priority: 'Medium'
  },
  'Bug Fix': {
    title: 'Fix: [Bug Description]',
    overview: 'Investigate and resolve the reported issue.',
    category: 'Development',
    priority: 'High'
  },
  'Documentation': {
    title: 'Update Documentation: [Feature]',
    overview: 'Document the new feature set.',
    category: 'Other',
    priority: 'Low'
  }
};

const TaskModal = ({ isOpen, onClose, onTaskCreated }) => {
  const [title, setTitle] = useState('');
  const [overview, setOverview] = useState('');
  const [projectId, setProjectId] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('To Do');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('Development');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      fetchProjects();
    }
  }, [isOpen]);

  const fetchProjects = async () => {
    try {
      const res = await api.get('/projects');
      setProjects(res.data);
      if (res.data.length > 0) {
        setProjectId(res.data[0]._id);
      }
    } catch (err) {
      console.error('Failed to fetch projects');
    }
  };


  const handleTemplateSelect = (templateName) => {
    if (!templateName) return;
    const template = TASK_TEMPLATES[templateName];
    setTitle(template.title);
    setOverview(template.overview);
    setCategory(template.category);
    setPriority(template.priority);
  };

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/tasks', { 
        title, overview, projectId, dueDate, status, priority, category 
      });
      onTaskCreated();
      onClose();
      resetForm();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setTitle('');
    setOverview('');
    setProjectId('');
    setDueDate('');
    setStatus('To Do');
    setPriority('Medium');
    setCategory('Development');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative animate-scale-up max-h-[90vh] overflow-y-auto">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <FiX size={24} />
        </button>

        <h2 className="text-2xl font-bold text-gray-800 mb-2">Create New Task</h2>
        <p className="text-gray-500 text-sm mb-6">Select a project and define task parameters.</p>

        <div className="mb-6">
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1">
            <FiZap className="text-yellow-500" /> Quick Templates
          </label>
          <div className="flex flex-wrap gap-2">
            {Object.keys(TASK_TEMPLATES).map(name => (
              <button
                key={name}
                type="button"
                onClick={() => handleTemplateSelect(name)}
                className="px-3 py-1.5 rounded-lg border border-gray-100 bg-gray-50 text-xs font-bold text-gray-600 hover:bg-brand-50 hover:text-brand-600 transition-all"
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-red-500 text-sm bg-red-50 p-3 rounded-lg">{error}</div>}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Task Title</label>

            <input
              type="text"
              required
              className="input-field"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Update Landing Page"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <FiAlertTriangle className="text-red-500" /> Priority
              </label>
              <select
                className="input-field"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <FiTag className="text-blue-500" /> Category
              </label>
              <select
                className="input-field"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Development">Development</option>
                <option value="Marketing">Marketing</option>
                <option value="Research">Research</option>
                <option value="Design">Design</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Overview</label>
            <textarea
              className="input-field min-h-[80px]"
              value={overview}
              onChange={(e) => setOverview(e.target.value)}
              placeholder="Detailed task description..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
              <input
                type="date"
                required
                className="input-field"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Initial Status</label>
              <select
                className="input-field"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3"
          >
            {loading ? 'Creating...' : 'Create Task'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
