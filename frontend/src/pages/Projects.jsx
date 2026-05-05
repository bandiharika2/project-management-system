import { useState, useEffect } from 'react';
import api from '../services/api';
import { FiBox, FiStar, FiCalendar, FiTrendingUp } from 'react-icons/fi';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get('/projects');
        setProjects(res.data);
      } catch (err) {
        console.error('Failed to fetch projects');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'On Track': return 'bg-green-100 text-green-700';
      case 'At Risk': return 'bg-yellow-100 text-yellow-700';
      case 'Delayed': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) return <div className="p-8 text-brand-600 font-bold">Loading Projects...</div>;

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Project Portfolio</h2>
        <p className="text-gray-500 text-lg">Detailed overview of all reference and active projects.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {projects.map(project => (
          <div key={project._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-xl hover:shadow-brand-100/30 transition-all group flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${
                project.performanceStatus === 'On Track' ? 'bg-green-50 text-green-600' :
                project.performanceStatus === 'At Risk' ? 'bg-yellow-50 text-yellow-600' :
                'bg-red-50 text-red-600'
              }`}>
                <FiBox />
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(project.performanceStatus)}`}>
                {project.performanceStatus}
              </span>
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-brand-600 transition-colors">{project.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">{project.description}</p>

            <div className="space-y-6 pt-6 border-t border-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-gray-400 font-medium">
                  <FiCalendar /> Deadline
                </div>
                <span className="text-sm font-bold text-gray-800">{new Date(project.deadline).toLocaleDateString()}</span>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-gray-400">
                  <span>Performance</span>
                  <span className="text-brand-600">{project.performanceStatus === 'On Track' ? '100%' : project.performanceStatus === 'At Risk' ? '65%' : '30%'}</span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      project.performanceStatus === 'On Track' ? 'bg-green-500 w-full' :
                      project.performanceStatus === 'At Risk' ? 'bg-yellow-500 w-[65%]' :
                      'bg-red-500 w-[30%]'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
