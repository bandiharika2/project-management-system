import { useState, useEffect } from 'react';
import api from '../services/api';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Cell, AreaChart, Area 
} from 'recharts';
import { FiCheckSquare, FiActivity, FiFilter } from 'react-icons/fi';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get('/tasks');
        setTasks(res.data);
      } catch (err) {
        console.error('Failed to fetch tasks');
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  if (loading) return <div className="p-8 text-brand-600 font-bold">Loading Tasks...</div>;

  // Prepare data for the performance graph
  const statusData = [
    { name: 'To Do', count: tasks.filter(t => t.status === 'To Do').length, color: '#94a3b8' },
    { name: 'In Progress', count: tasks.filter(t => t.status === 'In Progress').length, color: '#0ea5e9' },
    { name: 'Done', count: tasks.filter(t => t.status === 'Done').length, color: '#10b981' },
  ];

  const categoryData = [
    { name: 'Dev', val: tasks.filter(t => t.category === 'Development').length },
    { name: 'Mkt', val: tasks.filter(t => t.category === 'Marketing').length },
    { name: 'Res', val: tasks.filter(t => t.category === 'Research').length },
    { name: 'Des', val: tasks.filter(t => t.category === 'Design').length },
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Task Command Center</h2>
          <p className="text-gray-500 text-lg">Monitor productivity and manage task distributions.</p>
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <FiFilter /> Filter Tasks
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Performance Graph */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-8 flex items-center gap-2">
            <FiActivity className="text-brand-600" /> Velocity Performance Graph
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 600}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]} barSize={60}>
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-8">Category Mix</h3>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={categoryData}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Tooltip />
                <Area type="monotone" dataKey="val" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 space-y-4">
             {categoryData.map(item => (
               <div key={item.name} className="flex items-center justify-between">
                 <span className="text-sm font-bold text-gray-500 uppercase">{item.name}</span>
                 <span className="text-sm font-bold text-gray-800">{item.val} Tasks</span>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Task List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <FiCheckSquare className="text-brand-600" /> Operational Task List
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50">
              <tr className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                <th className="px-8 py-5">Task Designation</th>
                <th className="px-8 py-5">Project Source</th>
                <th className="px-8 py-5">Priority</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5">Timeline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {tasks.map(task => (
                <tr key={task._id} className="hover:bg-gray-50/50 transition-colors cursor-pointer">
                  <td className="px-8 py-6">
                    <p className="font-bold text-gray-800">{task.title}</p>
                    <p className="text-xs text-gray-400 mt-1 uppercase font-bold tracking-wider">{task.category}</p>
                  </td>
                  <td className="px-8 py-6 text-sm font-medium text-gray-600">{task.projectId?.title}</td>
                  <td className="px-8 py-6">
                    <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest ${
                      task.priority === 'High' ? 'bg-red-50 text-red-600' :
                      task.priority === 'Medium' ? 'bg-yellow-50 text-yellow-600' : 'bg-blue-50 text-blue-600'
                    }`}>
                      {task.priority}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest ${
                      task.status === 'Done' ? 'bg-green-100 text-green-700' :
                      task.status === 'In Progress' ? 'bg-brand-100 text-brand-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {task.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-gray-800">
                    {new Date(task.dueDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Tasks;
