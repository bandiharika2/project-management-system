import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { 
  FiCheckCircle, FiClock, FiList, FiAlertCircle, 
  FiTrendingUp, FiTarget, FiBox, FiFolder, FiStar,
  FiAlertTriangle, FiTag
} from 'react-icons/fi';
import ProjectModal from '../components/ProjectModal';
import TaskModal from '../components/TaskModal';

const StatCard = ({ title, value, icon, colorClass }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
    <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl ${colorClass}`}>
      {icon}
    </div>
    <div>
      <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  const fetchDashboardData = async () => {
    try {
      const [tasksRes, projectsRes] = await Promise.all([
        api.get('/tasks'),
        api.get('/projects')
      ]);
      setTasks(tasksRes.data);
      setProjects(projectsRes.data);
    } catch (error) {
      console.error('Error fetching dashboard data', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-full text-brand-600 font-bold">Loading Workspace...</div>;
  }

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'Done').length;
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress').length;
  const overdueTasks = tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'Done').length;

  const getStatusColor = (status) => {
    switch (status) {
      case 'On Track': return 'bg-green-100 text-green-700';
      case 'At Risk': return 'bg-yellow-100 text-yellow-700';
      case 'Delayed': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'text-red-600 bg-red-50';
      case 'Medium': return 'text-yellow-600 bg-yellow-50';
      case 'Low': return 'text-blue-600 bg-blue-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Project Hub</h2>
          <p className="text-gray-500">Welcome back, <span className="font-bold text-brand-600">{user?.name}</span>. Here's your performance summary.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsTaskModalOpen(true)}
            className="btn-secondary flex items-center gap-2"
          >
            <FiTarget /> New Task
          </button>
          <button 
            onClick={() => setIsProjectModalOpen(true)}
            className="btn-primary flex items-center gap-2"
          >
            <FiBox /> New Project
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Tasks" value={totalTasks} icon={<FiList />} colorClass="bg-blue-50 text-blue-600" />
        <StatCard title="Completed" value={completedTasks} icon={<FiCheckCircle />} colorClass="bg-green-50 text-green-600" />
        <StatCard title="In Progress" value={inProgressTasks} icon={<FiClock />} colorClass="bg-yellow-50 text-yellow-600" />
        <StatCard title="Overdue" value={overdueTasks} icon={<FiAlertCircle />} colorClass="bg-red-50 text-red-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Project Directory Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <FiFolder className="text-brand-600" /> Project Directory (Project File)
              </h3>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{projects.length} Total Projects</span>
            </div>
            
            <div className="space-y-4">
              {projects.map(project => (
                <div key={project._id} className="flex items-center gap-4 p-5 rounded-2xl border border-gray-50 bg-gray-50/50 hover:bg-white hover:border-brand-200 hover:shadow-lg transition-all group cursor-pointer">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shadow-sm ${
                    project.performanceStatus === 'On Track' ? 'bg-green-50 text-green-600' :
                    project.performanceStatus === 'At Risk' ? 'bg-yellow-50 text-yellow-600' :
                    'bg-red-50 text-red-600'
                  }`}>
                    <FiStar className={project.performanceStatus === 'On Track' ? 'fill-green-600' : ''} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-gray-800 group-hover:text-brand-600 transition-colors">{project.title}</h4>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusColor(project.performanceStatus)}`}>
                        {project.performanceStatus}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 line-clamp-1">{project.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Deadline</p>
                    <p className="text-sm font-bold text-gray-800">{new Date(project.deadline).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Task Feed with Priority & Category */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Active Task Matrix</h3>
            <div className="space-y-4">
              {tasks.slice(0, 5).map(task => (
                <div key={task._id} className="p-5 bg-gray-50 rounded-2xl border border-transparent hover:border-brand-100 hover:bg-white transition-all group">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${getPriorityColor(task.priority)}`}>
                        <FiAlertTriangle />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800 group-hover:text-brand-600 transition-colors">{task.title}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            <FiTag className="text-brand-600" /> {task.category || 'General'}
                          </span>
                          <span className="text-gray-300">•</span>
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{task.projectId?.title}</span>
                        </div>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest ${
                      task.status === 'Done' ? 'bg-green-100 text-green-700' :
                      task.status === 'In Progress' ? 'bg-brand-100 text-brand-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {task.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3 ml-11">{task.overview || 'Review objectives and deliverables for this sprint.'}</p>
                  <div className="flex items-center justify-between ml-11 pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <FiClock /> Due {new Date(task.dueDate).toLocaleDateString()}
                    </div>
                    <div className="flex -space-x-2">
                       <div className="w-6 h-6 rounded-full bg-brand-600 border-2 border-white flex items-center justify-center text-[8px] font-bold text-white uppercase">{user?.name?.charAt(0)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-brand-600 to-brand-800 rounded-2xl p-8 text-white shadow-xl shadow-brand-100">
            <h3 className="text-xl font-bold mb-2">Team Capacity</h3>
            <p className="text-brand-100 text-sm mb-6">Your team is currently at 84% utilization across {projects.length} projects.</p>
            <div className="space-y-4">
              <div className="bg-white/10 p-3 rounded-lg border border-white/10">
                <p className="text-xs font-bold uppercase opacity-60 mb-1">Active Members</p>
                <p className="text-lg font-bold">12 Developers</p>
              </div>
              <div className="bg-white/10 p-3 rounded-lg border border-white/10">
                <p className="text-xs font-bold uppercase opacity-60 mb-1">Upcoming Milestones</p>
                <p className="text-lg font-bold">3 This Week</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Shortcuts</h3>
            <div className="grid grid-cols-2 gap-3">
              {['Reports', 'Team', 'Calendar', 'Files'].map(item => (
                <button key={item} className="p-4 rounded-xl bg-gray-50 hover:bg-brand-50 hover:text-brand-600 border border-gray-50 transition-all font-bold text-sm text-gray-600">
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ProjectModal 
        isOpen={isProjectModalOpen} 
        onClose={() => setIsProjectModalOpen(false)} 
        onProjectCreated={fetchDashboardData} 
      />
      
      <TaskModal 
        isOpen={isTaskModalOpen} 
        onClose={() => setIsTaskModalOpen(false)} 
        onTaskCreated={fetchDashboardData} 
      />
    </div>
  );
};

export default Dashboard;
