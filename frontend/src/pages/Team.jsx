import { useState, useEffect } from 'react';
import api from '../services/api';
import { FiUsers, FiMail, FiShield, FiActivity, FiUserPlus } from 'react-icons/fi';

const Team = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await api.get('/auth/users');
        setMembers(res.data);
      } catch (err) {
        console.error('Failed to fetch team members');
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  if (loading) return <div className="p-8 text-brand-600 font-bold">Loading Team...</div>;

  const totalCapacity = members.length * 40; // Assume 40 hours per member
  const currentUtilization = 84; // Mock utilization percentage

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Team Management</h2>
          <p className="text-gray-500 text-lg">Overview of active collaborators and resource capacity.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <FiUserPlus /> Add Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-2xl">
            <FiUsers />
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Total Members</p>
            <p className="text-2xl font-bold text-gray-800">{members.length}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4">
          <div className="w-14 h-14 bg-green-50 text-green-600 rounded-full flex items-center justify-center text-2xl">
            <FiActivity />
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Total Capacity</p>
            <p className="text-2xl font-bold text-gray-800">{totalCapacity} hrs/week</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center gap-4">
          <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center text-2xl">
            <FiShield />
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Utilization</p>
            <p className="text-2xl font-bold text-gray-800">{currentUtilization}%</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50">
          <h3 className="text-xl font-bold text-gray-800">Team Roster</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
          {members.map(member => (
            <div key={member._id} className="p-6 rounded-2xl border border-gray-50 bg-gray-50/50 hover:bg-white hover:border-brand-200 hover:shadow-lg transition-all group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center text-xl font-bold border-2 border-white shadow-sm">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 group-hover:text-brand-600 transition-colors">{member.name}</h4>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    member.role === 'Admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {member.role}
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FiMail className="flex-shrink-0" /> {member.email}
                </div>
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-100">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Efficiency</span>
                  <span className="text-sm font-bold text-brand-600">92%</span>
                </div>
                <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-brand-500 h-full w-[92%]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;
