import { NavLink } from 'react-router-dom';
import { FiHome, FiFolder, FiCheckSquare, FiUsers, FiSettings } from 'react-icons/fi';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { user } = useContext(AuthContext);

  const links = [
    { name: 'Dashboard', path: '/', icon: <FiHome /> },
    { name: 'Projects', path: '/projects', icon: <FiFolder /> },
    { name: 'Tasks', path: '/tasks', icon: <FiCheckSquare /> },
  ];

  if (user?.role === 'Admin') {
    links.push({ name: 'Team Members', path: '/members', icon: <FiUsers /> });
  }

  links.push({ name: 'Settings', path: '/settings', icon: <FiSettings /> });

  return (
    <aside className="w-64 bg-white border-r border-gray-200 hidden md:block flex-shrink-0">
      <div className="p-4">
        <nav className="space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive 
                    ? 'bg-brand-50 text-brand-600' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <span className="text-lg">{link.icon}</span>
              {link.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
